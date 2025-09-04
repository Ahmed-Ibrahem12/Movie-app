import { useContext } from "react";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import { LanguageContext } from "./context/LanguageContext";
import SignUp from "./Pages/SignUp";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Pages/Home";
import MovieDetails from "./Pages/MovieDetails";
import Login from "./Pages/Login";
import "@smastrom/react-rating/style.css";
import FavList from "./Pages/FavList";
import MainLayout from "./components/MainLayout";
import About from "./Pages/About";

const App = () => {
  const { language } = useContext(LanguageContext);
  return (
    <>
      <div dir={language === "ar" ? "rtl" : "ltr"}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/movie-details/:id" element={<MovieDetails />} />
            <Route path="/fav" element={<FavList />} />
            <Route path="/about" element={<About />} />
          </Route>
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
      <ToastContainer position="top-center" autoClose={1000} theme="colored" />
    </>
  );
};

export default App;
