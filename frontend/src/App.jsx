import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Select a file first");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/extract", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Extraction2 failed");
    }
  };

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white min-h-screen p-5" : "bg-white text-black min-h-screen p-5"}>
      <button onClick={() => setDarkMode(!darkMode)} className="mb-5 px-4 py-2 border rounded">
        Toggle {darkMode ? "Light" : "Dark"} Mode
      </button>

      <input type="file" onChange={handleFileChange} className="mb-3" />
      <button onClick={handleUpload} className="px-4 py-2 border rounded">
        Extract
      </button>

      {result && (
        <div className="mt-5 p-3 border rounded bg-gray-800 text-white overflow-auto">
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default App;