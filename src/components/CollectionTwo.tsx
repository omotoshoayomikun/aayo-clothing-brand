import React from 'react'
import ClothCard from './ClothCard'

function CollectionTwo() {
    return (
        <div className='px-track my-8'>
            <div className="flex justify-between items-end mb-4">
                <h1 className='text-2xl font-bold'>XIV <br /> COLLECTIONS <br /> 23-24</h1>
                <div className="text-xs font-plus text-[#5E5E5E]"></div>
            </div>

            <div className="flex py-3 border-b border-[#DFDFDF]">
                <div className="flex gap-3">
                    <div className="text-sm font-bold cursor-pointer">(ALL)</div>
                    <div className="text-sm cursor-pointer">Men</div>
                    <div className="text-sm cursor-pointer">Woman</div>
                    <div className="text-sm cursor-pointer">KID</div>
                </div>
                <div className=""></div>
            </div>

            <div
                className="grid grid-cols-4 gap-4 mt-8 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth"
            >
                <ClothCard />
                <ClothCard />
                <ClothCard />
                <ClothCard />
            </div>

            <div className="w-max mx-auto flex flex-col justify-center items-center mt-2">
                <span className='text-sm font-plus text-[#8A8A8A]'>More</span>
                <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.999999 1L8 7L15 1" stroke="#1E1E1E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

            </div>
        </div>
    )
}

export default CollectionTwo