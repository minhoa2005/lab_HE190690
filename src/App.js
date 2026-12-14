import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import axios from "axios";

export const api = axios.create({ baseURL: "http://localhost:9999" });

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
