import React, { useContext } from "react";
import Header from "./components/Header";
import Movies from "./components/Movies";
import { Route, Routes } from "react-router-dom";
import MovieDetails from "./components/MovieDetails";
import { LanguageContext } from "./context/LanguageContext";
import AddGame from "./components/AddGame";

const App = () => {
  const { language } = useContext(LanguageContext);
  return (
    <div dir={language === "ar" ? "rtl" : "ltr"}>
      <Header />
      <Routes>
        <Route path="/" element={<Movies />} />
        <Route path="/movie-details/:id" element={<MovieDetails />} />
        <Route path="/add-game" element={<AddGame />} />
      </Routes>
    </div>
  );
};

export default App;
