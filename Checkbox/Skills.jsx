import React, { useState } from 'react';
import './Skills.css';
export const Skills = () => {
  const [skills, setSkills] = useState([]);

  const handleSkills = (e) => {
    const { value, checked } = e.target;

    console.log(value, checked);

    if (checked) {
      setSkills(prev => [...prev, value]);
    } else {
      setSkills(prev => prev.filter((skill) => skill !== value));
    }
  };

  const clearAll = () => {
    setSkills([]);
  };

  return (
    <div className="skills-container">
      <h1>Skills</h1>
      
      <div className="checkboxes">
        <div>
          <input type="checkbox" id="html" value="html" onChange={handleSkills} checked={skills.includes("html")}/>
          <label htmlFor="html">HTML</label>
        </div>

        <div>
          <input type="checkbox" id="css" value="css" onChange={handleSkills} checked={skills.includes("css")}/>
          <label htmlFor="css">CSS</label>
        </div>

        <div>
          <input type="checkbox" id="js" value="js" onChange={handleSkills} checked={skills.includes("js")}/>
          <label htmlFor="js">JavaScript</label>
        </div>

        <div>
          <input type="checkbox" id="react" value="react.js" onChange={handleSkills} checked={skills.includes("react.js")}/>
          <label htmlFor="react">React.js</label>
        </div>

        <div>
          <input type="checkbox" id="node" value="node.js" onChange={handleSkills} checked={skills.includes("node.js")}/>
          <label htmlFor="node">Node.js</label>
        </div>
      </div>

      <h2>Selected skills: {skills.join(", ") || "Nothing selected"}</h2>

      <button onClick={clearAll}>Clear All</button>

      
       
    </div>
  );
};

export default Skills;