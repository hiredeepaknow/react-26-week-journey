import "./App.css";
import Introduction from "./components/Introduction";

function App() {
  const fname = "deepak";
  return (
    <div className="App" style={{ border: "5px solid black" }}>
      <h1 className="title" style={{ color: "darkblue" }}>
        Hello, I'm {fname}
      </h1>
      <p>Welcome to my react journey</p>
      <button onClick={() => alert("Day-1 complete")}>Click Me</button>
      <Introduction />
    </div>
  );
}

export default App;
