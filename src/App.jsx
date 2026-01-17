import "./App.css";
import InputForm from "./components/HomePage/InputForm";
import Home from "./pages/Home";
import Home2 from "./pages/Home2";
import Recommendations from "./pages/Recommendation";
import { Route, Routes } from "react-router-dom";


function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recommendations" element={<Recommendations />} />
      <Route path="/home2" element={<Home2/>}/>
    </Routes>
  );
}

export default App;
