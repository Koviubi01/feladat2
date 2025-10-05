import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import BookSearch from "./BookSearch";
import MovieSearch from "./MovieSearch";
import "./App.css";


export default function App() {
  return (
    <div className="App">
      <nav className="nav">
        <Link to="/">Nyitólap</Link> |{" "}
        <Link to="/books">Könyv kereső</Link> |{" "}
        <Link to="/movies">Film kereső</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BookSearch />} />
        <Route path="/movies" element={<MovieSearch />} />
      </Routes>
    </div>
  );
}
