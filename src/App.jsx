// Create component
// connect CSS file to a component
import "./App.css";
import StateChangeDemo from "./components/StateChangeDemo";

function App() {
  // state(optional)
  // return a react element
  return (
    <div className="text-center">
      {/* Add Test1 as child */}
      <StateChangeDemo />
    </div>
  );
}

export default App;
