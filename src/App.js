import React from "react";
import Weather from "./components/Weather";
import "./App.css";

function App() {
  return (
    <>
      <header className="app-header">
        <h1>Weather Report App</h1>
      </header>

      <Weather />

      <footer className="app-footer">
        <p>Powered by OpenWeatherMap</p>
      </footer>
    </>
  );
}

export default App;
