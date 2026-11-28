
import { useState } from "react";
import CheckoutProgress from "./ChekComplitedPoint";
import { useNavigate } from "react-router-dom";

const initialCart = [
    {
        id: 1,
        name: "Bizpa - Business Consulting Figma UI Template",
        price: 49,
        quantity: 1,
        image: "https://s3.envato.com/files/431171011/Preview%20Screenshots/00_Preview_Image.__large_preview.jpg",
    },
    {
        id: 2,
        name: "Business Presentation Figma Template | BRIX Templates",
        price: 99,
        quantity: 1,
        image: "https://s3-alpha.figma.com/hub/file/2360146867417544648/347f707e-b2be-4bf6-bc09-62775c589e18-cover.png",
    },
];

export default function CartSection() {
    const navigate = useNavigate()
    const [cart, setCart] = useState(initialCart);

    const updateQuantity = (id, amount) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
    const total = subtotal

    return (
        <section className="min-h-screen bg-slate-950 px-4 py-12 md:px-10">
            <CheckoutProgress />

            <div className="mx-auto max-w-6xl">

                <h1 className="mb-8 text-3xl font-bold text-orange-600">
                    Your Cart
                </h1>

                <div className="grid gap-8 lg:grid-cols-3">

                    {/* Cart Items */}
                    <div className="space-y-5 lg:col-span-2">

                        {cart.length === 0 ? (
                            <div className="rounded-2xl bg-white p-10 text-center">
                                <h2 className="text-xl font-semibold">
                                    Your cart is empty!
                                </h2>
                                <p className="mt-2 text-gray-500">
                                    Add some Web-App to your cart.
                                </p>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-30 w-full rounded-xl object-cover sm:w-50"
                                    />

                                    <div className="flex-1">
                                        <h2 className="text-lg font-semibold text-gray-800">
                                            {item.name}
                                        </h2>

                                        <p className="mt-2 font-bold text-indigo-600">
                                            USD {item.price.toLocaleString("en-IN")}
                                        </p>

                                        <div className="mt-4 flex items-center gap-3">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="h-8 w-8 rounded-lg bg-gray-100 hover:bg-gray-200"
                                            >
                                                -
                                            </button>

                                            <span className="font-semibold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="h-8 w-8 rounded-lg bg-gray-100 hover:bg-gray-200"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                                        <p className="font-bold text-gray-900">
                                            USD {(item.price * item.quantity).toLocaleString("en-IN")}
                                        </p>

                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-sm text-red-500 hover:text-red-700"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                    {/* Order Summary */}
                    <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">

                        <h2 className="mb-6 text-xl font-bold">
                            Order Summary
                        </h2>

                        <div className="space-y-4 text-gray-600">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>USD {subtotal.toLocaleString("en-IN")}</span>
                            </div>
                            <div className="border-t pt-4 flex justify-between text-lg font-bold text-gray-900">
                                <span>Total</span>
                                <span>USD {total.toLocaleString("en-IN")}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate("/cart-item/oder-payment")}
                            disabled={cart.length === 0}
                            className="mt-7 w-full rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Proceed to Checkout
                        </button>

                        <p className="mt-4 text-center text-xs text-gray-400">
                            Taxes may apply before placing an order.
                            Coupons and discounts will apply on the next step.
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
}
