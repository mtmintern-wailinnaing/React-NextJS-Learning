 

export default function SkeletonCard() {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm animate-pulse flex flex-col justify-between h-80">
      {/* Skeleton Image Area */}
      <div className="h-40 bg-slate-200 rounded-xl mb-4"></div>
      
      {/* Skeleton Text Content Area */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          <div className="h-4 bg-slate-200 rounded w-2/3"></div>
        </div>
        
        {/* Skeleton Footer Area */}
        <div className="flex justify-between items-center pt-4 border-t border-dashed border-gray-100">
          <div className="h-5 bg-slate-200 rounded w-1/4"></div>
          <div className="h-5 bg-slate-200 rounded w-1/3"></div>
        </div>
      </div>
    </div>
  );
}