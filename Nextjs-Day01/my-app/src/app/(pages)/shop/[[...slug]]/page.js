"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function ShopCategoryPage() {
  const params = useParams();
  const slug = params.slug || [];



  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-gray-800">Testing Catch-all Routes</h1>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-2 text-sm text-gray-600">
        <p><strong>Full URl</strong> /shop/{slug?.join("/")}</p>
        <p><strong>Lenght of categories - </strong> {slug?.length} </p>
      </div>

      <div className="mt-6"> 
        {
          slug?.length === 0  && (
            <Link
              href="/shop/electronic"
              className="px-4 py-2 underline hover:bg-gray-200 transition"
            >
              Electronic
            </Link>
          ) 
        }

        {
          slug?.length === 1 && slug[0] === "electronic" && (
            <>
              <Link
                href="/shop/electronic/phones"
                className="px-4 py-2 underline hover:bg-gray-200 transition"
              >
                Phones
              </Link>
              <Link
                href="/shop/electronic/laptops"
                className="px-4 py-2 underline hover:bg-gray-200 transition"
              >
                Laptops
              </Link>
            </>
          )
        }

        {
          slug?.length === 2 && slug[1] === "laptops" && (
            <>

              <Link
                href="/shop/electronic/laptops/Asus"
                className="px-4 py-2 underline hover:bg-gray-200 transition"
              >
                Asus
              </Link>
              <Link
                href="/shop/electronic/laptops/Dell"
                className="px-4 py-2 underline hover:bg-gray-200 transition"
              >
                Dell
              </Link>
            </>
          )
        }

        {
          slug?.length === 2 && slug[1] === "phones" && (
            <>

              <Link
                href="/shop/electronic/phones/ios"
                className="px-4 py-2 underline hover:bg-gray-200 transition"
              >
                IOS
              </Link>
              <Link
                href="/shop/electronic/phones/android"
                className="px-4 py-2 underline hover:bg-gray-200 transition"
              >
                Android
              </Link>
            </>
          )
        } 
 
      </div>
    </div>
  );
}