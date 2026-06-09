import {  useEffect, useState } from "react"; 
import { useTheme } from "../hooks/UseTheme";

export default function UseEffectTest(){ 
const {isDarkMode,toggleTheme} = useTheme();
    const [count,seCount]= useState(0);
    const [name,setName] = useState(()=>{
        const savedName= localStorage.getItem("mySavedName");
        return savedName ? savedName:'';
    }); // overwriting initial value from localstorage

    useEffect(()=>{
        localStorage.setItem("mySavedName",name);
        console.log(`Name is saved to localstroage - ${name}`)
    },[name]);

    return (
        <> 
 <div className={`p-20 text-center min-h-screen transition-all duration-300 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-gray-100 text-black'}`}>
      <h1 className="text-3xl font-bold mb-4">
        {isDarkMode ? "🌙 Dark Mode Active" : "☀️ Light Mode Active"}
      </h1>
      
      <button 
        onClick={toggleTheme}
        className="p-3 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700"
      >
        Theme ပြောင်းရန် ခလုတ်
      </button>
    </div>
        <div className="p-10 text-center space-y-4">
            <h2>Testing UseEffect with Local Stroage....</h2>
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
        </>
    )
}