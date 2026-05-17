import { useState, useEffect } from "react";
import { loadHistory, saveHistory, deleteFromHistory, clearHistory } from "../utils/storage";

export function useHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  function addEntry(entry) {
    setHistory((prev) => saveHistory(prev, entry));
  }

  function removeEntry(id) {
    setHistory((prev) => deleteFromHistory(prev, id));
  }

  function wipeHistory() {
    setHistory(clearHistory());
  }

  return { history, addEntry, removeEntry, wipeHistory };
}
