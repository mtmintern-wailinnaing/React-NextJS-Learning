 
import { Suspense } from "react";
import SearchResults from "../components/SearchResult";


export default function SearchPage() {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h1 className="text-2xl font-bold">Searching Query Test</h1>
            <Suspense fallback={<p className="text-gray-500">Searching...</p>}>
                <SearchResults />
            </Suspense>
        </div>
    );
}