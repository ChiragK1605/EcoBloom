// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";  
import Footer from "../components/Footer";
import { ToastContainer } from "react-toastify";
import SessionWrapper from "@/components/SessionWrapper";
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   // subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   // subsets: ["latin"],
// });


export const metadata = {
title: 'EcoBloom — Home Products',
description: 'Buy your dream plants — EcoBloom',
}


export default function RootLayout({ children }) {
return (
<html lang="en">
<body className="bg-white text-black">
    <SessionWrapper>
<Header/>
<main className="min-h-[80vh]">{children}</main>
<Footer/>
<ToastContainer/>
</SessionWrapper>
</body>
</html>
)
}
