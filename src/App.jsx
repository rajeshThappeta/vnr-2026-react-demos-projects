// Create component
// connect CSS file to a component
import "./App.css";
import ApiCall from "./components/ApiCall";

function App() {
  // state(optional)
  // return a react element
  return (
    <div className="text-center">
     
      <ApiCall />
    </div>
  );
}

export default App;
