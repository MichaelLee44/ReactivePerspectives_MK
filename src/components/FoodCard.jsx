import React, { useState } from "react";
import Modal from "./Modal";

export default function FoodCard({item})
{
    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <div className="card" onClick = {() => setIsOpen(true)}>
                <h2>{item.dayOfWeek}</h2>
                <img src = {item.img} alt = {item.title}/>
                <h3>{item.title}</h3>
            </div>

            {isOpen&& (
                <Modal item = {item} isOpen = {isOpen} setIsOpen={setIsOpen}/>
            )}   
        </>
    )
};