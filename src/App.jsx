import "./App.css";
import { HashRouter, Route, Routes } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Intro from "./Components/Intro";
import Filter from "./Components/Filter";
import Topics from "./Components/Topics";
import Footer from "./Components/Footer";
import Notes from "./Components/Notes";
import Pdf from "./Components/Pdf.jsx";
import Contact from "./Components/Contact.jsx";
import FAQ from "./Components/FAQ.jsx";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Intro />
              <Filter />
              <Topics />
              <Footer />
            </>
          }
        />
        <Route
          path="/results"
          element={
            <>
              <Navbar />
              <Notes />
              <Footer />
            </>
          }
        />
        <Route
          path="/results/view"
          element={
            <>
              <Navbar />
              <Pdf />
              <Footer />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <Navbar />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route
          path="/FAQ"
          element={
            <>
              <Navbar />
              <FAQ />
              <Footer />
            </>
          }
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
