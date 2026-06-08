import { useFormStatus } from 'react-dom'
export const SubmitButton = () => {
    const { pending } = useFormStatus();
    return (
        <button className='  py-2 px-4 bg-amber-400 rounded hover:bg-amber-900 hover:text-amber-50 cursor-pointer ' type="submit" disabled={pending}>{pending ? "Submitting...." : "Submit"}</button>
    )
}