
import {
    Check,
    CreditCard,
    ShoppingBag,
    ArrowRight,
    Download,
    ShieldCheck,
    Mail,
} from "lucide-react";

const Confirmation = () => {
    const order = {
        id: "ORD-2026-58421",
        date: "28 November 2026",
        payment: "UPI Payment",
        status: "Confirmed",
        delivery: "03 December - 05 December, 2026",
        address: {
            name: "John Doe",
            phone: "+91 98765 43210",
            street: "123, Civil Lines",
            city: "Meerut",
            state: "Uttar Pradesh",
            zip: "250001",
        },
    };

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

    const subtotal = 5998;
    const shipping = 99;
    const tax = 300;
    const total = subtotal + shipping + tax;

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
                        Secure Purchase
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-10">

                {/* Success Message */}
                <div className="text-center mb-10">

                    <div className="relative inline-flex items-center justify-center mb-6">
                        <div className="absolute w-24 h-24 bg-green-100 rounded-full animate-ping opacity-30" />

                        <div className="relative w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                            <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center">
                                <Check size={32} className="text-white" strokeWidth={3} />
                            </div>
                        </div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold text-green-500">
                        Purchase Confirmed!
                    </h2>

                    <p className="text-gray-200 mt-3 max-w-md mx-auto">
                        Thank you for your purchase! Your order has been successfully
                        placed and is being processed.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 bg-green-50 text-green-700 px-5 py-2 rounded-full text-sm font-semibold">
                        <Check size={16} />
                        Payment Successful
                    </div>
                </div>

                {/* Order ID Card */}
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                        <div>
                            <p className="text-sm text-gray-500 mb-2">
                                Purchase Number
                            </p>
                            <h3 className="font-bold text-gray-900">
                                {order.id}
                            </h3>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500 mb-2">
                                Purchase Date
                            </p>
                            <h3 className="font-semibold text-gray-900">
                                {order.date}
                            </h3>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500 mb-2">
                                Purchase Status
                            </p>
                            <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                <span className="w-2 h-2 bg-green-500 rounded-full" />
                                {order.status}
                            </span>
                        </div>

                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Products */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">

                        <h3 className="text-lg font-bold mb-6">
                            Purchase Items
                        </h3>

                        <div className="space-y-6">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-20 h-20 object-cover rounded-xl bg-gray-100"
                                    />

                                    <div className="flex-1">
                                        <h4 className="font-semibold text-gray-800">
                                            {item.name}
                                        </h4>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {item.variant}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>

                                    <p className="font-bold text-gray-900">
                                        ₹{item.price.toLocaleString("en-IN")}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t my-6" />
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString("en-IN")}</span>
                            </div>
                        </div>

                        <div className="border-t my-5" />

                        <div className="flex justify-between items-center">
                            <span className="font-bold text-lg">Total Paid</span>
                            <span className="text-2xl font-bold text-indigo-600">
                                ₹{total.toLocaleString("en-IN")}
                            </span>
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-5">
                                <div className="bg-indigo-50 p-3 rounded-xl">
                                    <CreditCard className="text-indigo-600" />
                                </div>

                                <h3 className="font-bold">Payment Details</h3>
                            </div>

                            <p className="text-sm text-gray-500">
                                Payment Method
                            </p>

                            <p className="font-semibold mt-1">
                                {order.payment}
                            </p>

                            <div className="mt-4">
                                <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                                    Paid Successfully
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

                    <button
                        onClick={() => window.print()}
                        className="flex items-center justify-center gap-2 border border-gray-300 px-7 py-3 rounded-xl font-semibold text-gray-200 hover:text-gray-900 hover:bg-gray-100 transition"
                    >
                        <Download size={18} />
                        Download Invoice
                    </button>

                    <button
                        onClick={() => window.location.href = "/"}
                        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-xl font-semibold transition"
                    >
                        <ShoppingBag size={18} />
                        Continue Purches
                        <ArrowRight size={18} />
                    </button>

                </div>

                {/* Support */}
                <div className="text-center mt-10">
                    <p className="text-sm text-gray-500">
                        Need help with your order?
                    </p>

                    <a
                        href="mailto:support@example.com"
                        className="inline-flex items-center gap-2 text-indigo-600 font-semibold text-sm mt-2 hover:underline"
                    >
                        <Mail size={16} />
                        Contact Customer Support
                    </a>
                </div>

            </main>

            {/* Footer */}
            <footer className="border-t bg-white py-6 mt-10">
                <p className="text-center text-sm text-gray-400">
                    © 2026 UIScodehelp. All rights reserved.
                </p>
            </footer>

        </div>
    );
};

export default Confirmation;
