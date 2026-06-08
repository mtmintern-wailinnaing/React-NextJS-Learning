import { useState } from "react";
import LifeCycleDemo from "./LifeCycleDemo";

export const LifeCycleTest = () => {
    const [showDemo, setShowDemo] = useState(false);

    return (
        <div style={{ textAlign: 'center', fontFamily: 'Arial', padding: '40px' }}>
            <h2>React Component Lifecycle Test</h2>

            <button className="bg-amber-300"
                onClick={() => setShowDemo(!showDemo)}
                style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginBottom: '20px' }}
            >
                {showDemo ? "Unmount Component" : "Mount Component"}
            </button>

            {showDemo && <LifeCycleDemo title=" Lifecycle Tester " />}
        </div>
    );
}