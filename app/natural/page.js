"use client"
import React from 'react'
import Link from 'next/link';


const page = () => {
  return (
    <>
        <h1 className='text-4xl font-bold text-center '>Natural Plants</h1>
        <div className='flex flex-col mx-10 gap-10 justify-center items-center my-10'>
            <div className='w-full flex'>

        <div className="w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Peace Lily.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Peace Lily</h2>
            <h2>Price : ₹ 1000</h2>
            <Link href={`/${"Peace Lily"}/${"1000"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className="flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Succulent Plant.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Succulent Plant</h2>
            <h2>Price : ₹ 700</h2>
            <Link href={`/${"Succulent Plant"}/${"700"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/String of Pearls.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>String of Pearls</h2>
            <h2>Price : ₹ 500</h2>
            <Link href={`/${"String of Pearls"}/${"500"}`}>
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
            <img className='w-[350px] h-[350px]' src="natural/Aglonema Manila.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Aglonema Manila</h2>
            <h2>Price : ₹ 540</h2>
            <Link href={`/${"Aglonema Manila"}/${"540"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className="flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Areca Palm.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Areca Palm</h2>
            <h2>Price : ₹ 680</h2>
            <Link href={`/${"Areca Palm"}/${"680"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Calathea Orbifolia.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Calathea Orbifolia</h2>
            <h2>Price : ₹ 450</h2>
            <Link href={`/${"Calathea Orbifolia"}/${"450"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>
            </div>
<div className='w-full flex'>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Calathea White Fusion.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Calathea White Fusion</h2>
            <h2>Price : ₹ 350</h2>
            <Link href={`/${"Calathea White Fusion"}/${"350"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className="w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Double Chandani.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Double Chandani</h2>
            <h2>Price : ₹ 240</h2>
            <Link href={`/${"Double Chandani"}/${"240"}`}>
            <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
            </Link>
            </div>
        </div>
        </div>

        <div className=" w-1/3 flex-col">
            <div className='flex justify-center items-center'>
            <div className=" flex flex-col justify-center items-center">
            <img className='w-[350px] h-[350px]' src="natural/Madhukamini Flower.jpg" alt="" />
            <h2 className='text-xl font-bold my-3'>Madhukamini Flower</h2>
            <h2>Price : ₹ 320</h2>
            <Link href={`/${"Madhukamini Flower"}/${"320"}`}>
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
