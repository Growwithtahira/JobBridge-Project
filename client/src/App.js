import React from 'react';
import './App.css';
import Register from './components/Register'; // <-- Yahan humne Register component ko import kiya

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to JobBridge</h1>
        <Register /> {/* <-- Aur yahan usko page par display kiya */}
      </header>
    </div>
  );
}

export default App;
