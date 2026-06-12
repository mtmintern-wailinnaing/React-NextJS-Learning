export default function LoadingSkeleton(){
    return (
       <div className="flex items-center justify-center">
        <div className="w-8 h-8 mx-8 rounded inline-block animate-spin bg-red-400 border-red-500"></div>
         <div className="text-red-500">Loading....</div>
        </div>
    )
}