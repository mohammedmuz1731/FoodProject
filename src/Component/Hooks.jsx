
import {useState,useEffect} from 'react';

function Hooks() {
    let [counter, setCounter] = useState(0);

    useEffect(()=>{
        // console.log("useEffect running");
        document.title=`${counter}`;
    },[counter]);
 
    function increment(){
        setCounter(counter+1);
    }
    function decrement(){
        setCounter(counter-1);
    }



  return (
    <div>
      <h2>Counter : {counter}</h2>
      <button onClick={increment}>Increase</button>
      <button onClick={decrement}>Decrease</button>
    </div>
  );
}
export default Hooks;