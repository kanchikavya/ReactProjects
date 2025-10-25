import React from 'react';
import {useState,useEffect} from 'react';
export const RealTimeClock=({color})=>{
    const [time,setTime]=useState(0);
    useEffect(()=>{
         setInterval(()=>{
            const currentTime=new Date().toLocaleTimeString();
            setTime(currentTime);
        },1000)
    },[])
    return(
        <div>
            <h2 style={{border:"2px solid black",backgroundColor:"grey", borderRadius:"10px",boxShadow:"revert", padding:"10px",color:color,fontWeight:"700"}}>{time}</h2>
            </div>
    )

}