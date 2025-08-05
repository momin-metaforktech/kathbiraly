import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";


const Recommended = () => {
    const [products, setProducts] = useState([])
    useEffect(() => {
        fetch('/recommended.json')
            .then((res) => res.json())
            .then((data) => setProducts(data))
    }, [])
    return (

        <div className="container mx-auto my-10 flex flex-col py-10 ">
            <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center mb-5">
                <h2 className="text-xl lg:text-3xl mb-5 font-semibold">Recommended for You</h2>
                <button className="bg-amber-500 px-5 py-2 rounded-md font-bold text-white">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-5 items-center justify-center place-items-center ">
                {
                    products.map(item => <ProductCard key={item.title} item={item} />)
                }
            </div>
        </div>
    );
};

export default Recommended;