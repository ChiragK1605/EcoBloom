"use client"
import Link from "next/link"
import Image from "next/image"
import { useState,useEffect} from "react"
import { useSession, signIn, signOut } from "next-auth/react"
export default function Header() {
  const { data: session } = useSession()
  const [showdropdown, setShowdropdown] = useState(false)
  const [first_name, setfirst_name] = useState("");
  const [last_name, setlast_name] = useState("");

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
               fetch(`/api/info/last_name?username=${session.user.email}`)
                 .then(res => res.json())
                 .then(data => {
                   if (data.success) setlast_name(data.last_name);
                 });
             }
           }, [session]);
  return (
    <nav className="bg-white shadow-sm">

      <div className=" p-4 flex gap-10 justify-between items-center">

        <Link href={"/"} className="font-bold text-3xl flex">EcoBloom</Link>


        <div className="icon flex gap-5 ">
          <Link className="" href="/cart">
            <Image width={35} height={35} src="cart.svg" alt="" /></Link>
          {/* <Link className="" href="#id">
<Image width ={35} height={35} src="id.svg" alt="" /></Link> */}

          {session && <>
            <button

              onClick={() => {
                setShowdropdown(!showdropdown);
              }}
              onBlur={() => {
                setTimeout(() => {
                  setShowdropdown(false);
                }, 300);
              }}
              id="dropdownDefaultButton"
              type="button"
              className="relative inline-flex items-center justify-center  
             text-sm font-medium text-black bg-white rounded-md 
             focus:outline-none"
            >
              <span className="flex items-center justify-between w-full gap-2">
                <Link className="" href="/profile">
                  <Image width={35} height={35} src="id.svg" alt="" />
                </Link>
                Welcome {first_name} {last_name}
                <svg
                  className="w-2.5 h-2.5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </span>
            </button>


            <div id="dropdown" className={`z-10 ${showdropdown ? "" : "hidden"} absolute bg-white divide-y divide-gray-100 top-[76px] rounded-lg shadow-sm w-44 dark:bg-gray-700`}>
              <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
                <li>
                  <Link href="/profile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Your Profile</Link>
                </li>
                <li>
                  <Link href={"/order"} className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Your Orders</Link>
                </li>

                <li>
                  <Link onClick={() => (signOut())} href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Sign out</Link>
                </li>
              </ul>
            </div>
          </>}
          {!session && <Link href={"/login"}>
            <button
              className="relative inline-flex items-center justify-center 
             px-5 py-2.5 mb-2 me-2 text-sm font-medium 
             text-black bg-white rounded-md border border-black 
             focus:outline-none"
            >
              Login
            </button>

          </Link>}
          <Link href={"/admin/add"}>
            <button
              className="relative inline-flex items-center justify-center 
             px-5 py-2.5 mb-2 me-2 text-sm font-medium 
             text-black bg-white rounded-md border border-black 
             focus:outline-none"
            >
              Admin Login
            </button>

          </Link>
        </div>
      </div>

    </nav>
  )
}