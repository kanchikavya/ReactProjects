import React from 'react';
import {Student} from './Student';
export const College=({college})=>{
    return (
        <>
        <ul style={{border:"2px solid red"}}>
            <li>name: {college.name}</li>
            <li>city: {college.city}</li>
            <li>website: {college.website}</li>
           

        </ul>
        {
            college.student.map((student,index)=>{
                return (
                    <div>
       <Student key={index} student={student} />

                    </div>
                )
            })
        }
        </>
    )
}