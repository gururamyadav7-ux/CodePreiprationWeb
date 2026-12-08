import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import Login from "./Login/LoginPage";
import Register from "./Register/RegisterPage";
import OTPVerify from "./OTPVerify/OTPVerify";
import ForgotPassword from "./ForgetPassword/ForgetPassword";
import Getstart from "./Getsatart/Getstart";
import DitelsLandingPage from "./DitelssLandingPage/DitelsLandingPage";
import PricingCard from "./PriceCard/PriceCard";
import CartSection from "./Cartsection/CartItem";
import Checkout from "./Cartsection/ChekoutPayment";
import Confirmation from "./Cartsection/Conformation";
import StoreFigmaCard from "./FigmaCard/StoreFigmaCard";
import SettingsPage from "./landingPagestayle/SettingInfo";
import VideoDemo from "./VideoDemo/VideoDemo";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/forgot-password",
        element: <ForgotPassword />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/OTPVerify",
        element: <OTPVerify />,
    },
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/get-started/:id",
        element: <Getstart />,
    },
    {
        path: "/cart-item",
        element: <CartSection />,
    },
    {
        path: "/cart-item/oder-payment",
        element: <Checkout />,
    },
    {
        path: "/cart-item/oder-conform",
        element: <Confirmation />,
    },
    {
        path: "/DitelsLandingPage",
        element: <DitelsLandingPage />,
    },
    {
        path: "/pricing",
        element: <PricingCard />,
    },
    {
        path: "/video-demo",
        element: <VideoDemo />,
    },
    {
        path: "/Settings",
        element: <SettingsPage />,
    },
    {
        path: "/web-app-CardStore",
        element: <StoreFigmaCard />,
    },

    {
        path: "*",
        element: <Navigate to="/" replace />,
    },


]);
