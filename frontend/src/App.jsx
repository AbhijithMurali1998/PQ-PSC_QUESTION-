import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Intro from "./pages/Into.jsx";
import Nav from "./pages/Nav.jsx";
import Registration from "./pages/Registration.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Subjects from "./components/Subjects.jsx";
import Questions from "./components/Questions.jsx";
import QuestionView from "./components/QuestionView.jsx";
import SavedQues from "./components/SavedQues.jsx";
// import Footer from "./pages/Footer.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Nav />
        {/* <Intro /> */}
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/questionview" element={<QuestionView />} />
          <Route path="/savedques" element={<SavedQues />} />
        </Routes>
        
      </BrowserRouter>
      {/* <Footer /> */}
    </>
  );
}

export default App;
