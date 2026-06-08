import { useFormStatus } from 'react-dom'
export const SubmitButton = () => {
    const { pending } = useFormStatus();
    return (
        <button style={{ padding: '5px 10px', margin: '10px', display: 'block', cursor: 'pointer' }} type="submit" disabled={pending}>{pending ? "Submitting...." : "Submit"}</button>
    )
}