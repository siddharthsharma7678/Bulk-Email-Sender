import "./App.css";
import Navbar from "./components/Navbar";
import SendEmail from "./components/SendEmail";
import SendWhatsapp from "./components/SendWhatsapp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div className="main-div">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<SendEmail />}></Route>
          <Route path="/SendWhatsapp" element={<SendWhatsapp />}></Route>
        </Routes>
      </Router>
    </div>
  );
}
