import { useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import ListingPage from "@/pages/ListingPage";

function App() {
  const [lang, setLang] = useState("en");
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ListingPage lang={lang} setLang={setLang} />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
