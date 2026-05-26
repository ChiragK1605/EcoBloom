"use client"
import React from 'react'
import { useSession } from "next-auth/react";
import Image from 'next/image';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { useRef, useState } from 'react';
export default  function ({ params }) {
    const { data: session } = useSession();
  const [cartArray, setcartArray] = useState(() => {
  // read existing cart from localStorage, or start empty
  if (typeof window !== "undefined") {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  }
  return [];
});
   
    const addToCart = async () => {
        if (!session?.user) {
      toast.error("Please log in first");
      return;
    }

  let newItem = { id: uuidv4(), name: plantName, price: plantPrice };

  // Local update
  setcartArray([...cartArray, newItem]);
  localStorage.setItem("cart", JSON.stringify([...cartArray, newItem]));
  toast("Added to cart !");

  // Send to backend
  await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: session.user.email, // dynamic if you have auth
      item: newItem,
    }),
  });
};
      const [buyArray, setbuyArray] = useState(() => {
  // read existing cart from localStorage, or start empty
  if (typeof window !== "undefined") {
    const savedBuy = localStorage.getItem("buy");
    return savedBuy ? JSON.parse(savedBuy) : [];
  }
  return [];
});
   
    const buyItems = async () =>{
        if (!session?.user) {
      toast.error("Please log in first");
      return;
    }

  let newItem = { id: uuidv4(), name: plantName, price: plantPrice };

  // Local update
//   setcartArray([...cartArray, newItem]);
//   localStorage.setItem("cart", JSON.stringify([...cartArray, newItem]));
  toast("Order Successfully !");

  // Send to backend
  await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: session.user.email, // dynamic if you have auth
      item: newItem,
    }),
  });
};
    const unwrappedParams = React.use(params);
  const plantName = unwrappedParams.plantname.replace(/%20/g, " ");
  const plantPrice = unwrappedParams.pay.replace(/%20/g, " ");
    return (<>

        <div className="container">
            <div className="w-full flex ">
                <div className="w-1/3">
                    <Image height={500} width={500} src={`/natural/${plantName}.jpg`} alt="plantname" /></div>
                <div className="w-2/3 p-10 flex flex-col justify-start items-start gap-5">
                    <h2 className='text-5xl font-bold'>{plantName}</h2>
                    <span className='bg-red-500 rounded-2xl text-white p-2'>Limited time deal</span>
                    <h2 className='text-3xl'>Price : ₹{plantPrice}</h2>

                    <h2 className='text-xl '>Inclusive of all taxes</h2>
                    <div className="stickers flex gap-5 justify-center items-center">
                        <div className='flex flex-col justify-center items-center'>
                            <Image width={45} height={45} src="/sticker/free.png" alt="" />
                            Free Delivery
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <Image width={45} height={45} src="/sticker/rep.png" alt="" />
                            10 days Replacement
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <Image width={45} height={45} src="/sticker/ass.png" alt="" />
                            Assured delivery
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <Image width={45} height={45} src="/sticker/sec.png" alt="" />
                            Secure Transaction
                        </div>
                    </div>
                    <div className='flex gap-10'>

                        <button onClick={addToCart} className='hover:bg-green-600 bg-green-300 px-10 py-5 rounded-2xl text-2xl font-bold mt-10'>Add to Cart</button>
                        <button onClick={buyItems} className='hover:bg-green-600 bg-green-300 px-10 py-5 rounded-2xl text-2xl font-bold mt-10'>Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}