"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"
import { useState, useRouter, useEffect } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';

const page = () => {

    const { data: session } = useSession()
    const [first_name, setfirst_name] = useState("");
    const [last_name, setlast_name] = useState("");
    const [mobile, setmobile] = useState("");
    const [email, setemail] = useState("");
    const [gender, setGender] = useState("");

//     const updateGender = async (selectedGender) => {
//     setGender(selectedGender);

    
//   };



    useEffect(() => {
        if (session?.user?.email) {
            setemail(session.user.email);
        }
    }, [session]);

    useEffect(() => {
        if (session?.user?.email) {
            fetch(`/api/info/first_name?username=${session.user.email}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) setfirst_name(data.first_name);
                });
        }
    }, [session]);
    useEffect(() => {
        if (session?.user?.email) {
            fetch(`/api/info/mobile?username=${session.user.email}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) setmobile(data.mobile);
                });
        }
    }, [session]);
    useEffect(() => {
        if (session?.user?.email) {
            fetch(`/api/info/last_name?username=${session.user.email}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) setlast_name(data.last_name);
                });
        }
    }, [session]);



    useEffect(() => {
        if (session?.user?.email) {
            fetch(`/api/info/gender?username=${session.user.email}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) setGender(data.gender);
                });
        }
    }, [session]);
    //       const handleGender=async(gender)=>{
    //         const res = await fetch("/api/info/gender", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ gender }),
    //   });

    //   const data = await res.json();
    //   console.log(data);
    //       }
    const save = async () => {
        const res1 = await fetch("/api/info/first_name", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: session.user.email,
                item: first_name,
            }),
        });



        const res2 = await fetch("/api/info/last_name", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: session.user.email,
                item: last_name,
            }),
        });

        const res3 = await fetch("/api/info/mobile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: session.user.email,
                item: mobile,
            }),
        });
        toast("Profile Saved !");

        const res4 = await fetch("/api/info/gender", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: session.user.email,
                item: gender,
            }),
        });

    }
    return (
        <>
            {session &&
                <div className="w-full flex gap-5 ">
                    <div className="w-1/3  p-10 flex flex-col gap-5 ">
                        <div className='justify-center items-center flex flex-col'>

                            <Image width={200} height={200} src="/avatar.png" alt="" />
                            <h2 className='text-3xl font-bold'>{first_name} {last_name}</h2>
                        </div>
                        <div className="order flex">
                            <Image width={35} height={35} src="/profile/order.svg" alt="" />
                            <Link href={"/order"}>
                                <h2 className='text-slate-400 font-bold text-2xl mx-5'>MY ORDER</h2>
                            </Link>
                        </div>
                        <div className='bg-slate-400 p-[1px]'></div>
                        <div className="account flex flex-col">
                            <div className="flex">

                                <Image width={35} height={35} src="/profile/acc.svg" alt="" />
                                <h2 className='text-slate-400 font-bold text-2xl mx-5'>ACCOUNT SETTINGS</h2>
                            </div>
                            <div className='flex'>
                                <ul className='flex flex-col px-5 text-slate-400'>
                                    <Link href={"#pi"} className='my-2'>Profile Information</Link>
                                    <Link href={"#pi"} className='my-2'>Change Password</Link>
                                    <Link href={"#pi"} className='my-2'>Manage Addresses</Link>
                                </ul>
                            </div>
                        </div>
                        <div className='bg-slate-400 p-[1px]'></div>
                        <div className="payment flex flex-col">
                            <div className="flex">

                                <Image width={35} height={35} src="/profile/pay.svg" alt="" />
                                <h2 className='text-slate-400 font-bold text-2xl mx-5'>PAYMENTS</h2>
                            </div>
                            <div className='flex'>
                                <ul className='flex flex-col px-5 text-slate-400'>
                                    <Link href={"#pi"} className='my-2'>Gift Cards</Link>
                                    <Link href={"#pi"} className='my-2'>Saved UPI</Link>
                                    <Link href={"#pi"} className='my-2'>Saved Cards</Link>
                                </ul>
                            </div>
                        </div>
                        <div className='bg-slate-400 p-[1px]'></div>
                        <div className="payment flex flex-col">
                            <div className="flex">

                                <Image width={35} height={35} src="/profile/stuff.svg" alt="" />
                                <h2 className='text-slate-400 font-bold text-2xl mx-5'>MY STUFF</h2>
                            </div>
                            <div className='flex'>
                                <ul className='flex flex-col px-5 text-slate-400'>
                                    <Link href={"#pi"} className='my-2'>My Coupons</Link>
                                    <Link href={"#pi"} className='my-2'>My Ratings and Reviews</Link>
                                    <Link href={"#pi"} className='my-2'>My Wishlists</Link>
                                </ul>
                            </div>
                        </div>
                        <div className='bg-slate-400 p-[1px]'></div>
                        <div className="logout flex justify-between items-center">
                            <div className="flex items-center">
                                <button onClick={() => signOut()}>
                                    <svg width="35" height="35" className="" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#2874F0" strokeWidth="0.3" stroke="#2874F0" d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.58-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83z"></path></svg>
                                    <h2 className='text-slate-400 font-bold text-2xl mx-5'>LogOut</h2>
                                </button>
                            </div>


                        </div>
                    </div>
                    <div className="w-2/3 my-5 p-10 flex flex-col gap-5">
                        <h2 className='font-bold text-4xl'>Personal Information</h2>
                        <div className='flex gap-5'>
                            <input className='border border-slate-400 p-3' placeholder='First Name' type="text" value={first_name}
                                onChange={(e) => setfirst_name(e.target.value)} />
                            <input className='border border-slate-400 p-3' placeholder='Last Name' type="text" value={last_name}
                                onChange={(e) => setlast_name(e.target.value)} />
                        </div>
                        <h2 className='font-bold text-2xl'>Your Gender</h2>
                        <div className="flex gap-5">
                            <label>
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={gender === "Male"}
                                    onChange={() => setGender("Male")}
                                />
                                Male
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={gender === "Female"}
                                    onChange={() => setGender("Female")}
                                />
                                Female
                            </label>
                        </div>
                        <h2 className='font-bold text-2xl'>Email</h2>
                        <input className='border border-slate-400 p-3' placeholder='Email Address' type="text" value={email}
                            onChange={(e) => setemail(e.target.value)} />
                        <h2 className='font-bold text-2xl'>Mobile Number</h2>
                        <input className='border border-slate-400 p-3' placeholder='Mobile Number' type="text" value={mobile}
                            onChange={(e) => setmobile(e.target.value)} />
                        <div className='flex justify-center items-center'>
                            <button onClick={save} className=' bg-green-300 px-10 py-5 rounded-2xl text-2xl font-bold mt-10 w-1/4'>
                                Save
                            </button>
                        </div>
                    </div>
                </div>}
            {!session && <div className='flex flex-col justify-center items-center mt-20'>
                <h2 className='text-3xl font-bold'>You are not logged in</h2>
                <button onClick={() => signIn()} className='bg-green-300 px-10 py-5 rounded-2xl text-2xl font-bold mt-10'>Login</button>
            </div>}
        </>
    )
}

export default page
