import { useEffect, useState } from "react";


function App(){

  const[data, setdata] = useState([]);
  const[loading, setloading] = useState(true);
  const[error, seterror] =useState(null);

  const fetchcat = async ()=>{
      try{
        const response = await fetch('https://api.thecatapi.com/v1/images/search?limit=10');
        const result = await response.json();
        setdata((prevCats)=> [...prevCats, ...result]);
      }
      catch(error){
        seterror(error.message)
      }
      finally{
        setloading(false);
      }
    }
  useEffect(()=>{
    
    fetchcat();
  },[])

  if(loading) return <p>Loading...</p>
  if(error) return <p>Error...{error}</p>
  return(
    <>
    <div>Cat Gallery</div>

    {data.map((item)=>(
      <img src={item.url} alt="cat_image"/>
    ))}

    <button onClick={fetchcat}>Load More cats</button>
    </>
  )
}

export default App;