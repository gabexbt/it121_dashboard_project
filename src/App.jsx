import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Employees from './pages/Employees';
import Assignments from './pages/Assignments';

const App = () => {
  // Simple check to see if we have an error during render
  try {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <Router>
          <div className="flex">
            <Sidebar />
            <main className="flex-1 lg:ml-[240px] ml-[80px] p-4 lg:p-8">
              <div className="max-w-[1400px] mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/employees" element={<Employees />} />
                  <Route path="/assignments" element={<Assignments />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            </main>
          </div>
        </Router>
      </div>
    );
  } catch (error) {
    console.error("App render error:", error);
    return <div className="p-10 text-red-500">Something went wrong. Please check console.</div>;
  }
};

export default App;
