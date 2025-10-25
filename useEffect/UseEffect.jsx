import React, { useEffect } from 'react';
import {useState} from 'react';
export const UseEffect=()=>{
    const [count,setCount]=useState(0)
    const [data,setData]=useState(0);
   const callOnce=()=>{
      console.log("call the function once");
   }
   useEffect(()=>{
callOnce();
   },[count,data])
   
   return (
      <>
      <h3>counter value</h3>
      <button onClick={()=>setCount(count +1)}>count{count}</button>
<button onClick={()=>setData(data+1)}>data {data}</button>


      </>
   )
}
export default UseEffect;