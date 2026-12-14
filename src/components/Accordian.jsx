import React, { useState } from 'react';

export default function Accordion({ title, content })
{
    const [isOpen, setIsOpen] = useState(false);

    return(
        <div className = "border-b border-secondary bg-primary">
            <button
            className = "w-full text-left py-4 px-6 font-medium font-IBMPlexSerif text-secondary hover:bg-secondary hover:text-primary focus:outline-none flex justify-between items-center"
            onClick = {() => setIsOpen(!isOpen)}
            >
                <span>{title}</span>
                <span>{isOpen ? "-" : "+"}</span>
            </button>

            {isOpen && <div className = "px-6 pb-4 font-IBMPlexSerif text-secondary">{content}</div>}
        </div>
    );
};