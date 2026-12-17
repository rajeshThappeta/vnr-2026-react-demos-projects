import Child from "./Child";
import { useState } from "react";

function Parent() {
  let [counter, setCounter] = useState(1);
  let [product,setProduct]=useState({
    pid:100,name:"TV"
  })

  const incrementCounter = () => {
    setCounter(counter + 1);
  };

  return (
    <div className="bg-sky-200 p-5">
      <h1 className="text-4xl">Parent Component</h1>
      <p className="text-2xl">Counter : {counter}</p>
      <button
        className="bg-sky-700 p-2 text-white m-4"
        onClick={incrementCounter}
      >
        +
      </button>
      <Child 
        counter={counter} 
        product={product} 
        incrementCounter={incrementCounter}
        />
    </div>
  );
}

export default Parent;
