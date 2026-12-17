// Create component
// connect CSS file to a component
import "./App.css";
import Products from "./components/Products";

function App() {
  // state(optional)
  // return a react element
  return (
    <div className="text-center">
      {/* Add Test1 as child */}
      <Products />
    </div>
  );
}

export default App;
