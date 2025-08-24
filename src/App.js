import React from 'react';
import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Counter } from './features/counter/Counter';
import './App.css';
import DatabaseMigration from './components/DatabaseMigration';
import Header from "./components/Header";
import JobsPage from "./components/Jobs/JobsPage";

function App() {
  return (
      <Router>
      {/* <Header /> */}
      <Routes>
        <Route path="/" element={<DatabaseMigration />} />
        <Route path="/jobs" element={<JobsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
