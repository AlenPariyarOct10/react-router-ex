import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar';
import DefaultLayout from './layout/DefaultLayout';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import Contact from './pages/Contact';


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<DefaultLayout/>}>
          <Route index element={<Home/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="contact" element={<Contact/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Route>
      </Routes>
    </Router>
  );
}

export default App
