import React from 'react';
import './Radio.css'
import {useState} from 'react';
export const Radio=()=>{
    const [gender,setGender]=useState("");
    const [skills,setSkills]=useState("");
const genderOptions=["male","female","other"]
    return (
        <>
        <h1>Radio button example</h1>
        <div className="RadioContainer">
           {/* <input type="radio" name="gender" id="male" onChange={(e)=>setGender(e.target.value)} value={"male"}/>male
           <label htmlFor="male"></label>
            <input type="radio" name="gender" id="female"   onChange={(e)=>setGender(e.target.value)} value={"female"} />female
           <label htmlFor="female"></label>
           <h2>select gender:{gender} </h2> */}
           {
 genderOptions.map((option,index)=>{
    return (
        <div key={index}>
            <input type="radio" id={option} value={option} name="gender" onChange={(e)=>setGender(e.target.value)} checked={gender==option} />
            <label htmlFor={option}>{option}</label>

            </div>
           
    )
 })
           }
          
           


        </div>
         <h2>{gender}</h2>
 <br/> <br/> <br/>
 <select name="" id="" defaultValue="skills" onChange={(e)=>setSkills(e.target.value)} >
    <option value="html">html</option>
    <option value="css">css</option>
    <option value="js">js</option>
    <option value="react">react.js</option>
    <option value="node.js">node.js</option>


 </select>
<h1>{skills}</h1>

        </>
    )
}