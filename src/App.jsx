import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    if (display === "0" && value !== ".") {
      setDisplay(value);
    } else {
      setDisplay((prev) => prev + value);
    }
  };

  const clearDisplay = () => {
    setDisplay("0");
  };

  const deleteLast = () => {
    setDisplay((prev) =>
      prev.length > 1 ? prev.slice(0, -1) : "0"
    );
  };

  const calculate = () => {
    try {
      const expression = display.replace("×", "*").replace("÷", "/");

      const result = eval(expression).toString();

      setHistory((prev) => [
        `${display} = ${result}`,
        ...prev,
      ]);

      setDisplay(result);
    } catch {
      setDisplay("Erro");
    }
  };

  useEffect(() => {
    const handleKeyboard = (event) => {
      const key = event.key;

      if ("0123456789+-*/.".includes(key)) {
        handleClick(key);
      }

      if (key === "Enter") {
        calculate();
      }

      if (key === "Backspace") {
        deleteLast();
      }

      if (key === "Escape") {
        clearDisplay();
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [display]);

  const buttons = [
    "7", "8", "9", "÷",
    "4", "5", "6", "×",
    "1", "2", "3", "-",
    "0", ".", "+", "="
  ];

  return (
    <div className="container">
      <div className="calculator">
        <h1>Calculadora</h1>

        <div className="display">
          {display}
        </div>

        <div className="actions">
          <button onClick={clearDisplay}>C</button>
          <button onClick={deleteLast}>⌫</button>
        </div>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() =>
                btn === "="
                  ? calculate()
                  : handleClick(btn)
              }
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      <div className="history">
        <h2>Histórico</h2>

        <button
          className="clear-history"
          onClick={() => setHistory([])}
        >
          Limpar histórico
        </button>

        {history.length === 0 ? (
          <p>Nenhum cálculo ainda.</p>
        ) : (
          history.map((item, index) => (
            <p key={index}>{item}</p>
          ))
        )}
      </div>
    </div>
  );
}

export default App;