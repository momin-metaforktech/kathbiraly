// src/pages/ThankYouPage.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import ProductCard from "../components/ProductCard/ProductCard";
import { useEffect, useState, useMemo } from "react";

const formatPrice = (n) => `৳ ${n?.toFixed(2) || "0.00"}`;

const ThankYouPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { product, total } = location.state || {};

    const [allProducts, setAllProducts] = useState([]);
    const [discountedRandomFive, setDiscountedRandomFive] = useState([]);

    // redirect if no product context
    useEffect(() => {
        if (!product) {
            navigate("/");
        }
    }, [product, navigate]);

   
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/products.json");
                if (!res.ok) throw new Error("Failed to fetch products");
                const data = await res.json();
                setAllProducts(Array.isArray(data) ? data : data.products || []);
            } catch (err) {
                console.error("Error fetching products:", err);
            }
        };
        fetchProducts();
    }, []);

   
    useEffect(() => {
        if (!allProducts.length) return;
        const discounted = allProducts.filter(
            (p) =>  p.discount > 0
        );
        
        const randomFive = discounted
            .sort(() => 0.4 - Math.random())
            .slice(0, 4);
        setDiscountedRandomFive(randomFive);
    }, [allProducts]);

    if (!product) return null;

    return (
        <div className="bg-base-200 pt-2 pb-10">
            <div className="min-h-screen flex flex-col items-center justify-center container mx-auto ">
            <div className=" rounded-lg  w-full  text-center">
                <FiCheckCircle className="mx-auto mb-6 text-green-500" size={72} />
                <h1 className="text-4xl font-bold mb-3">Thank You for Your Order!</h1>
                <p className="mb-8 text-gray-700 max-w-3xl mx-auto text-lg">
                    Your order for <strong>{product.title}</strong> has been placed
                    successfully. Total amount: <strong>{formatPrice(total)}</strong>.
                </p>

                <h2 className="text-2xl font-semibold mb-6">
                    Discounted picks you might also like
                </h2>

                {discountedRandomFive.length === 0 ? (
                    <p className="text-gray-500 mb-8">No discounted products available right now.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-5 items-center justify-center place-items-center">
                        {discountedRandomFive.map((item) => (
                            <ProductCard key={item._id} item={item} />
                        ))}
                    </div>
                )}

                <button
                    onClick={() => navigate("/")}
                    className="mt-12 bg-[#ff6f00] hover:bg-orange-600 text-white font-bold py-3 px-10 rounded-lg transition duration-300"
                >
                    Continue Shopping
                </button>
            </div>
        </div>
        </div>
    );
};

export default ThankYouPage;
