// ── TensorFlow.js loader ──────────────────────────────────────────────────────
export async function loadTF() {
  if (window._tf) return window._tf;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/tensorflow/4.10.0/tf.min.js";
    script.onload = () => {
      window._tf = window.tf;
      resolve(window.tf);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// ── Wait for an <img> element to finish loading ───────────────────────────────
export async function waitForImage(imgEl) {
  if (imgEl.complete && imgEl.naturalWidth > 0) return;
  return new Promise((resolve, reject) => {
    imgEl.onload = resolve;
    imgEl.onerror = reject;
  });
}

// ── Main pixel analysis ───────────────────────────────────────────────────────
export async function analyzeImageTF(imgEl) {
  await waitForImage(imgEl);
  const tf = await loadTF();

  const tensor = tf.browser.fromPixels(imgEl);
  const [h, w] = tensor.shape;

  // Channel means
  const r = tensor.slice([0, 0, 0], [h, w, 1]);
  const g = tensor.slice([0, 0, 1], [h, w, 1]);
  const b = tensor.slice([0, 0, 2], [h, w, 1]);
  const rMean = (await r.mean().data())[0];
  const gMean = (await g.mean().data())[0];
  const bMean = (await b.mean().data())[0];

  // Brightness & contrast
  const gray       = tensor.mean(2);
  const brightness = (await gray.mean().data())[0];
  const variance   = (await gray.sub(brightness).square().mean().data())[0];
  const contrast   = Math.sqrt(variance);

  // Redness
  const rednessIndex = rMean / (gMean + bMean + 1e-6);

  // HSL
  const rN = rMean / 255, gN = gMean / 255, bN = bMean / 255;
  const max = Math.max(rN, gN, bN), min = Math.min(rN, gN, bN), delta = max - min;
  let hue = 0;
  if (delta > 0) {
    if (max === rN)      hue = 60 * (((gN - bN) / delta) % 6);
    else if (max === gN) hue = 60 * ((bN - rN) / delta + 2);
    else                 hue = 60 * ((rN - gN) / delta + 4);
  }
  if (hue < 0) hue += 360;
  const saturation = max === 0 ? 0 : delta / max;
  const lightness  = (max + min) / 2;

  // Color irregularity (patch variance)
  const rFlat = await r.reshape([h * w]).data();
  const ps = Math.floor(Math.min(h, w) / 4);
  const patchVariances = [];
  if (ps > 0) {
    for (let py = 0; py < 4; py++) {
      for (let px = 0; px < 4; px++) {
        const vals = [];
        for (let y = py * ps; y < (py + 1) * ps && y < h; y++)
          for (let x = px * ps; x < (px + 1) * ps && x < w; x++)
            vals.push(rFlat[y * w + x]);
        if (vals.length) {
          const m = vals.reduce((a, v) => a + v, 0) / vals.length;
          patchVariances.push(vals.reduce((a, v) => a + (v - m) ** 2, 0) / vals.length);
        }
      }
    }
  }
  const colorIrregularity = patchVariances.length
    ? Math.sqrt(patchVariances.reduce((a, b) => a + b, 0) / patchVariances.length)
    : 0;

  // Texture sharpness (Laplacian)
  const grayArr = await gray.data();
  let lapVar = 0, cnt = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const lap =
        -4 * grayArr[y * w + x] +
        grayArr[(y - 1) * w + x] +
        grayArr[(y + 1) * w + x] +
        grayArr[y * w + x - 1] +
        grayArr[y * w + x + 1];
      lapVar += lap * lap;
      cnt++;
    }
  }
  const textureSharpness = cnt ? Math.sqrt(lapVar / cnt) : 0;

  // Dark spot ratio
  let darkPx = 0;
  grayArr.forEach((v) => { if (v < brightness * 0.55) darkPx++; });
  const darkSpotRatio = darkPx / (h * w);

  // Composite inflammation score
  const inflammationScore = Math.min(
    100,
    Math.round(rednessIndex * 40 + saturation * 30 + colorIrregularity * 0.2)
  );

  // Cleanup
  tensor.dispose(); r.dispose(); g.dispose(); b.dispose(); gray.dispose();

  return {
    dimensions:         `${w}x${h}px`,
    channels:           { r: Math.round(rMean), g: Math.round(gMean), b: Math.round(bMean) },
    brightness:         Math.round(brightness),
    contrast:           Math.round(contrast),
    rednessIndex:       rednessIndex.toFixed(3),
    hue:                Math.round(hue),
    saturation:         saturation.toFixed(3),
    lightness:          lightness.toFixed(3),
    colorIrregularity:  colorIrregularity.toFixed(2),
    textureSharpness:   textureSharpness.toFixed(2),
    darkSpotRatio:      (darkSpotRatio * 100).toFixed(1) + "%",
    inflammationScore,
    interpretation: {
      highRedness:      rednessIndex > 0.55,
      darkSpots:        darkSpotRatio > 0.12,
      irregularTexture: textureSharpness > 18,
      colorVariation:   colorIrregularity > 20,
      lowBrightness:    brightness < 80,
    },
  };
}
