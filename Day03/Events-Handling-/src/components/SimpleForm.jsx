import { useState } from "react"

import { SubmitButton } from "./SubmitButton";
export const SimpleForm = () => {
    const [inputValue, setInputValue] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        setTimeout(() => {
            console.log("Form is submitted......")
        }, 5000);
    }
    const handleFormAction = async (formData) => {
        console.log("Form data are submitting...");
        await new Promise((resolve) => setTimeout(resolve, 3000));

        const name = formData.get("name");
        console.log("The name is -", name);
    }
    return (
        <form action={handleFormAction} style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
            <label htmlFor="name">Name:</label>
            <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} name="name" />
            <label htmlFor="email">Email:</label>
            <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} name="email" />
            <label htmlFor="phone">Phone:</label>
            <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} name="phone" />
            <SubmitButton />
        </form>
    )
}

