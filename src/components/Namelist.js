import { useEffect, useState } from "react";

function App() {
  const [users, setUser] = useState([]);
  const [input, setinput] = useState('');
  const [loading, setloading] = useState(true);
  const [error, seterror] = useState(null);

  const handleinput = (e) => {
    setinput(e.target.value) ;
  }
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUser(data);


      }
      catch (error) {
        seterror(error.message);
      }
      finally {
        setloading(false);
      }
    }
    fetchdata();
  }, [])

  if(loading) return <p>Please Wait it is Loading.....</p>
  if(error) return <p>Error... {error}</p>

  const filterUsers = users.filter((item)=>(
    item.name.toLowerCase().includes(input.toLowerCase())
  ));
  return (
    <>
      <div>Name:
        <input onChange={handleinput} value={input} placeholder="Enter the name"></input>
      </div>
      {filterUsers.map((item)=>(
        <div key={item.id}>
          <p>{item.name}</p>
        </div>
      ))}
    </>
  )
}

export default App;