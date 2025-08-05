
import { Rating } from "@smastrom/react-rating";
import '@smastrom/react-rating/style.css'
import { useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
    const navigate = useNavigate();

    const handleBuyNow = () => {
        navigate("/checkout", { state: { product: item } });
    };
    const {
        image,
        rating,
        reviewCount,
        title,
        price,
        originalPrice,
        info,
        discount = 0,
    } = item || {}
    return (
        <div className="overflow-hidden group  ">
            <div className="w-[320px] xl:w-[300px] 2xl:w-[340px] relative ">

                {
                    discount > 0 && <p className="bg-rose-600 font-bold text-white text-center -rotate-45 z z-20 absolute top-8 -left-12 px-14">{`${discount} % off`}</p>
                }

                <div className="card bg-base-100 w-full shadow-sm rounded-2xl ">
                    <figure>
                        <img
                            className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-300"
                            src={image}
                            alt={title} />
                    </figure>
                    <div className="card-body">

                        <div className="flex gap-3">
                            <Rating
                                style={{ maxWidth: 80 }}
                                value={rating}
                                readOnly
                            />
                            <span>({reviewCount})</span>

                        </div>

                        <div className="flex justify-between">
                            <h2 className="card-title font-bold text-lg text-gray-600">
                                {title}
                            </h2>
                            <span>
                                {info}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <div className="flex gap-3 items-center">
                                <h1 className="font-bold text-2xl">$ {price}</h1> <span className="line-through">$ {originalPrice}</span>
                            </div>
                            <div className="">
                                <button
                                    onClick={handleBuyNow}
                                    className="px-2 py-1 rounded-md text-white text-lg font-bold bg-amber-500 hover:bg-amber-600"
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;