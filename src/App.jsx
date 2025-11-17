import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Destinations from './components/Destionations.jsx';
import Goals from './components/Goals';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Destinations />
      <Goals />
    </div>
  );
}

export default App;