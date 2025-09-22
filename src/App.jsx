import React from "react";
import LandingPage from "./components/LandingPage/LandingPage";
import NavBar from "./components/NavBar/NavBar";
import Contents from "./components/Contents/Contents";
import Focus from "./components/Focus/Focus";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="container">
      <NavBar />
      <LandingPage />

      <Contents />
      <Focus />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
