import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home.jsx";
import { siteConfig } from "./data/siteConfig.js";

function App() {
  useEffect(() => {
    document.title = `${siteConfig.name} | ${siteConfig.role}`;
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
