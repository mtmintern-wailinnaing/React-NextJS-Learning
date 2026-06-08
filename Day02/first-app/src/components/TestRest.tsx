import { useState } from "react"
interface ButtonProps{
    label:number;
    onClickCount:()=>void;
    disabled: boolean;
}

const TestRest=()=>{
    const [count,setCount]=useState(0);
    return (
        <div>
            <Button disabled={true} label={count} onClickCount={()=>setCount(count+1)} />
        </div>
    )
}

const Button=({label,onClickCount,...other}:ButtonProps)=>{ 
    return (
        <button {...other} onClick={onClickCount}>{label}</button>
    )
}
export default TestRest;