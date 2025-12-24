import { useEffect, useState } from "react";



function App() {

  const [post, setpost] = useState([]);
  const [loading, setloading] = useState(true);
  const [error, seterror] = useState(null);


  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setloading(true);

        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();

        setpost(data);
      }
      catch (error) {
        seterror(error.message);
      }
      finally {
        setloading(false);
      }
    }
    fetchPosts();
  },[])

  return (
    <>
      <div>
        <h1>Posts</h1>

        <p>{loading ? 'Loading the data' : ''}</p>

        <div>
          {post.map((item) => (
            <div key={item.id}>
              <h2>{item.userId}</h2>
              <p>{item.title}</p>
            </div>
          )

          )}
        </div>
      </div>
    </>
  )
}

export default App;