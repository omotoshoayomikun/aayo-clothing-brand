// "use client"

import Link from 'next/link'
// import { usePathname } from 'next/navigation'
import React from 'react'

function Navbar() {

    // const pathName = usePathname()
    // console.log(pathName)

    return (
        <nav className="flex justify-between gap-4 items-center m-8 relative z-40">
            <div className="flex gap-4 items-center">
                <Link href="/" className="font-semibold text-[15px]">Home</Link>
                <Link href="/products" className="font-semibold text-[15px]">Collections</Link>
                <Link href="/" className="font-semibold text-[15px]">New</Link>
            </div>
            <div className="">logo</div>
            <div className="">
                <div className="p-[8px] border-4 bg-white rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="stroke-current fill-none stroke-[2px] flex items-center w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5">
                        <path d="M20.5 16.5H5.715l1.082-4.195-2.126-7.456L3.715 1.5H1.5m5.22 10h11.702l3.002-6.13s.428-.87-.745-.87H4.5m2 16.986a1 1 0 1 0 2 .028 1 1 0 0 0-2-.028Zm11 .014a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z">
                        </path>
                        <circle className="fill-none stroke-none stroke-0" cx="13" cy="4.5" r="4">
                        </circle>
                    </svg>

                </div>
            </div>
        </nav>
    )
}

export default Navbar