import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./Pages/HomePage/Index";
import Register from "./Pages/LoginPage/Register.jsx";
import Login from "./Pages/LoginPage/Login.jsx";
import Product from "./Pages/WebApp/Product.jsx";
import Hero from "./Pages/WebApp/Hero.jsx";
import DialogLab from "./testing/DialogLab.jsx";

function getInitialTheme() {
  try {
    const val = localStorage.getItem("habitflow_theme");
    return val === "light" || val === "dark" ? val : "dark";
  } catch {
    return "dark";
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("habitflow_theme", next);
    } catch {
      
    }
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", next);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/app" element={<Product theme={theme} toggleTheme={toggleTheme} />}>
          <Route index element={<Hero />} />
        </Route>
        <Route path="/testing" element={<DialogLab />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
