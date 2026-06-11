"use client"
import { useSearchParams } from "next/navigation";

export default function SearchResults() {
    const searchParams = useSearchParams();
    const query = searchParams.get("query");

    return (
        <p className="mt-2 text-gray-600">
            Search Result : <span className="font-bold text-blue-600">{query || "Nothing"}</span>
        </p>
    );
}