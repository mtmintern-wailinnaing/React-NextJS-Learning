import { useState } from "react"

export const SimpleForm = () => {
    const [inputValue, setInputValue] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form is submitted but no reload...")
    }
    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
            <label htmlFor="name">Name:</label>
            <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
            <button type="submit">Submit</button>
        </form>
    )
}