"use client"
import React from 'react'
import Link from 'next/link';


const page = () => {
  return (
    <>
        <h1 className='text-4xl font-bold text-center '>Artificial Plants</h1>
        <div className='flex flex-col mx-10 gap-10 justify-center items-center my-10'>
            <div className='w-full flex'>

        <div className="w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Artificial Bonsai Tree.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Artificial Bonsai Tree</h2>
            <h2>Price : ₹ 800</h2>
            <Link href={`/${"Artificial Bonsai Tree"}/${"800"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className="flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Artificial Plant with Pot.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Artificial Plant with Pot</h2>
            <h2>Price : ₹ 700</h2>
            <Link href={`/${"Artificial Plant with Pot"}/${"700"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Artificial Plant with Vase.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Artificial Plant with Vase</h2>
            <h2>Price : ₹ 500</h2>
            <Link href={`/${"Artificial Plant with Vase"}/${"500"}`}>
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
            <img className='w-[350px] h-[350px]' src="natural/Artificial Rubber Plant.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Artificial Rubber Plant</h2>
            <h2>Price : ₹ 240</h2>
            <Link href={`/${"Artificial Rubber Plant"}/${"240"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className="flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Eucalyptus Artificial Plants.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Eucalyptus Artificial Plants</h2>
            <h2>Price : ₹ 680</h2>
            <Link href={`/${"Eucalyptus Artificial Plants"}/${"680"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Polyester Artificial Palm Plant.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Polyester Artificial Palm Plant</h2>
            <h2>Price : ₹ 450</h2>
            <Link href={`/${"Polyester Artificial Palm Plant"}/${"450"}`}>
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
