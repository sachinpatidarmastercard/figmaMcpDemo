import React from 'react';
import Header from './components/Header';
import Home from './components/home/Home';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <Home />
    </div>
  );
};

export default App;
