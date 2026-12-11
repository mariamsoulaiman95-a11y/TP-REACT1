import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import axios from "axios";
import "./App.css";
import MovieCard from "./MovieCard";
import MovieDetail from "./MovieDetail";

function HomePage({ items }) {
  return (
    <div className="app">
      <header className="header">
        <h1>Films Populaires</h1>
      </header>

      <main className="grid">
        {items.map((item) => (
          <MovieCard
            key={item.id}
            id={item.id}
            title={item.name}
            image={item.image?.medium}
            rating={item.rating?.average}
          />
        ))}
      </main>
    </div>
  );
}

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.tvmaze.com/shows")
      .then((response) => {
        setItems(response.data.slice(0, 12));
      })
      .catch((error) => {
        console.error("Erreur :", error);
      });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage items={items} />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;