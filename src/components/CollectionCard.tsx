"use client"

import { useEffect, useRef, useState } from 'react'
import ClothCard from './ClothCard'

function CollectionCard() {

    const scrollRef = useRef<HTMLDivElement>(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateScrollState = () => {
        if (!scrollRef.current) return;

        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
    };

    useEffect(() => {
        updateScrollState();

        const container = scrollRef.current;
        if (!container) return;

        container.addEventListener("scroll", updateScrollState);
        window.addEventListener("resize", updateScrollState);

        return () => {
            container.removeEventListener("scroll", updateScrollState);
            window.removeEventListener("resize", updateScrollState);
        };
    }, []);

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;

        const scrollAmount = 330; // width of one card + gap

        scrollRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    }

    return (
        <div className='px-track overflow-x-hidden'>
            <div className="flex justify-between items-end mb-4">
                <h1 className='text-2xl font-bold'>NEW <br /> COLLECTIONS <br /> RELEASE</h1>
                <div className="text-xs font-plus text-[#5E5E5E]">See All</div>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory scroll-smooth"
            >
                <ClothCard />
                <ClothCard />
                <ClothCard />
                <ClothCard />
                <ClothCard />
                <ClothCard />
                <ClothCard />
            </div>


            {/* Arrow */}
            <div className="flex gap-3 w-max mx-auto mt-6">
                <button
                    onClick={() => scroll("left")}
                    disabled={!canScrollLeft}
                    className={`p-2 px-3 border transition
    ${canScrollLeft
                            ? "border-[#1E1E1E] cursor-pointer"
                            : "border-[#A3A3A3] cursor-not-allowed"
                        }`}
                >
                    <svg width="6" height="12" viewBox="0 0 6 12" fill="none">
                        <path
                            d="M5.5 0.5L0.5 6L5.5 11.5"
                            stroke={canScrollLeft ? "#1E1E1E" : "#A3A3A3"}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
                <button
                    onClick={() => scroll("right")}
                    disabled={!canScrollRight}
                    className={`p-2 px-3 border transition
    ${canScrollRight
                            ? "border-[#1E1E1E] cursor-pointer"
                            : "border-[#A3A3A3] cursor-not-allowed"
                        }`}
                >
                    <svg width="7" height="13" viewBox="0 0 7 13" fill="none">
                        <path
                            d="M1 12L6 6.5L1 1"
                            stroke={canScrollRight ? "#1E1E1E" : "#A3A3A3"}
                            // strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default CollectionCard