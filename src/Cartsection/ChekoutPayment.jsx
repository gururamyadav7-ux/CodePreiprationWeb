
import { useState } from "react";
import {
    ShoppingCart,
    CreditCard,
    PackageCheck,
    Check,
    ShieldCheck,
    ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const navigate = useNavigate()
    const [payment, setPayment] = useState("card");

    const steps = ["View Cart", "Checkout", "Confirmation"];

    const [form, setForm] = useState({
        email: "",
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zip: "",
    });
    const items = [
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

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping = 99;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + tax;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/cart-item/oder-conform")
        // if (!Object.values(form).every((value) => value.trim())) {
        //     alert("Please fill all required fields.");
        //     return;
        // }

        // alert("Checkout details submitted!");
    };

    return (
        <div className="min-h-screen bg-slate-950">

            {/* Header */}
            <header className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">
                        UIS<span className="text-indigo-600">Code</span>Help
                    </h1>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <ShieldCheck size={18} className="text-green-600" />
                        Secure Checkout
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8 bg-slate-950">

                {/* Progress Bar */}
                <div className="max-w-2xl mx-auto mb-12">
                    <div className="relative flex justify-between">
                        <div className="absolute top-5 left-0 w-full h-1 bg-gray-200" />
                        <div className="absolute top-5 left-0 w-1/2 h-1 bg-indigo-600" />

                        {steps.map((step, index) => (
                            <div key={step} className="relative z-10 flex flex-col items-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2
                    ${index <= 1
                                            ? "bg-indigo-600 border-indigo-600 text-white"
                                            : "bg-white border-gray-300 text-gray-400"
                                        }`}
                                >
                                    {index === 0 ? (
                                        <Check size={20} />
                                    ) : index === 1 ? (
                                        <CreditCard size={18} />
                                    ) : (
                                        <PackageCheck size={18} />
                                    )}
                                </div>

                                <span className={`text-sm mt-2 font-medium ${index <= 1 ? "text-indigo-600" : "text-gray-400"
                                    }`}>
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Checkout Form */}
                    <div className="lg:col-span-2 space-y-6">

                        <form onSubmit={handleSubmit}>

                            {/* Contact Information */}
                            <section className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="bg-indigo-50 p-3 rounded-xl">
                                        <ShoppingCart className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold">Contact Information</h2>
                                        <p className="text-sm text-gray-500">
                                            Enter your contact details
                                        </p>
                                    </div>
                                </div>

                                <label className="block text-sm font-medium mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-indigo-500"
                                />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            First Name
                                        </label>
                                        <input
                                            name="firstName"
                                            required
                                            value={form.firstName}
                                            onChange={handleChange}
                                            placeholder="First name"
                                            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Last Name
                                        </label>
                                        <input
                                            name="lastName"
                                            required
                                            value={form.lastName}
                                            onChange={handleChange}
                                            placeholder="Last name"
                                            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                                        />
                                    </div>
                                </div>

                                <label className="block text-sm font-medium mt-5 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </section>
                            {/* Payment Method */}
                            <section className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="bg-indigo-50 p-3 rounded-xl">
                                        <CreditCard className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold">Payment Method</h2>
                                        <p className="text-sm text-gray-500">
                                            Choose your preferred payment method
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        { id: "card", title: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay" },
                                        { id: "upi", title: "UPI Payment", desc: "Google Pay, PhonePe, Paytm" },
                                    ].map((method) => (
                                        <label
                                            key={method.id}
                                            className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition ${payment === method.id
                                                ? "border-indigo-600 bg-indigo-50"
                                                : "border-gray-200 hover:border-indigo-300"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="payment"
                                                value={method.id}
                                                checked={payment === method.id}
                                                onChange={() => setPayment(method.id)}
                                                className="accent-indigo-600"
                                            />

                                            <div className="flex-1">
                                                <p className="font-semibold text-gray-800">
                                                    {method.title}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {method.desc}
                                                </p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </section>

                            <button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold transition shadow-lg shadow-indigo-100"
                            >
                                Place Order · ₹{total.toLocaleString("en-IN")}
                            </button>
                        </form>

                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600"
                        >
                            <ArrowLeft size={18} />
                            Return to cart
                        </button>
                    </div>

                    {/* Order Summary */}
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-6">
                            <h2 className="text-xl font-bold mb-6">Purches Summary</h2>

                            <div className="space-y-5">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-xl bg-gray-100"
                                        />

                                        <div className="flex-1">
                                            <h3 className="font-semibold text-sm">
                                                {item.name}
                                            </h3>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {item.variant}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Qty: {item.quantity}
                                            </p>
                                            <p className="font-bold mt-2">
                                                ₹{item.price.toLocaleString("en-IN")}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t my-6" />

                            {/* Coupon */}
                            <div className="flex gap-2 mb-6">
                                <input
                                    placeholder="Discount code"
                                    className="min-w-0 flex-1 border rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                <button
                                    type="button"
                                    className="bg-gray-900 text-white px-4 rounded-xl text-sm font-medium"
                                >
                                    Apply
                                </button>
                            </div>

                            {/* Price Details */}
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                                </div>
                            </div>

                            <div className="border-t my-5" />

                            <div className="flex justify-between items-center">
                                <span className="font-bold text-lg">Total</span>
                                <span className="font-bold text-2xl text-indigo-600">
                                    ₹{total.toLocaleString("en-IN")}
                                </span>
                            </div>
                            <div className="mt-5 flex justify-center items-center gap-2 text-xs text-gray-400">
                                <ShieldCheck size={16} />
                                Secure & encrypted checkout
                            </div>
                        </div>
                    </aside>

                </div>
            </main>
        </div>
    );
};

export default Checkout;
