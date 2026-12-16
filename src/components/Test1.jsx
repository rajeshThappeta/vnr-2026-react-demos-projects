function Test1() {
  //state
  let userName = "ravi";

  let student = {
    rollNo: 100,
    name: "vikas",
  };

  let marks = [10, 20, 30, 40, 50, 60];

  // return react element
  return (
    <div className="bg-sky-300">
      <h1 className="text-5xl text-gray-400">Test1 component</h1>
      <h2 className="text-3xl">Username : {userName}</h2>
      <h2 className="text-3xl">Rollno : {student.rollNo}</h2>
      <h2 className="text-3xl">Rollno : {student.name}</h2>

      {marks.map((element, index) => (
        <h3 className="text-3xl" key={index}>
          {element}
        </h3>
      ))}
    </div>
  );
}

export default Test1;

// for, while,forEach
// filter,map
