import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TodoList from './pages/TodoList';
import TodoDetail from './pages/TodoDetail';
import './index.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">📝 Todo App</Link>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/todo" element={<TodoDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
