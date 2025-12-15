import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import './custom.css'
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";

import "./index.css"
import "././assets/font-awesome.css"
import './all.css'
import './extraclasses.css'
// import './custom.css'
// import "bootstrap/dist/css/bootstrap.min.css";


import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
