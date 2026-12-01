import { MdArrowBack, MdShoppingCart } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ItemContent from "./ItemContent";
import CartEmpty from "./CartEmpty";
import { formatPrice } from "../../utils/formatPrice";

const Cart = () => {
    const dispatch = useDispatch();
    const { cart } = useSelector((state) => state.carts);
    const newCart = { ...cart };

    newCart.totalPrice = cart?.reduce(
        (acc, cur) => acc + Number(cur?.specialPrice) * Number(cur?.quantity),
        0
    );

    if (!cart || cart.length === 0) return <CartEmpty />;

    return (
        <div className="lg:px-14 sm:px-8 px-4 py-10 min-h-screen bg-slate-950 text-slate-100 transition-colors duration-200">
            <div className="flex flex-col items-center mb-12">
                <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                    <MdShoppingCart size={36} className="text-amber-500" />
                    Your Cart
                </h1>
                <p className="text-lg text-slate-400 mt-2">
                    All your selected items
                </p>
            </div>

            <div className="grid md:grid-cols-5 grid-cols-4 gap-4 pb-3 font-semibold items-center border-b border-slate-800">
                <div className="md:col-span-2 justify-self-start text-base text-slate-300 lg:ps-4">
                    Product
                </div>

                <div className="justify-self-center text-base text-slate-300">
                    Price
                </div>

                <div className="justify-self-center text-base text-slate-300">
                    Quantity
                </div>

                <div className="justify-self-center text-base text-slate-300">
                    Total
                </div>
            </div>

            <div className="divide-y divide-slate-800/70">
                {cart &&
                    cart.length > 0 &&
                    cart.map((item, i) => <ItemContent key={i} {...item} />)}
            </div>

            <div className="border-t border-slate-800 py-6 mt-2 flex sm:flex-row sm:px-0 px-2 flex-col sm:justify-between gap-4">
                <div></div>
                <div className="flex text-sm gap-2 flex-col bg-slate-900/80 border border-slate-800 rounded-xl p-5 sm:w-[340px] w-full">
                    <div className="flex justify-between w-full md:text-lg text-base font-semibold text-white">
                        <span>Subtotal</span>
                        <span className="text-amber-400">
                            {formatPrice(newCart?.totalPrice)}
                        </span>
                    </div>

                    <p className="text-slate-400 text-xs">
                        Taxes and shipping calculated at checkout
                    </p>

                    <Link className="w-full flex justify-end mt-2" to="/checkout">
                        <button
                            onClick={() => {}}
                            className="font-semibold w-full py-2.5 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center gap-2 transition duration-200 cursor-pointer"
                        >
                            <MdShoppingCart size={20} />
                            Checkout
                        </button>
                    </Link>

                    <Link
                        className="flex gap-2 items-center justify-center mt-2 text-slate-400 hover:text-amber-400 transition-colors text-sm"
                        to="/products"
                    >
                        <MdArrowBack />
                        <span>Continue Shopping</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;