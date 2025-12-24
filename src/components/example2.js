import { useEffect, useState } from "react";


function App() {

  const[count, setcount] = useState(100);

  const[age, setage] = useState(1);
  const countAge = ()=>{
    setage(age+1);
  }

  const increment = ()=>{
    setcount(count+1)
  }


  // useEffect(() => {
  //   console.log('component mounted')
  // })this will be loaded everytinme there is an interaction or change in the count or age. 
  // useEffect(() => {
  //   console.log('component mounted')
  // },[])this will load only once at the starting. 

  //  useEffect(() => {
  //   console.log('component mounted')
  // },[count]) here only on change of count this will be loaded. 

   useEffect(() => {
    console.log('component mounted')
  },[count, age])//here this will be loaded when there is change in both the values

  //clean up
  useEffect(()=>{
    const timer = setInterval(()=>{
      console.log('timer is running', timer)
    }, 2000);

    return ()=>{
      clearInterval(timer);
      console.log('Time is cleared.')
    }
  })
  return (
    <>
      <h1>Hello</h1>
      <h2>The value is: {count}</h2>
      <h2>Age is: {age}</h2>
      <button onClick={increment}>Click Me</button>
      <button onClick={countAge}>Age Counter</button>
    </>
  );
}

export default App;
