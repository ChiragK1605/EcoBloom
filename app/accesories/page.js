"use client"
import React from 'react'
import Link from 'next/link';


const page = () => {
  return (
    <>
        <h1 className='text-4xl font-bold text-center '>Plants Accesories</h1>
        <div className='flex flex-col mx-10 gap-10 justify-center items-center my-10'>
            <div className='w-full flex'>

        <div className="w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/2 Tier Stand.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>2 Tier Stand</h2>
            <h2>Price : ₹ 500</h2>
            <Link href={`/${"2 Tier Stand"}/${"1000"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className="flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Multi Tiered Stand.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Multi Tiered Stand</h2>
            <h2>Price : ₹ 700</h2>
            <Link href={`/${"Multi Tiered Stand"}/${"700"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Plant Stand.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Plant Stand</h2>
            <h2>Price : ₹ 500</h2>
            <Link href={`/${"Plant Stand"}/${"500"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
            </div>
            <div className='w-full flex'>

        <div className="w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Round Hanging Stand.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Round Hanging Stand</h2>
            <h2>Price : ₹ 240</h2>
            <Link href={`/${"Round Hanging Stand"}/${"240"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className="flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Round Plant Stand.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Round Plant Stand</h2>
            <h2>Price : ₹ 680</h2>
            <Link href={`/${"Round Plant Stand"}/${"680"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Wall Mounted Plant Stand.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Wall Mounted Plant Stand</h2>
            <h2>Price : ₹ 450</h2>
            <Link href={`/${"Wall Mounted Plant Stand"}/${"450"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
            </div>

            
        
        
        </div>
    </>
  )
}

export default page
