import { useState, useEffect } from "react";

function ApiCall() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  

  const getData = async () => {
    try {
      let res = await fetch("https://jsonplaceholder.typicode.com/post");
      console.log(res);
      if (res.status === 200) {
        let postsData = await res.json();
        //console.log(postsData)
        setPosts(postsData);
      } else {
        throw new Error(res.status);
      }
    } catch (e) {
      console.log("error is", e);
      setError(e.message);
    }
  };

  useEffect(() => {
    getData();
  }, []);



  return (
    <div>
      {error !== null ? (
        <p className="text-2xl text-red-500">{error}</p>
      ) : (
        <div>
          <h1 className="text-3xl">List of posts</h1>
          <p>No of posts : {posts.length}</p>
        </div>
      )}
    </div>
  );
}

export default ApiCall;
