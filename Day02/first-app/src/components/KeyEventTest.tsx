import { useState } from "react";

 
export default function KeyPressHandler() {
  const [message, setMessage] = useState("Press a key!");
  const handleKeyDown = (e:any) => {
    setMessage(`Key pressed: ${e.key}`);
  };
  return (
    <div tabIndex={0} onKeyDown={handleKeyDown}>
      <p>{message}</p>
      <p>Focus on this area and press any key.</p>
    </div>
  );
} 