'use client'

import { useState } from "react";
let co1 = 0;


export default function ActionButton(props) {
    let colors = ["bg-sky-500", "bg-green-500", "bg-yellow-500", "bg-red-500", "bg-purple-500"];
    const [color, setColor] = useState(colors[0]);
    
    function clickButton() {
        console.log("Button clicked");
        co1 = 1
    }
        return (
            <button onClick={clickButton} className={colors [color]}>{props.label}</button>
        );
    }