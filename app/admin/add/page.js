"use client"
import React from 'react'
import { useState,useEffect } from 'react';


const page = () => {
    const [name, setname] = useState("");
  return (
    <>
        <div className='text-3xl font-bold'>Add Page</div>
        <input className='border border-slate-400 p-3' placeholder='Plant Name' type="text" value={name}
                                onChange={(e) => setname(e.target.value)} />
        <button className='bg-green-500 text-white p-3 rounded-md ml-3'>Add Plant</button>
    </>
  )
}

export default page
