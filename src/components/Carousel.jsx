import React, { useState } from 'react';
import '../App.css';

export default function Carousel({ items })
{
    const [currentIndex, setCurrentIndex] = useState(0);

    function nextSlide()
    {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    };

    function prevSlide()
    {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
    };

    return(
        <div className = "relative w-full overflow-hidden">
            <div 
            className = "flex transition-transform duration-300" 
            style = {{transform: `translateX(-${currentIndex * 100}%)`}}>
                {items.map((item, index) => (
                    <div key = {index} 
                    className = " bg-primary w-full flex-shrink-0">
                        <img src = {item.image} alt = {item.title} 
                        className = "w-full h-80 object-cover"/>

                        <div className = "p-4 text-center">
                            <h2 
                            className = "text-xl font-semibold bg-primary text-tertiary font-IBMPlexSerif">
                                {item.title}
                            </h2>
                        </div>
                    </div>
                 ))}
            </div>
            
            <button onClick = {prevSlide} className = "absolute top-1/2 left-0 transform -translate-y-1/2 bg-primary px-4 py-2 font-IBMPlexSerif text-secondary hover:bg-secondary hover:text-primary">Prev</button>

            <button onClick = {nextSlide} className = "absolute top-1/2 right-0 transform -translate-y-1/2 bg-primary px-4 py-2 font-IBMPlexSerif text-secondary hover:bg-secondary hover:text-primary">Next</button>
        </div>
    )
}