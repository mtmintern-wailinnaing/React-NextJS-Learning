import * as z from 'zod'
import { SubmitButton } from './SubmitButton'
import { useState } from 'react'
const Person = z.object({
    username: z.string().trim().min(1, "Name is required").max(4, "Name must be in 4"),
    email: z.string().trim().email("Email must be correct Form"),
    phone: z.string().min(6, "Phno must have at least 6 number"),
    gender: z.literal(['male', 'female'])
})
const ZodForm = () => {
    const [errors, setErrors] = useState({});
    const [oldData, setOldData] = useState({ username: '', email: '', phone: '', gender: '' })
    const handleFormAction = async (formData) => {
        const rawData = {
            username: formData.get("username") || '',
            email: formData.get("email") || '',
            phone: formData.get("phone") || '',
            gender: formData.get("gender") || ''
        }

        setOldData(rawData)
        console.log("Raw Data: ", rawData);

        const validationResult = Person.safeParse(rawData);

        if (!validationResult.success) {
            const formattedErrors = {};
            validationResult.error.issues.map((issue) => {
                formattedErrors[issue.path[0]] = issue.message;
            })
            setErrors(formattedErrors);
            const errorMessages = validationResult.error.issues.map(issue => issue.message);

        } else {
            setErrors({});
            setOldData({ username: '', email: '', phone: '', gender: '' });
            console.log("Validation Success -", validationResult.data);
            alert("Success Validation");
        }
    }
    return (
        <div style={{ maxWidth: '600px', margin: 'auto' }}>
            <h2>Registeration Form</h2>
            <form action={handleFormAction} style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
                <label htmlFor="name">Name:</label>
                <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} name="username" defaultValue={oldData.username} />
                {errors.username && (
                    <span style={{ color: 'red', fontSize: '13px', marginTop: '5px', display: 'block' }}>⚠️ {errors.username}</span>
                )}
                <label htmlFor="email">Email:</label>
                <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} name="email" defaultValue={oldData.email} />
                {errors.email && (
                    <span style={{ color: 'red', fontSize: '13px', marginTop: '5px', display: 'block' }}>⚠️ {errors.email}</span>
                )}
                <label htmlFor="phone">Phone:</label>
                <input type="text" style={{ display: 'block', maxWidth: '200px', padding: '10px', margin: '10px' }} name="phone" defaultValue={oldData.phone} />
                {errors.phone && (
                    <span style={{ color: 'red', fontSize: '13px', marginTop: '5px', display: 'block' }}>⚠️ {errors.phone}</span>
                )}
                <label htmlFor="gender" style={{ display: 'block' }} >Gender:</label>
                <label htmlFor="male">Male</label>
                <input type="radio" name="gender" value="male" id="male" defaultChecked={oldData.gender === "male"} />
                <label htmlFor="female">Female</label>
                <input type="radio" name="gender" value="female" id="female" defaultChecked={oldData.gender === "female"} />
                {errors.gender && (
                    <span style={{ color: 'red', fontSize: '13px', marginTop: '5px', display: 'block' }}>⚠️ {errors.gender}</span>
                )}
                <SubmitButton />
            </form>
        </div>
    )
}
export default ZodForm;