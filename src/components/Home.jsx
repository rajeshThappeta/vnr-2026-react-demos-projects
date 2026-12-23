import useCounterStore from "../store/TestStore";

function Home() {
  // get state and actions from global store
  const { counter, increment, decrement, reset } = useCounterStore();

  return (
    <div>
      <h1 className="bg-amber-500 p-10 text-center text-4xl">Home</h1>
      <h2 className="text-2xl text-center mt-5"> Counter :{counter}</h2>
      <button className="bg-green-400 p-3" onClick={increment}>
        Increment
      </button>
      <button className="bg-yellow-400 p-3" onClick={decrement}>
        Decrement
      </button>
      <button className="bg-pink-400 p-3" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default Home;
