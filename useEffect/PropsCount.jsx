import React from 'react';
import {CounterProps} from './CounterProps';
import {useState} from 'react';
export const PropsCount=()=>{
    const [count,setCount]=useState(0)
    const [data,setData]=useState(0)
    // const [display,setDisplay]=useState(false)  // to show and hide component, unmounting
    const [display,setDisplay]=useState(true)  // to show and hide component, unmounting

    
    return (
        <>
{/* <h4>count value</h4> */}
<button onClick={()=>setCount(count+1)}>count</button>
<button onClick={()=>setData(data+1)}>data</button>
{
    display ?<CounterProps count={count} data={data}/>:null
}
<button onClick={()=>setDisplay(!display)}>toggle component</button>

        </>
    )
}
export default PropsCount;