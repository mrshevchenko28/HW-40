import React, { useState } from "react"  

function ControlledComponent(){
    const [inputValue, setInputValue] = useState("");
   function handleInputChange(event){
        setInputValue(event.target.value);
        
    };
   const handleSubmit = (event) => {
        if (event) event.preventDefault(); 
        console.log("Your Name:", inputValue);
    };
    return(
        <div className="container">
            <h1 className="title">Controlled Component</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    className="input-field"
                    type="text" 
                    placeholder="Enter Name" 
                    value={inputValue} 
                    onChange={handleInputChange}
                />
            <button className="button" type="submit">Submit</button>
            </form>
            <p className="paragraph">You are typing: {inputValue}</p>
        </div>
    );
}

export default ControlledComponent