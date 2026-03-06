import { useState } from "react";
import "./App.css";
import { PickerList } from "./components/PickerList/PickerList";
import Display from "./components/Display/Display";
function App() {
  const [hasDifficulty, setHasDifficulty] = useState("");
  // console.log("Selected difficulty : ", hasDifficulty);
  return (
    <div className="Picker">
      <header className="Picker-header">
        <h1 className="Picker-title">Smart difficulty picker</h1>
      </header>
      <div className="Picker-main">
        <PickerList
          parentClass=""
          setHasDifficulty={setHasDifficulty}
          hasDifficulty={hasDifficulty}
        />

        <Display parentClass={"Picker-main"} hasDifficulty={hasDifficulty} />
      </div>
      {hasDifficulty && (
        <p>
          <strong
            className="Picker-main-reset"
            onClick={() => setHasDifficulty("")}
          >
            Reset
          </strong>
        </p>
      )}
    </div>
  );
}

export default App;
