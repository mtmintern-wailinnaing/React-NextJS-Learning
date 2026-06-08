import { useState } from "react";

/* Flow parent to child 
Don't Flow Child To Parent */

/* export  function TestState(){ 

    const [greeting,setGreeting]=useState("Hello I am From TestState");
    const [isShow,setShow]=useState(false);

    const handleToggle=()=>{
        setShow(!isShow);
    }
    

    const handleGreetingChange=(event)=>{
        setGreeting(event.target.value);
    }

    const Button=({label,onClick})=>{

    return <button onClick={onClick}>{label}</button>
    }
    return (
        <div>
            <Button label="Toggle Me" onClick={handleToggle} />
            <input type="text" value={greeting} onChange={handleGreetingChange} />
            {isShow ? <h1>Hello {greeting}</h1> : null}
        </div>
    )
}
 */
export default function TestState(){
    const greeting={
        title:"React",
        description:"Hello, I am From React RK"
    };

            const Headline=({title})=>{
            return <h1 style={{color:'greenyellow'}}>{title}</h1>
        }
        const Description=({description})=>{
            return <p>{description}</p>
        }
        const Welcome=({text})=>{
        return (
            <div  style={{
      border: '1px solid black',
      height: '200px',
      width: '400px',
    }}>
                <Headline  title={text.title} />
                <Description description={text.description} />
            </div>
        )

    }
    return (
        <Welcome text={greeting} />
    )


}