// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';

// Pages
import Characters from "./pages/Characters";
import ViewCharacter from "./pages/ViewCharacter";
import Films from "./pages/films/Films";
import ViewFilm from "./pages/films/ViewFilm";

// Components
import NavBar from "./components/NavBar";

// Optional: Home page
function Home() {
  return <h2>Welcome to the Star Wars App!</h2>;
}

function App() {
  return (
    <BrowserRouter>
      {/* Navbar appears on all pages */}
      <NavBar />

      <div className="App">
        <Routes>
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* Characters list and details */}
          <Route path="/Characters" element={<Characters />} />
          <Route path="/ViewCharacter/:id" element={<ViewCharacter />} />

          {/* Films list and details */}
          <Route path="/Films" element={<Films />} />
          <Route path="/ViewFilm/:id" element={<ViewFilm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
