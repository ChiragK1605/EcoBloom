"use client"
import React from 'react'
import { useEffect, useState } from 'react';
import { useSession } from "next-auth/react";
const page = () => {
    const { data: session } = useSession();
    const [cart, setCart] = useState([]);

  // useEffect(() => {
  //   if (session?.user?.email) {
  //     fetch(`/api/cart?username=${session.user.email}`)
  //       .then(res => res.json())
  //       .then(data => {
  //         if (data.success) setCart(data.cartItems);
  //       });
  //   }
  // }, [session]);

    useEffect(() => {
        // Load cart from localStorage on mount
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);
    const subtotal = cart.reduce((acc, item) => acc + Number(item.price), 0);

    const shipping = 0; // Free shipping
    const grandTotal = subtotal + shipping;

  
      const removeFromCart= (id)=> {
  // Get cart from localStorage
  const savedCart = localStorage.getItem("cart");
  if (!savedCart) return;

  const cart = JSON.parse(savedCart);

  // Remove the item by filtering
  const updatedCart = cart.filter(function(item) {
    return item.id !== id;
  });

  // Save back to localStorage
  localStorage.setItem("cart", JSON.stringify(updatedCart));

  // Optional: update your UI state if needed
  // setCart(updatedCart); // if using React
    setCart(updatedCart);
  };

  // const removeFromCart = async (id) => {
  //   const res1 = await fetch("/api/cart", {
  //           method: "DELETE",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({
  //               email: session.user.email,
  //               item: id,
  //           }),
  //       });

  //   const data = await res1.json();
  //   if (data.success) {
  //     setCart(data.cart); // update UI with latest cart
  //   } else {
  //     alert(data.message);
  //   }
  // };

    return (
        <>
            <div>
                <div className="container">
                    <h2 className='text-6xl text-center font-bold'>SHOPPING CART</h2>
                    <div className="w-full flex gap-5 ">
                        <div className="w-2/3 flex flex-col p-10 ">
                            <div className="flex flex-col gap-5">
                                
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex bg-green-300 rounded-2xl p-5 justify-between items-center"
        >
          {/* Left side */}
          <div className="w-1/2 flex flex-col">
            <h2 className="text-4xl font-bold">{item.name}</h2>
            <h2 className="text-2xl font-bold my-5">RS - {item.price}</h2>

            <div className="flex font-bold">
              <h2>Category</h2>
              <div className="bg-black p-[1px] mx-5"></div>
              <h2>Natural Plant</h2>
            </div>

            <div className="flex gap-5 mt-5">
              <button className="bg-green-300 px-10 py-5 rounded-2xl text-2xl font-bold border-2 border-black hover:bg-green-400">
                Buy Now
              </button>
              <button
                onClick={() => removeFromCart(item.id)
                  
                }
                className="bg-red-500 px-10 py-5 rounded-2xl text-2xl font-bold border-2 border-black hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          </div>

          {/* Right side */}
          <div className="w-1/2 items-center flex justify-center">
            <img
              className="rounded-2xl"
              width={200}
              src={`/natural/${item.name}.jpg`}
              alt={item.name}
            />
          </div>
        </div>
      ))}
                            </div>


                            <div className='bg-black p-[1px] w-full my-10'></div>



                        </div>


                        {/* ORDER SUMMARY */}


                        <div className="w-1/3">
                            <h2 className='text-3xl font-bold text-center'>ORDER SUMMARY</h2>
                            <div className="bg-green-300 rounded-2xl p-5 flex flex-col gap-5 mt-10 font-bold">
                                <div className="flex justify-between mx-5">
                                    <h2>SUBTOTAL</h2>
                                    <h2>RS - {subtotal}</h2>
                                </div>
                                <div className="flex justify-between mx-5">
                                    <h2>SHIPPING</h2>
                                    <h2>{shipping === 0 ? "Free" : `RS - ${shipping}`}</h2>
                                </div>
                                <div className="bg-black p-[1px] w-full my-5"></div>
                                <div className="flex justify-between mx-5">
                                    <h2>GRAND TOTAL</h2>
                                    <h2>RS - {grandTotal}</h2>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default page
