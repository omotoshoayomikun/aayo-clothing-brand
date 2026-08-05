import ClothCard from '@/components/ClothCard'
import Breadcrumb from '@/components/shared/Breadcrumb'
import SmallBadge from '@/components/shared/SmallBadge'
import React from 'react'

function Products() {
    return (
        <div className='px-track my-8'>
            <div className="flex">
                <div className="flex-1"></div>
                <div className="flex-3">
                    <Breadcrumb />
                    <h1 className='text-2xl font-bold'>PRODUCTS</h1>
                </div>
            </div>
            <div className="flex mt-3 gap-7">
                <div className="flex-1">
                    <div className="text-sm font-bold">Filters</div>

                    <div className="mt-3">
                        <div className="text-sm font-bold">Size</div>
                        <div className="flex gap-1.5 mt-2">
                            <div className='h-8 w-8 uppercase border-[1.2px] border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] font-semibold text-xs'>XS</div>
                            <div className='h-8 w-8 uppercase border-[1.2px] border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] font-semibold text-xs'>S</div>
                            <div className='h-8 w-8 uppercase border-[1.2px] border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] font-semibold text-xs'>M</div>
                            <div className='h-8 w-8 uppercase border-[1.2px] border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] font-semibold text-xs'>L</div>
                            <div className='h-8 w-8 uppercase border-[1.2px] border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] font-semibold text-xs'>XL</div>
                            <div className='h-8 w-8 uppercase border-[1.2px] border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] font-semibold text-xs'><span className='font-plus'>2</span>X</div>
                        </div>

                        <hr className="my-4 border-dashed border-[#C9C9C9]" />

                        <div className='border-b border-dashed border-[#C9C9C9] pb-3' >
                            <div className="flex justify-between items-center">
                                <div className="text-sm font-bold my-2">Availability</div>
                                <div className="text-sm font-bold">
                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.5 5.5L5 0.5L0.5 5.5" stroke="black" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>

                            </div>
                            <div className="flex gap-2 items-center">
                                <div className="">
                                    <input type="checkbox" />
                                </div>
                                <div className="text-sm">Availability</div>
                                <div className="text-sm ">(<span className='text-[#000E88]'>420</span> )</div>
                            </div>
                            <div className="flex gap-2 items-center">
                                <div className="">
                                    <input type="checkbox" />
                                </div>
                                <div className="text-sm">Availability</div>
                                <div className="text-sm ">(<span className='text-[#000E88]'>420</span> )</div>
                            </div>
                        </div>


                    </div>
                </div>



                <div className="flex-3">
                    <div className="flex gap-7">
                        <div className="flex-1">
                            <input type="text" className='h-10 w-full bg-[#D9D9D9]' />
                        </div>
                        <div className="flex-2 flex gap-x-2.5 gap-y-1 flex-wrap">
                            <SmallBadge title='new' />
                            <SmallBadge title='shirts' />
                            <SmallBadge title='shorts' />
                            <SmallBadge title='jacket' />
                            <SmallBadge title='t-shirt' />
                            <SmallBadge title='Best sellers' />
                            <SmallBadge title='jeans' />
                            <SmallBadge title='new' />
                            <SmallBadge title='new' />
                            <SmallBadge title='new' />
                        </div>


                    </div>
                    <div
                        className="grid grid-cols-3 gap-8 mt-8"
                    >
                        <ClothCard />
                        <ClothCard />
                        <ClothCard />
                        <ClothCard />
                        <ClothCard />
                        <ClothCard />
                        <ClothCard />
                    </div>
                    <div className="w-max mx-auto flex flex-col justify-center items-center mt-4">
                        <span className='text-sm text-[#8A8A8A]'>More</span>
                        <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.999999 1L8 7L15 1" stroke="#8A8A8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Products