import { useEffect } from "react";


function App() {

  useEffect(()=>{
    console.log('component mounted')
  },[])

  return (
    <>
  <h1>Hello</h1>
    </>
  );
}

export default App;
