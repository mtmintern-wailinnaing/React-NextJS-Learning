import { useEffect, useState } from "react";

export default function UseEffectTest(){
    const [count,seCount]= useState(0);
    const [name,setName] = useState('');

    useEffect(()=>{
        console.log(`After useEffect is workd , count= ${count}`)
    },[count]);

    return (
        <div className="p-10 text-center space-y-4">
            <h2>Just Testing UseEffect....</h2>
            <div>
                <p className="text-xl">Count : {count}</p>
                <button onClick={()=>seCount(count+1)} className="bg-blue-300 text-white p-2 rounded mt-2">Sum + 1</button>
            </div>
            <div className="pt-4">
                <label htmlFor="name" className="block">Name:(if you type name , there can be no action on my useEffect)</label>
                <input className="border p-2 rounded mt-2" type="text" value={name} onChange={(e)=>setName(e.target.value)} />
                <p className="text-green-200">Your Name is - {name}</p>
            </div>
        </div>
    )
}