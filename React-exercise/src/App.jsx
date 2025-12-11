import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Home from "./Components/Home";
import Navcomp from "./Components/Navcomp";
import Clothes from "./Components/Clothes";
import Electronics from "./Components/Electronics";
import Furniture from "./Components/Furniture";
import Shoes from "./Components/Shoes";
import Miscellaneous from "./Components/Miscellaneous";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <BrowserRouter>
        <Navcomp />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Clothes/:newuser" element={<Clothes />} />
          <Route path="/Electronics" element={<Electronics />} />
          <Route path="/Furniture" element={<Furniture />} />
          <Route path="/Shoes" element={<Shoes />} />
          <Route path="/Shoes" element={<Shoes />} />
          <Route path="/Miscellaneous" element={<Miscellaneous />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
