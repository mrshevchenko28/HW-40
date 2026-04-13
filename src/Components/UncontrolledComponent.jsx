import React, { useRef } from "react";

function UncontrolledComponent() {
    const inputRef = useRef(null);

    const handleSubmit = (event) => {
        event.preventDefault(); 
        console.log("Ref Value:", inputRef.current.value);
    };

    return (
        <div className="container">
            <h1 className="title">Uncontrolled Component</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    className="input-field"
                    ref={inputRef} 
                    type="text" 
                    defaultValue="Enter Name" 
                />
                <button className="button" type="submit">Submit</button>
            </form>
        </div>
    );
};

export default UncontrolledComponent;