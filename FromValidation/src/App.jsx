import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './App.css'
import Regex from './Component/Regex';
import Validation from './Component/Validation';
import ControlledCompValidation from './Component/ControlledCompValidation';
function App() {
  return (
    <>
      {/* <ControlledCompValidation/> */}
      {/* <Regex/> */}
      <Validation />
    </>
  );
}

export default App
