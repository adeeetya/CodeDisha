import React from "react";
import '../App.css'

function ModeToggle({ mode, setMode }) {
    return (
        
        <>
        <div className="ModeToggle"> 
            <label className="label">
                <input
                    type="radio"
                    name="mode"
                    value="Hint"
                    checked={mode === "Hint"}
                    onChange={() => setMode("Hint")}
                />
                Hint Mode
            </label>
            <label className="label">
                <input
                    type="radio"
                    name="mode"
                    value="Code"
                    checked={mode === "Code"}
                    onChange={() => setMode("Code")}
                />
                Code Feedback
            </label>
            <br/>
            
        </div>
        <hr className="full-line-ModeToggle" />
        </>
    );
}

export default ModeToggle;
