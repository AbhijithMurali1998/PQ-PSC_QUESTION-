import React from "react";
import "../style/intro.css";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const Into = () => {
  return (
    <>
    <div className="intro-wrapper">
      <div className="intro-card">
        <h1>Welcome to the PSC Questions and Answer</h1>
        <p>Your one-stop platform for all PSC exam preparation needs.</p>
        <Link className="navbar-brand" to="/dashboard"><button className="btn btn-success mt-3" >Start</button></Link>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Into;
