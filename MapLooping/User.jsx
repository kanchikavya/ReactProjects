export const User=({user})=>{
    return (
        <>
{/* <h1>user component</h1> */}
<div style={{ border:"2px solid green",margin:"10px", height:"150px",width:"150px"}} >
<h3 >id:<span style={{color:"red"}}>{user.id}</span></h3>
<h3>name: <span style={{color:"red"}}>{user.name}</span></h3>
<h3>age: <span style={{color:"red"}}>{user.age}</span></h3>
<h3>college: <span style={{color:"red"}}>{user.college}</span></h3>

</div>

        </>
    )
}
export default User;