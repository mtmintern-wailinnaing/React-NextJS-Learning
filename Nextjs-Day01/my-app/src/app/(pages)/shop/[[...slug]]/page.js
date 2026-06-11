"use client";

import { useParams } from "next/navigation";

export default function ShopCategoryPage() {
  const params = useParams();
  const { slug } = params; 

 

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-gray-800">🛍️ ဆိုင်ခန်း ကဏ္ဍစုံ ရှာဖွေခြင်း</h1>
      
      <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-2 text-sm text-gray-600">
        <p><strong>Full URl</strong> /shop/{slug?.join("/")}</p>
        <p><strong>Lenght of categories - </strong> {slug?.length} </p>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold text-lg mb-2 text-blue-600">လက်ရှိကြည့်ရှုနေသော ကဏ္ဍများ-</h3>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          {slug?.map((folder, index) => (
            <li key={index} className="capitalize">
              အဆင့် ({index + 1}): <span className="font-medium text-black">{folder}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}