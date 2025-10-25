import React from 'react';
import {Student} from './Student';
export const ReuseComponent=()=>{
    const students=[
        {id:1,name:"kavya",age:21,marks:200},
        {id:2,name:"anusha",age:22,marks:250},
        {id:3,name:"divya",age:20,marks:300},
        {id:4,name:"harika",age:23,marks:150},
    ]
    return (
        <>
        <h1>reuse component in react.js</h1>
        {
            students.map((student)=>{
                return (
                    <div key={student.id}> 
<Student student={student}/>
                    </div>
                )
            })
        }
        </>
    )
}
export default ReuseComponent;