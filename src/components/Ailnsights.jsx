import React, { useState } from "react";
import * as XLSX from "xlsx";
import axios from "axios";
 
function AIInsights() {
  const [insights, setInsights] = useState([]);
  const [file, setFile] = useState(null);
 
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };
 
  const generateInsights = async () => {
    if (!file) return alert("Please select an Excel file");
 
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
 
    // Send jsonData to backend for AI insights
    const res = await axios.post("/api/ai-insights", { data: jsonData });
    setInsights(res.data.insights);
  };
 
  return (
    <div>
      <h2>AI Insights</h2>
      <input type="file" accept=".xlsx,.xls" onChange={handleFileChange} />
      <button onClick={generateInsights}>Generate Insights</button>
      <ul>
        {insights.map((insight, idx) => (
          <li key={idx}>{insight}</li>
        ))}
      </ul>
    </div>
  );
}
 
export default AIInsights;