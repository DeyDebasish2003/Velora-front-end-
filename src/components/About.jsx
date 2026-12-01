import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./shared/ProductCard";
import Loader from "./shared/Loader";
import { fetchProducts } from "../store/actions";

const About = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.products);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
            <div className="max-w-7xl mx-auto">
                {/* About Section */}
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-8 sm:p-12 mb-14 text-center">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
                        About Uss
                    </h1>
                    <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                        Welcome to our Velora store! We are dedicated to providing the
                        best products and services to our customers. Our mission is to offer
                        a seamless shopping experience while ensuring the highest quality of
                        our offerings.
                    </p>
                </div>

                {/* Products Section */}
                <div className="py-4 space-y-8">
                    <div className="text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                            Our Products
                        </h2>
                        <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 rounded-full" />
                    </div>

                    {isLoading ? (
                        <Loader />
                    ) : errorMessage ? (
                        <p className="text-center text-red-500 font-medium py-8">
                            {errorMessage}
                        </p>
                    ) : products && products.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.slice(0, 6).map((product) => (
                                <ProductCard
                                    key={product.productId}
                                    {...product}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                            No products available yet.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default About;