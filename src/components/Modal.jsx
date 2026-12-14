export default function Modal({item, isOpen, setIsOpen})
{
    return(
        <div className={`modal ${isOpen? "isOpen": ""}`} onClick = {() => setIsOpen(false)}>
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
        </div>
    );
}