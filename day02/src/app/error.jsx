"use client" 
export default function Error({error,reset}){

    console.log(error.message)
    return (
        <div className="max-w-4xl mx-auto">
            <p className="text-red-700">{error.message || "Something Went Wrong ......"} </p>
        </div>
    );
}