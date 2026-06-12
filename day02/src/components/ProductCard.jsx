"use client"
import { useState } from "react";

export default function ProductCard({ product }) {
  const [count, setCount] = useState(0); // need to import 'use client'
  return (
    <div className="p-4 border border-gray-200 rounded-lg flex justify-between items-center bg-gray-50">
      <div className="w-3/8">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-sm text-gray-500">Category: {product.category}</p>
        <p className="text-blue-600 font-bold mt-1">${product.price}</p>
      </div>
      <div className=" flex w-2/8 items-center">
        <button  onClick={() => setCount(count == 0 ? 0 : count - 1)} className="px-2   border rounded border-amber-200 cursor-pointer hover:bg-amber-50">-</button>
        <input  type="number" className="mx-4 w-full border rounded   outline-none text-center focus:border-green-200 border-amber-200  " min={0} max={10} value={count} onChange={(e) => setCount(e.target.value >0 && e.target.value <=20 ? e.target.value : count)} />
        <button onClick={() => setCount(count < 10 ? count+1 : count)} className="px-2  text-center border rounded border-amber-200 cursor-pointer hover:bg-amber-50">+</button>
      </div>
      <div className="w-2/8">
        <p className="text-red-100text-xs text-green-600 font-medium animate-pulse">MMK :
        {
          count > 0 && count <= 10 ? product.price * count : '0'
        }
      </p>
      </div>
    </div>
  )
} 