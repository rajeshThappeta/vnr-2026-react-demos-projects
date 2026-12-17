import { useState } from "react";

function StateChangeDemo() {
  //state hooks(functions)
  let [x, setX] = useState(10);

  let [user, setUser] = useState({
    uno: 100,
    name: "ravi",
    city: "hyderabad",
  });

  let [marks, setMarks] = useState([10, 20, 30]);

  //function to change state
  const changeX = () => {
    setX(x + 10);
  };

  const changeUser = () => {
    setUser({ ...user, name: "Ravi kumar", city: "Bangalore" });
  };

  const addMarks = () => {
    setMarks([...marks, 40]);
  };

  // const deleteMarkByIndex=(index)=>{}
  // const updateMarkByIndex=(index)=>{}

  return (
    <div>
      <h2 className="text-2xl"> X : {x}</h2>
      <button className="bg-orange-400 p-3 mt-5" onClick={changeX}>
        Change Value of X
      </button>

      <div className="bg-green-100 p-5 mt-5">
        <h1 className="text-4xl">User details</h1>
        <p className="text-2xl mt-5">Userno : {user.uno}</p>
        <p className="text-2xl">Name : {user.name}</p>
        <p className="text-2xl">City : {user.city}</p>
        <button className="bg-amber-600 p-3 mt-3" onClick={changeUser}>
          Change User details
        </button>
      </div>

      <div className="mt-5 bg-orange-300 p-5">
        <h1 className="text-4xl">Marks</h1>
        {
            marks.map((m,index)=><p key={index} className="text-2xl">{m}</p>)
        }

        <button className="bg-sky-600 p-2 text-white" onClick={addMarks}>Add new marks</button>
      </div>
    </div>
  );
}

export default StateChangeDemo;
