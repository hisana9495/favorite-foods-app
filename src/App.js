import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const favoriteFoods = ["Shawarma", "Ice Cream", "Mandi", "Biryani"];
  const [message, setMessage] = useState("Select a food that you love!");

  const handleClick = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div className="container mt-4">
      <h1>My Favorite Foods</h1>
      <ul className="list-group mb-3">
        {favoriteFoods.map((food, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {food}
            <button
              className="btn btn-primary btn-sm"
              onClick={() => handleClick(food)}
            >
              Show Love
            </button>
          </li>
        ))}
      </ul>
      <p className="lead">{message}</p>
    </div>
  );
}

export default App;