import React from 'react';
import {College} from './College'
export const NestedLooping=()=>{
    const collegeData=[
        {name:"cdu",city:"hyd",website:"www.com//cdu",
            student:[
                {
name:"kavya",
                age:21,
                marks:200
                }
            ]
                
            

        },
        {name:"gnu",city:"ibp",website:"www.com//ibp",
          student:[
                {
name:"kavya",
                age:21,
                marks:200
                }
            ]
                

                
            

        },
        {name:"cbit",city:"gandipet",website:"www.com//cbit",
           student:[
                {
name:"kavya",
                age:21,
                marks:200
                }
            ]
                

        },
        {name:"jnth",city:"kphb",website:"www.com//jntu",
           student:[
                {
name:"kavya",
                age:21,
                marks:200
                }
            ]
                

        }


    ]
    return (
        <>
        {
            collegeData.map((college)=>{
                return (
                    <div key="college">
<College college={college}/>
                    </div>
                )
            })
        }
        </>
    )
}