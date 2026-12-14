export default function Footer(props)
{
    return(
        <div 
        className="fixed w-[100%] h-[80px] bg-primary text-tertiary inset-x-0 bottom-0 text-center font-IBMPlexSerif mt-[40px]">
            <p className = "h-[40px] align-middle">{props.copyright}</p>
            <p className = "h-[40px] align-middle">{props.address}</p>
        </div>
    )
}