function Child({counter,product,incrementCounter}) {
  // {counter : 1 ,product :{pid:100,name:"TV"},incrementCounter:fn}

  return (
    <div className="bg-orange-200 p-5">
      <h1 className="text-4xl">Child Component</h1>
      <p className="text-2xl">Counter : {counter}</p>
      <p>ProductID : {product.pid}</p>
      <p>Name :{product.name}</p>
      <button
        className="bg-red-700 p-2 text-white m-4"
        onClick={incrementCounter}
      >
        +
      </button>
    </div>
  );
}

export default Child;
