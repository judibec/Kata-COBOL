import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Transcript from "../pages/Transcript";

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Transcript />} />
        <Route path="/transcript" element={<Transcript />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;