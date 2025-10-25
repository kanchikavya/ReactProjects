import React,{useEffect} from 'react';
export const CounterProps=({count,data})=>{
   const handleFun=()=>{
      console.log("fun called");
   }
//    useEffect(()=>{
// handleFun();
//    },[count,data])
   useEffect(()=>{
      console.log("component mounted");
   },[])
   useEffect(()=>{
      console.log("component updated");
   },[count])
   useEffect(()=>{
      return()=>{
         console.log("component unmounted");
      }
     
   },[])
   return (
      <>
      <h2>count value{count}</h2>
      <h2>data value{data}</h2>
      </>
   )
}
