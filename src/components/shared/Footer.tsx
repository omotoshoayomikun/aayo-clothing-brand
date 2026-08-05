import Link from 'next/link'
import React from 'react'

function Footer() {

    const date = new Date();

    return (
        <div className="footer-container px-8 pt-16 flex flex-col justify-center">
            <div className="flex justify-between gap-3 mb-10">
                <div className="">
                    <div className="font-inter text-[10px] text-[#000000] opacity-[0.4] mb-3">INFO</div>
                    <div className="mb-8">
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">PRICING /</Link>
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">ABOUT US /</Link>
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">PRICING /</Link>
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">FAQ /</Link>
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">SIZE GUARD /</Link>
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">WHOLESALE </Link>
                    </div>

                    
                    <div className="font-inter text-[10px] text-[#000000] opacity-[0.4] mb-3">CURRENCY</div>
                    <div className="">
                        <Link href="" className="block text-[10px] text-[#000000] mb-1">₦ Naira</Link>
                    </div>


                </div>
                <div className="">
                    <h1 className="font-bold text-[24px]">LOGO</h1>
                </div>
                <div className=""></div>

            </div>

            {/* <hr className="border-t border-[#1E1E1E] opacity-[0.2] my-2" /> */}
            <div className="flex justify-between gap-5">
                <div className="text-[#1E1E1E] text-[12px] flex items-center"> <span className="text-xl">©</span> {date.getFullYear()} — copyright</div>
                <div className="text-[#1E1E1E] text-[12px]"><Link href="" className="hover:underline">Privacy Policy</Link></div>
                <div className="text-[#1E1E1E] text-[12px]"><Link href="" className="hover:underline">Term of Service</Link></div>
            </div>
        </div>
    )
}

export default Footer