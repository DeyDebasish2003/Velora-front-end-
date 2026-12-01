import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import ProductViewModal from "./ProductViewModal";
import truncateText from "../../utils/truncateText";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/actions";
import toast from "react-hot-toast";

const ProductCard = ({
    productId,
    productName,
    image,
    description,
    quantity,
    price,
    discount,
    specialPrice,
    about = false,
}) => {
    const [openProductViewModal, setOpenProductViewModal] = useState(false);
    const btnLoader = false;
    const [selectedViewProduct, setSelectedViewProduct] = useState("");
    const isAvailable = quantity && Number(quantity) > 0;
    const dispatch = useDispatch();

    const handleProductView = (product) => {
        if (!about) {
            setSelectedViewProduct(product);
            setOpenProductViewModal(true);
        }
    };

    const addToCartHandler = (cartItems) => {
        dispatch(addToCart(cartItems, 1, toast));
    };

    return (
        <div className="bg-brand-surface border border-slate-800 hover:border-slate-700 text-slate-50 rounded-xl shadow-lg overflow-hidden transition-all duration-300 flex flex-col justify-between">
            <div
                onClick={() => {
                    handleProductView({
                        id: productId,
                        productName,
                        image,
                        description,
                        quantity,
                        price,
                        discount,
                        specialPrice,
                    })
                }}
                className="w-full overflow-hidden aspect-3/2 bg-slate-900/60"
            >
                <img
                    className="w-full h-full object-cover cursor-pointer transition-transform duration-300 transform hover:scale-105"
                    src={image}
                    alt={productName}
                />
            </div>

            <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                    <h2
                        onClick={() => {
                            handleProductView({
                                id: productId,
                                productName,
                                image,
                                description,
                                quantity,
                                price,
                                discount,
                                specialPrice,
                            })
                        }}
                        className="text-lg font-semibold mb-2 cursor-pointer text-slate-50 hover:text-amber-400 transition-colors"
                    >
                        {truncateText(productName, 50)}
                    </h2>

                    <div className="min-h-16 max-h-20 mb-3">
                        <p className="text-slate-400 text-sm leading-relaxed">
                            {truncateText(description, 80)}
                        </p>
                    </div>
                </div>

                {!about && (
                    <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                        {specialPrice ? (
                            <div className="flex flex-col">
                                <span className="text-slate-500 text-xs line-through">
                                    ${Number(price).toFixed(2)}
                                </span>
                                <span className="text-xl font-bold text-slate-50">
                                    ${Number(specialPrice).toFixed(2)}
                                </span>
                            </div>
                        ) : (
                            <span className="text-xl font-bold text-slate-50">
                                ${Number(price).toFixed(2)}
                            </span>
                        )}

                        <button
                            disabled={!isAvailable || btnLoader}
                            onClick={() => addToCartHandler({
                                image,
                                productName,
                                description,
                                specialPrice,
                                price,
                                productId,
                                quantity,
                            })}
                            className={`${
                                isAvailable
                                    ? "bg-brand-accent hover:bg-brand-accent-hover text-slate-950 cursor-pointer"
                                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                            } font-semibold text-sm py-2 px-3 rounded-lg items-center transition-colors duration-200 w-36 flex justify-center shadow-sm`}
                        >
                            <FaShoppingCart className="mr-2" />
                            {isAvailable ? "Add to Cart" : "Stock Out"}
                        </button>
                    </div>
                )}
            </div>

            <ProductViewModal
                open={openProductViewModal}
                setOpen={setOpenProductViewModal}
                product={selectedViewProduct}
                isAvailable={isAvailable}
            />
        </div>
    )
}

export default ProductCard;