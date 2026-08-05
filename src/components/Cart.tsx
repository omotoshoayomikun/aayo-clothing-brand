import React from 'react'
import { XSvg } from './shared/Svg'
import { Btn } from './shared/Button'
import Image from 'next/image'

function Cart() {
    return (
        <div className='fixed bg-black/80 backdrop-blur-sm w-full h-screen top-0 left-0 z-[100]'>
            <div className="w-80 h-full bg-white ml-auto flex flex-col">
                <div className="border-b border-[#DADADA] p-3 flex justify-between items-center">
                    <h1 className='font-semibold'>Shopping Cart</h1>
                    <div className="">
                        <XSvg />
                    </div>
                </div>


                <div className="flex-1 flex flex-col gap-4 overflow-y-auto overflow-x-hidden scrollbar-none p-5">

                    {
                        [0, 1, 3].map((cart) => (
                            <div className="flex gap-2 text-black border-b-[1.5px] border-[#dadadaa4] pb-6">
                                <div className="flex-2 relative w-[inherit] h-[120px] bg-[#dfdede68]">
                                    {/* <div className='relative  overflow-hidden'> */}
                                    <Image src="/images/c-4.png" alt="Cloth" className='absolute object-contain' fill />
                                    {/* </div> */}
                                </div>
                                <div className="flex-3">
                                    <h1 className='text-xs capitalize font-semibold line-clamp-2'>Abstract Print Shirt Adire / Batik</h1>

                                    <div className="text-[13px] text-[#969696] mt-2">Unisex</div>

                                    <div className="text-[13px] font-semibold text-[#969696] mt-2">₦ 20,000</div>

                                    <div className="flex items-center gap-3 border border-[#DADADA] rounded-xl w-max px-2 mt-2">
                                        <div className="">
                                            <svg width="12" height="24" viewBox="0 0 12 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g clip-path="url(#clip0_6_94)">
                                                    <path d="M1.875 12H10.125" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_6_94">
                                                        <rect width="12" height="24" fill="white" />
                                                    </clipPath>
                                                </defs>
                                            </svg>


                                        </div>
                                        <div className="">1</div>
                                        <div className="">
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g clip-path="url(#clip0_6_90)">
                                                    <path d="M1.875 6H10.125" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M6 1.875V10.125" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_6_90">
                                                        <rect width="12" height="12" fill="white" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                        </div>

                                    </div>


                                </div>
                                <div className="">
                                    <XSvg />
                                </div>
                            </div>
                        ))
                    }
                </div>


                <div className='border-t border-[#DADADA] p-3'>
                    <p className='text-xs text-[#969696] mb-4'>Shipping & taxes calculated at checkout</p>
                    <Btn>Go To Checkout <span>₦ 20,000</span></Btn>
                </div>
            </div>


        </div>
    )
}

export default Cart