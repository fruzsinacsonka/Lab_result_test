import "./App.css";
import { parseLabResult } from "./utils/parseLabResult";
import type { LabResult } from "./types/LabResult";
import { useEffect, useState } from "react";
import LabResultTable from "./components/LabResultTable";

function App() {
  const [results, setResults] = useState<LabResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/Software Developer Test - Appendix Q10.txt")
      .then((res) => res.text())
      .then((text) => {
        const parsed = parseLabResult(text);
        setResults(parsed);
      })
      .catch(() => setError("File couldnt be read"));
  }, []);

  return (
    <div>
      <h2>Lab Test Results Viewer</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      <LabResultTable
        data={results}
        onUpdate={(updated) => setResults(updated)}
      />
    </div>
  );
}

export default App;
