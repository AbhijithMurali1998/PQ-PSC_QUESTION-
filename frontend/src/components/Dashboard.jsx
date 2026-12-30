import React from "react";
import "../style/dashboard.css";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">PSC Preparation Dashboard</h1>

      <div className="dashboard-cards">
        <Link to="/subjects">
        <div className="dashboard-card">
          <div className="card-icon">📘</div>
          <h3>Subjects</h3>
          <p>Browse PSC syllabus subjects</p>
        </div></Link>

        <Link to="/questions">
        <div className="dashboard-card">
          <div className="card-icon">📝</div>
          <h3>Practice Questions</h3>
          <p>Attempt PSC model questions</p>
        </div>
        </Link>

        <Link to="/savedques">
        <div className="dashboard-card">
          <div className="card-icon">⭐</div>
          <h3>Saved Questions</h3>
          <p>Review bookmarked questions</p>
        </div>
        </Link>

        <Link>
        <div className="dashboard-card disabled">
          <div className="card-icon">📊</div>
          <h3>Mock Tests</h3>
          <p>Coming Soon</p>
        </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
