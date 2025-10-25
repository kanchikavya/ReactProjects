import React from 'react'
export const Student=({student})=>{
    return (
        <>
        <h2>student list</h2>
        <ul>
            <li>id: {student.id}</li>
            <li>name: {student.name}</li>
            <li>age: {student.age}</li>
            <li>marks: {student.marks}</li>

        </ul>
        </>

    )
}
export default Student;