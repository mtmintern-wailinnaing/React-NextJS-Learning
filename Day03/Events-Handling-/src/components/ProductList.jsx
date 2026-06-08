import Navbar from "./Navbar";

export const ProductList = () => {
    const products = [
        { id: 1, name: "Iphone 15 Pro", price: 450, inStock: false },
        { id: 2, name: "Iphone 15 Pro Max", price: 500, inStock: true },
        { id: 3, name: "Iphone 16 ", price: 560, inStock: false },
        { id: 4, name: "Iphone 16 Pro", price: 700, inStock: true },
        { id: 5, name: "Iphone 16 Pro Max", price: 300, inStock: true },
    ]
    return (
        <>
            <Navbar />
            <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
                <h2>Products List</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {products.map((product) => {
                        if (!product.inStock) return null;

                        return (
                            <div
                                key={product.id}
                                style={{
                                    border: '1px solid #ddd',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    backgroundColor: product.price > 500 ? '#f0f7ff' : '#ffffff'
                                }}
                            >
                                <span>{product.name}</span>

                                <span style={{ color: product.price > 500 ? '#d4af37' : '#666', fontWeight: 'bold' }}>
                                    ${product.price} {product.price > 500 && "⭐"}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}