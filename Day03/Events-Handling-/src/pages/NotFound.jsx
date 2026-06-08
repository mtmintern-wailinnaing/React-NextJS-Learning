import Navbar from "../components/Navbar";

export default function NotFound() {
    return (
        <>
            <Navbar />
            <h1 className="text-3xl font-bold p-6 text-red-600">❌ 404 - Page Not Found</h1>
        </>
    );
}