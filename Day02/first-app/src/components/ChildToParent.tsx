import { useState } from "react"; 
import Child from "./Child";

export default function Parent() {
  const [messageFromChild, setMessageFromChild] = useState("");

  // This function receives data from the child
  const handleChildData = (data: string) => {
    setMessageFromChild(data);
  };

  return (
    <div>
      <h1>Parent Received: {messageFromChild}</h1>
      {/* Passing the function down as a prop */}
      <Child sendMethod={handleChildData} />
    </div>
  );
}