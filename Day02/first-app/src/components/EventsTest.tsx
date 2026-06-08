import { useState } from "react";

export default function EventsTest(){
    const [message,setMessage]= useState("Click The Button");
    const handleMessage=()=>{
        setMessage("Clicked.....")
    }
    return (
        <div>
            <p>{message}</p>
            <button onClick={handleMessage}>Click Me</button>
        </div>
    )
}