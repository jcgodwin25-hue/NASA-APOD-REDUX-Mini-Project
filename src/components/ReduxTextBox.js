//ReduxTextBox.js

import React from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";//useSelector selects a specific piece iof data from the global redux, while useDispatch sends a an action, which is a instruction object describing what happened. 
import Button from "react-bootstrap/Button";
import {
  changeText,
  changeText2,
  selectText2,
  selectText,
  fetchTextAsync,
  selectstatus,
  resetText
} from "./textSlice";

const ReduxTextBox = () => {
  const text = useSelector(selectText);
  const text2 = useSelector(selectText2);
  const status = useSelector(selectstatus);
  const dispatch = useDispatch();
  const [textValue, setTextValue] = useState("");
  const [textValue2, setTextValue2] = useState("");


const stuff = (
    <div>
      <div className="container-fluid text-center">
        <p>This is the redux page. simple text box.</p>
        <div>
          <h1>Text</h1>
          <p>{text}</p>

          <input
            aria-label="text value"
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}/>

          <p>{status}</p>
          <br></br>
          <br></br>
          <Button variant="primary" onClick={() => dispatch(changeText(textValue), setTextValue(""))}>
            change the text
          </Button>
          <br></br>
          <br></br>
          {/* <Button variant="primary">Primary</Button> */}
          <Button onClick={() => { dispatch(fetchTextAsync(textValue)); setTextValue(""); }}> Watch Me dissapear </Button>
          <br></br>
          <br></br>
          {/* <Button variant="primary">Primary</Button> */}
          <Button onClick={() => dispatch(resetText(""))}>
            reset the text
          </Button>
        </div>
      </div>
    </div>
);

const stuff2 = (
    <div>
    <br></br>
        <div className="container-fluid text-center">
            <p>This is a second exmaple of the same kind of box that we just created, except we are making it appear twice on the screen so that there are 2 different input boxes that are for 2 different things/inputs</p>
            <div>
                <h1>Hello AGAIN!!!</h1>
                <p>{text2}</p>

                <input aria-label="text value" value={textValue2} onChange={(e) => setTextValue2(e.target.value)}/>
                <p>{status}</p>
                <Button onClick={() => { dispatch (changeText2(textValue2)); setTextValue2(""); }}>Try me now and see what happens</Button>
                <br></br>
                <br></br>
                <Button  onClick={() => dispatch(resetText(""))}>
                    Reset this one now!
                </Button>
            </div>
        </div>
    </div>
);



  return (
    <div>
        {stuff}
        {stuff2}
    </div>
  ); //Returns the results of the "stuff" function and the new stuff2 function.

};

export default ReduxTextBox;
