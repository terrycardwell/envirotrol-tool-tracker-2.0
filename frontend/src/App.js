import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ToolScanPage from './pages/ToolScanPage';
import EmployeesPage from './pages/EmployeesPage';
import TransactionsPage from './pages/TransactionsPage';

function App() {
  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/">Scan Tool</Link></li>
          <li><Link to="/employees">Employees</Link></li>
          <li><Link to="/transactions">Transactions</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<ToolScanPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
      </Routes>
    </Router>
  );
}

export default App;