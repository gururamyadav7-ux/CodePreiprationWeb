
import { Check, ShoppingCart, CreditCard, PackageCheck } from "lucide-react";

const steps = [
    { id: 1, label: "View Cart", icon: ShoppingCart },
    { id: 2, label: "Checkout", icon: CreditCard },
    { id: 3, label: "Confirmation", icon: PackageCheck },
];

const CheckoutProgress = ({ currentStep = 1 }) => {
    return (
        <div className="w-full max-w-3xl bg-black mx-auto px-4 py-8">
            <div className="relative flex items-center justify-between">

                {/* Progress Background */}
                <div className="absolute top-5 left-0 w-full h-1 bg-gray-200 rounded-full" />

                {/* Active Progress */}
                <div
                    className="absolute top-5 left-0 h-1 bg-indigo-600 rounded-full transition-all duration-500"
                    style={{
                        width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                    }}
                />

                {steps.map((step) => {
                    const completed = currentStep > step.id;
                    const active = currentStep === step.id;
                    const Icon = step.icon;

                    return (
                        <div
                            key={step.id}
                            className="relative z-10 flex flex-col items-center flex-1"
                        >
                            {/* Step Circle */}
                            <div
                                className={`w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all duration-300
                  ${completed
                                        ? "bg-indigo-600 border-indigo-600 text-white"
                                        : active
                                            ? "bg-white border-indigo-600 text-indigo-600 ring-4 ring-indigo-100"
                                            : "bg-white border-gray-300 text-gray-400"
                                    }`}
                            >
                                {completed ? (
                                    <Check size={20} strokeWidth={3} />
                                ) : (
                                    <Icon size={18} />
                                )}
                            </div>

                            {/* Step Label */}
                            <span
                                className={`mt-3 text-xs sm:text-sm font-semibold text-center
                  ${active || completed
                                        ? "text-indigo-600"
                                        : "text-gray-400"
                                    }`}
                            >
                                {step.label}
                            </span>

                            {/* Step Status */}
                            <span className="hidden sm:block text-xs mt-1 text-gray-400">
                                {completed
                                    ? "Completed"
                                    : active
                                        ? "In Progress"
                                        : "Pending"}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CheckoutProgress;
