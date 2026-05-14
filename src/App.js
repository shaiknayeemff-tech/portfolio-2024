// App.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './Components/layout/layout';
import Home from './Components/home/home';
import About from './Components/about/abot';
import Qualification from './Components/Qualification/quan';
import Projects from './Components/projects/proj';
import Experience from './Components/experience/expe';
import Activity from './Components/activity/cert';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/qualification" element={<Qualification />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/activities" element={<Activity />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
