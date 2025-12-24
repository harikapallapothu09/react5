import { useEffect, useState } from "react";


function App(){

  const[count, setcount] = useState(0);
  const increase = ()=>{
    setcount(count+1)
  }

  useEffect(()=>{
    if(count>5){
      alert('Sorry, cant add more items');
      setcount(count-1);
    }
  })
  return (
    <>
    <h2>Cart Count: {count}</h2>
    <button onClick={increase}>Add to Cart</button>
    </>
  )
}

export default App;