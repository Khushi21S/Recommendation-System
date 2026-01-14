import "./App.css";
import InputForm from "./components/HomePage/InputForm";
import Home from "./pages/Home";
import Recommendations from "./pages/Recommendation";
import { Route, Routes } from "react-router-dom";


function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recommendations" element={<Recommendations />} />
    </Routes>
  );
}

export default App;
