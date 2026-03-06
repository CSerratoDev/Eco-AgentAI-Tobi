'use client'

import { useEffect, useState } from "react";
import { sliderData } from "../dataTypes/slider";

export const HeaderSlider = () => {
    const [currentSlider, setCurrentSlider] = useState<number>(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlider((prev) => (prev + 1) % sliderData.length);
        }, 6000);
        
        return () => clearInterval(interval);
    }, []);

    const handleSlideChange = (index: number) => {
        setCurrentSlider(index);
    };

    return (
        <div className="relative w-full overflow-hidden h-[400] md:h-[600] 2xl:h-[1000]">
            
            <div
                className="flex w-full h-full transition-transform duration-1000 ease-in-out"
                style={{
                    transform: `translateX(-${currentSlider * 100}%)`,
                }}
            >
                {sliderData.map((slide) => (
                    <div className="relative shrink-0 w-full h-full" key={slide.id}>
                        <img
                            src={typeof slide.img === 'string' ? slide.img : (slide.img as any)?.src}
                            alt={slide.title}
                            className="absolute inset-0 w-full h-full object-cover :bg-top  -z-10"
                        />
                        <div className="absolute inset-0 bg-black/40 -z-10"></div>

                        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                            <p className="font-semibold text-sm md:text-base uppercase tracking-wider mb-2 text-blue-200">
                                {slide.offer}
                            </p>
                            <h1 className="text-3xl md:text-5xl font-light mb-6">
                                {slide.title}
                            </h1>
                            <div className="flex gap-4">
                                <button type="button" className="cursor-pointer bg-blue-300 px-6 py-2 rounded-lg text-black font-light hover:bg-blue-400 transition">
                                    {slide.button1}
                                </button>
                                <button type="button" className="cursor-pointer border border-white px-6 py-2 rounded-lg hover:bg-white/20 transition">
                                    {slide.button2}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {sliderData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleSlideChange(index)}
                        className={`w-3 h-3 rounded-full cursor-pointer transition-colors border-none ${
                            currentSlider === index ? 'bg-blue-300' : 'bg-white/50'
                        }`}
                        aria-label={`Ir a la diapositiva ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};