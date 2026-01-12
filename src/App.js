import { useState } from "react";
import "./App.css";

function App() {
  const [array, setArray] = useState([]);
  const [comparing, setComparing] = useState([]);
  const [sortedIndex, setSortedIndex] = useState([]);
  const [isSorting, setIsSorting] = useState(false);

  const generateArray = () => {
    if (isSorting) return;
    const length = Math.floor(Math.random() * 11) + 10;
    const newArray = Array.from({ length }, () =>
      Math.floor(Math.random() * 200) + 20
    );
    setArray(newArray);
    setSortedIndex([]);
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const bubbleSort = async () => {
    setIsSorting(true);
    let arr = [...array];

    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setComparing([j, j + 1]);
        await sleep(300);

        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
          await sleep(300);
        }
      }
      setSortedIndex((prev) => [...prev, arr.length - i - 1]);
    }

    setComparing([]);
    setSortedIndex((prev) => [...prev, 0]);
    setIsSorting(false);
  };

  return (
    <div className="app">
      <h2>Bubble Sort Visualizer</h2>

      <div className="bars">
        {array.map((value, index) => {
          let color = "blue";
          if (comparing.includes(index)) color = "red";
          if (sortedIndex.includes(index)) color = "green";

          return (
            <div
              key={index}
              className="bar"
              style={{
                height: `${value}px`,
                backgroundColor: color,
              }}
            ></div>
          );
        })}
      </div>

      <div className="buttons">
        <button onClick={generateArray} disabled={isSorting}>
          Generate New Array
        </button>
        <button onClick={bubbleSort} disabled={isSorting}>
          Start Sorting
        </button>
      </div>
    </div>
  );
}

export default App;
