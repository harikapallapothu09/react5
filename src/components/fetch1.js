import { useEffect, useState } from "react";



function App() {

  const [posts, setposts] = useState([]);
  const [loading, setloading] = useState(true);
  const [err, seterr] = useState(null);


  useEffect(() => {

    const fetchdata = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setposts(data);
      }

      catch (error) {
        seterr(error.message);
      }
      finally {
        setloading(false);
      }

    }
    fetchdata();
  }, [])
  return (
    <>
      <h2>Data fetched is:</h2>
      <p>{loading ? 'Loading the data' : ''}</p>
      {err && <p style={{ color: 'red' }}>Error: {err}</p>}
      {posts.map((post)=>(
        <ul key={post.id}>
          <li>{post.name}
          </li>
          <li>{post.address.city}</li>
        </ul>
      ))}

    </>
  )
}


export default App;