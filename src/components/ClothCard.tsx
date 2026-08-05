import Image from 'next/image'
import React from 'react'
import { Btn } from './shared/Button'

function ClothCard() {
    return (
        <div className="flex-shrink-0 snap-start">
            <div className='relative min-w-[280px] min-h-[280px] aspect-square bg-[#dfdede68] overflow-hidden'>
                <Image src="/images/c-4.png" alt="Cloth" className='absolute' fill />
            </div>

            <div className="flex justify-between my-1">
                <div className="flex-1 flex gap-2 items-center">
                    {/* <span className='text-[13px] text-[#000000a0] font-bold'>V-Neck T-Shirt</span> */}
                    <div className="text-[15px] text-[#000000e3] font-semibold">Embroidered Shirt</div>
                    <div className="flex gap-2">
                        <div className="w-3 h-3 border-[0.5px] border-[#b1dce4] bg-white"></div>
                    </div>
                </div>
                <div className="">
                    {/* <div className="text-[13px] font-bold">₦ 20,000</div> */}
                    {/* <Btn>Add to Cart</Btn> */}
                    {/* <Btn>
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
                    </Btn> */}
                </div>
            </div>

            <div className="flex justify-between font-semibold">
                <div className="text-[13px] text-[#000000e3]">₦ 20,000</div>
                {/* <div className="text-[13px]">₦ 20,000</div> */}

            </div>
        </div>
    )
}

export default ClothCard