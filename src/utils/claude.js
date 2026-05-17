// utils/claude.js
// Chama o proxy na Vercel, que repassa ao Google Gemini (gratuito).

const PROXY_URL = process.env.REACT_APP_PROXY_URL || "https://<SEU_PROXY>.vercel.app/api/claude";

export async function runDiagnosis({ imageBase64, imageMime, sintomas, tfData }) {
  const tfCtx = tfData
    ? `DADOS DE ANÁLISE DE PIXELS:
- RGB médio: R=${tfData.channels.r} G=${tfData.channels.g} B=${tfData.channels.b}
- Brilho: ${tfData.brightness} | Contraste: ${tfData.contrast}
- Índice de vermelhidão: ${tfData.rednessIndex}
- Score de inflamação: ${tfData.inflammationScore}/100
- Irregularidade de cor: ${tfData.colorIrregularity}
- Manchas escuras: ${tfData.darkSpotRatio}
- Flags detectadas: ${JSON.stringify(tfData.interpretation)}
`
    : "";

  const prompt = `Você é um dermatologista experiente realizando uma triagem preliminar.

${tfCtx}Sintomas relatados pelo paciente: "${sintomas || "não informados"}".
${imageBase64 ? "Uma imagem da área afetada foi fornecida — analise-a visualmente." : ""}

Responda APENAS com um objeto JSON válido, sem texto extra, sem markdown, sem backticks:
{"condicao":"nome curto da condição","descricao":"máximo 2 frases explicando a condição","gravidade":"leve|moderada|grave","medico":"especialidade médica recomendada","urgencia":"rotina|breve|urgente","cuidados":["cuidado 1","cuidado 2","cuidado 3"],"analise_visual":"1 frase curta sobre o que foi observado visualmente"}`;

  const res = await fetch(PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, imageBase64, imageMime }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Proxy ${res.status}: ${err}`);
  }

  const data = await res.json();

  if (data.error) throw new Error(data.error);

  // O proxy devolve { text: "..." } com o JSON da resposta Gemini
  const raw   = data.text || "";
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("Resposta sem JSON válido: " + raw.slice(0, 150));

  return JSON.parse(match[0]);
}
