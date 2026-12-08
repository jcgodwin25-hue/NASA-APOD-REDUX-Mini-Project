// Additional tab

import react from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Button from "react-bootstrap/Button";
import {
    changeText,
    selectText,
    fetchTextAsync,
    selectstatus,
    resetText,
} from "./textSlice";


const Issatab = () => { 
    const text = useSelector(selectText);
    const status = useSelector(selectstatus);
    const dispatch = useDispatch();
    const [textValue, setTextValue] = useState("");
    
    const Issatab2 = (
   <div>
    <div className="container-fluid text-center">
        <p>Is goin down yall!</p>
        <div>
            <h1>I done did it again</h1>
            <p>{text}</p>

            <input aria-label="text value" value={textValue} onChange={(e) => setTextValue(e.target.value)}/>

            <p>{status}</p>
            <br></br>
            <br></br>
            <Button variant="primary" onClick={() => dispatch(changeText(textValue), setTextValue(""))}>
                Oops I did it again
            </Button>
            <br></br>
            <br></br>
            <Button onClick={() => { dispatch(fetchTextAsync(textValue)); setTextValue(""); }}>I played with your heart</Button>
        </div>
    </div>
   </div>

    );
return (
    <div>
    {Issatab2}
    </div>
);


};

export default Issatab;