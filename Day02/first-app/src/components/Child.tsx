import { useState } from "react";

interface ChildProps {
  sendMethod: (data: string) => void;
}

export default function Child({ sendMethod }: ChildProps) {
    const [testData,setTestData]= useState("Hello");

    const handleInputChange=(event)=>{
        setTestData(event.target.value);
    }
  return (
    <div>
        <input value={testData} onChange={handleInputChange} />
      <button onClick={() => sendMethod(testData)}>
        Send Data to Parent
      </button>
    </div>
  );
}