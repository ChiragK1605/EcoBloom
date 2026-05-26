"use client"
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim() !== "") {
      router.push(`/search/${encodeURIComponent(query)}`);
    }
  };
return (
<>

<div className="container mx-auto px-4">
<div className='bg-green-300 flex rounded-4xl  '>
  <div className="search w-1/2">
  <h2 className='text-7xl font-bold p-5'>Buy your dream plants</h2>
  <div className='flex p-10'>

  <div className='px-10'>
    <h2 className='text-4xl font-black'>50+</h2>
    <h2 className='text-2xl'>Plant Species</h2>
  </div>
  <div className='bg-black p-1'>

  </div>
  <div className='px-10'>
    <h2 className='text-4xl font-black'>100+</h2>
    <h2 className='text-2xl'>Customers</h2>
  </div>
  </div>
  <div className="search flex">
    <input className='bg-white w-full p-5 mx-10 rounded-2xl' placeholder='What are you looking for ?' type="text" value={query}
        onChange={(e) => setQuery(e.target.value)} />
    <button onClick={handleSearch} className='font-bold text-2xl relative right-[100px] '>
      <img width={50} src="search.svg" alt="" />

    </button>
  </div>
  </div>
  <div className="imagee w-1/2 flex justify-center items-center">
  <img width={400} src="mainImage.png" alt="" /></div>


</div>
<div className='bg-black p-0.5 my-10'></div>



<h2 className="text-2xl font-bold text-center mb-10">Best Selling Plants</h2>
<div className="conatiner flex justify-center items-center gap-5">

<div className=" w-1/3 flex flex-col justify-center items-center gap-3">
<Link href={`/${"Peace Lily"}/${"1000"}`}>
<img className="rounded-2xl" width={350}  src="natural/Peace Lily.jpg" alt="" />
<h2 className='font-bold text-3xl'>Peace Lily</h2>
<h2 className='text-xl'>RS - 1000</h2>
</Link>
</div>
<div className=" w-1/3 flex flex-col justify-center items-center gap-3">
<Link href={`/${"Succulent Plant"}/${"700"}`}>
<img className="rounded-2xl" width={350}  src="natural/Succulent Plant.jpg" alt="" />
<h2 className='font-bold text-3xl'>Succulent Plant</h2>
<h2 className='text-xl'>RS - 700</h2>
</Link>
</div>
<div className=" w-1/3 flex flex-col justify-center items-center gap-3">
<Link href={`/${"String of Pearls"}/${"500"}`}>
<img className="rounded-2xl" width={350}  src="natural/String of Pearls.jpg" alt="" />
<h2 className='font-bold text-3xl'>String of Pearls</h2>
<h2 className='text-xl'>RS - 500</h2>
</Link>
</div>

</div>
<div className='bg-black p-0.5 my-10'></div>
<h2 className="text-2xl font-bold text-center ">About Us</h2>
<h2 className='text-center text-slate-500 mb-10'>Order now and appreciate the beauty of nature</h2>
<div className="container flex justify-between items-center gap-5 ">
  <div className="w-1/3 flex flex-col justify-center items-center gap-3">
  <div className='bg-green-300 rounded-full p-2'>
    <img width={80} src="variety.svg" alt="" />
    
  </div>
  <h2 className='font-bold text-xl'>Large Assortment</h2>
  <h2 className='text-center text-slate-500 '>we offer many different types of products
with fewer variations in each category.</h2>
  </div>
  <div className="w-1/3 flex flex-col justify-center items-center gap-3">
  <div className='bg-green-300 rounded-full p-2'>
    <img width={80} src="shipping.svg" alt="" />
  </div>
  <h2 className='font-bold text-xl'>Fast & Free Shipping</h2>
  <h2 className='text-center text-slate-500 '>4-day or less delivery time, free shipping
and an expedited delivery option.
.</h2>
  </div>
  <div className="w-1/3 flex flex-col justify-center items-center gap-3">
  <div className='bg-green-300 rounded-full p-2'>
    <img width={80} src="support.svg" alt="" />
  </div>
  <h2 className='font-bold text-xl'>24/7 Support</h2>
  <h2 className='text-center text-slate-500 '>answers to any business related inquiry
24/7 and in real-time.</h2>
  </div>

</div>
<div className='bg-black p-0.5 my-10'></div>
<h2 className="text-2xl font-bold text-center ">Categories</h2>
<h2 className='text-center text-slate-500 mb-10'>Find what you are looking for</h2>
<div className='bg-green-300 flex rounded-4xl flex-col justify-center items-center  '>

  <div className="flex justify-between items-center w-full ">
    <div className="w-1/3 flex flex-col justify-center items-center relative -top-[100px]">
    <Link href={'/natural'}>
    <img className='rounded-3xl' width={350} src="len1.png" alt="" />
    </Link>
    <h2 className='text-xl font-bold my-4'>Natural Plants</h2>
    
    </div>
    
     <div className="w-1/3 flex flex-col justify-center items-center relative top-[50px]">
     <Link href={'/accesories'}>
    <img className='rounded-3xl' width={350} src="PlantAccesory.png" alt="" />
    </Link>
    <h2 className='text-xl font-bold my-4'>Plant Accesories</h2>
    
    
    </div>
     <div className="w-1/3 flex flex-col justify-center items-center relative -top-[100px]">
     <Link href={'/artificial'}>
    <img className='rounded-3xl' width={350} src="Artificial.png" alt="" />
     </Link>
    <h2 className='text-xl font-bold my-4'>Artificial Plants</h2>
    </div>
    
  </div>
  <Link href={'/products'}>
    <button className='bg-white px-10 py-3 rounded-xl font-bold my-10'>Explore</button>
    </Link>
</div>

</div>
</>
)
}
