import React from 'react';
import './Toggle.css';
import {ParentToggle} from '../ParentToggle';
import {useState} from 'react';

export const Toggle=()=>{
    const [isOn,SetIsOn]=useState(false);
const handleToggle=()=>{
    SetIsOn(!isOn);
}
    return (
        <>
 <h1>Toggle is {isOn?'ON':'OFF'}</h1>
<ParentToggle isOn={isOn} handleToggle={handleToggle}/>

        
        </>
        
     
    )
}
export default Toggle;
