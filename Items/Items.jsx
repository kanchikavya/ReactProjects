import { useState } from "react";
// import "h8k-components";
import "./items.css";
export const Items=()=>{
const [items,setItems]=useState([]);
const [input,setInput]=useState("");
const handleEvent=()=>{
  if(input.trim!==""){
    setItems([...items,input])

    setInput("")
  }
}
  const handleDelete = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

return (

  <>
    <div className="container">  
  <h1>Item List </h1>
  <div className="form-row">
  <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
 placeholder="enter your name" />
  <button className="add-btn" onClick={handleEvent}>Add items</button>
</div>
  <ul>
    {items.map((item,index)=>(
      <li key={index}>
        {item}{" "}
              <button onClick={() => handleDelete(index)}>❌ </button>
      </li>
    ))}
  </ul>
  </div>
  </>
)
}