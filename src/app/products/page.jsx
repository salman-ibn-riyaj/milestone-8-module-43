import ProductCard from "@/components/ProductCard/ProductCard";

const getProducts = async()=>{
    const res = await fetch('http://localhost:5000/products',{next:{revalidate:60}});
    return res.json();

}

const ProductsPage = async() => {
    const products = await getProducts();
    return (
        <div>
            <h2>Products:{products.length}</h2>

            <div className="grid grid-cols-3 gap-4 container mx-auto">
                {
                    products.map(product=> <ProductCard key={product.id} product={product}></ProductCard>)
                }
            </div>
        </div>
    );
};

export default ProductsPage;