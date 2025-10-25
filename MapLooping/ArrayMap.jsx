import React from 'react';
export const ArrayMap=()=>{
    const students=[
        {id:1,name:"kavya",age:21,marks:200},
        {id:2,name:"anusha",age:22,marks:250},
        {id:3,name:"sneha",age:20,marks:300},
        {id:4,name:"harika",age:23,marks:150},
    ]
    return (
        <>
    <table border="1">
        <thead>
            <tr>
                <td>id</td>
                <td>name</td>
                <td>age</td>
                <td>marks</td>
            </tr>
        </thead>
        {
students.map((student)=>{
    return (
        <tbody>
 <tr key={student.index}>
    <td>{student.id}</td>
    <td>{student.name}</td>
    <td>{student.age}</td>
    <td>{student.marks}</td>
 </tr>

        </tbody> 
    )
})
        }
    </table>
<h1>Array map example</h1>
        <h3>dummy table</h3>
        <table border="1">
            <thead>
                <tr>
                    <td>id</td>
                    <td>name</td>
                        <td>age</td>
                        <td>marks</td>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>kavya</td>
                    <td>21</td>
                    <td>200</td>
                     </tr>
                                <tr>
                    <td>1</td>
                    <td>kavya</td>
                    <td>21</td>
                    <td>200</td>
                </tr>
                                <tr>
                    <td>1</td>
                    <td>kavya</td>
                    <td>21</td>
                    <td>200</td>
                </tr>              
                  <tr>
                    <td>1</td>
                    <td>kavya</td>
                    <td>21</td>
                    <td>200</td>
                </tr>
            </tbody>
        </table>
        </>
    )
}