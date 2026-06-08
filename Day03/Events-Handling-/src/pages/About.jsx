import Navbar from "../components/Navbar";
import { SimpleForm } from "../components/SimpleForm";

export default function About() {
    return (
        <>
            <Navbar />
            <h1 className="text-3xl font-bold p-6 text-blue-600">ℹ️ This is Simple Form Testing Page</h1>
            <SimpleForm />
        </>
    );
}