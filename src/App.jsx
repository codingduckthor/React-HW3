import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("привет");
  const toggleText = () =>
    setText((prev) => (prev === "привет" ? "пока" : "привет"));

  const [inputValue, setInputValue] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode((prev) => !prev);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="app">
      <h2>{text}</h2>
      <button onClick={toggleText} className="btn">
        Сменить текст
      </button>

      <hr />

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите текст"
        className="input"
      />
      <p>Вы ввели: {inputValue}</p>

      <hr />

      <button onClick={toggleTheme} className="btn">
        Переключить тему ({darkMode ? "тёмная" : "светлая"})
      </button>
    </div>
  );
}

export default App;
