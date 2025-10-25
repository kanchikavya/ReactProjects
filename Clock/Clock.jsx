import React from "react";
import {RealTimeClock} from "./RealTimeClock";
import {useState} from "react";
export const Clock=()=>{
const [color,setColor]=useState("green")

    return (
<div>
    <h3>Digital clock in react.js</h3>
    <select name="" id="" onChange={(e)=>setColor(e.target.value)}>
        <option value="blue">blue</option>
        <option value="green">green</option>
        <option value="orange">orange</option>
        <option value="yellow">yellow</option>
        <option value="maroon">maroon</option>
        <option value="pink">pink</option>


    </select>
    <RealTimeClock color={color}/>
</div>
    )

}
export default Clock;
