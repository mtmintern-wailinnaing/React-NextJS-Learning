import ProductCard from "@/components/ProductCard";

 

export default function ProductsPage(){

    const fakeProducts=[
    { id: 1, name: "Asus ROG Laptop", price: 1200, category: "Laptops" },
    { id: 2, name: "iPhone 15 Pro", price: 999, category: "Phones" },
    { id: 3, name: "Dell XPS 13", price: 1400, category: "Laptops" },
  ];

  return (
    <>
    <h4 className="text-red-300">ProductCard component (client component) is under components folder</h4>
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md mt-6">
        <h5 className="text-3xl font-bold text-gray-800 mb-6">Testing Server Comp; and Client Comp;</h5>
        <div className="space-y-4">
            {fakeProducts.map((product,idx)=>(
                <ProductCard key={idx}  product={product} />
            ))}
        </div>
    </div>
    <p className="text-sm text-red-300">
       increasable limit - 10 
       decreasable limit - 0
       input canot write over 10
       input canot write under 0
    </p>
    </>
  )
}