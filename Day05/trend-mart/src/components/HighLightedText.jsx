 

export default function HighlightedText({ text, search }) { 
  if (!search.trim()) return <span>{text}</span>;
 
  const regex = new RegExp(`(${search})`, 'gi');
   
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, index) =>  
        regex.test(part) ? (
          <mark key={index} className="bg-yellow-200 text-slate-900 rounded-sm px-0.5 font-bold">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}