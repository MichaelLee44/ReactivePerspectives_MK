import '../App.css';
import logo from '/images/logo.jpg'

export default function Header(props)
{
    return(
        <div className = "header w-[100%] h-[100px] bg-white fixed position-top-left">
            <img className="logophoto position-top-left w-[130px] h-[100px]" src = {logo}/>
            <h1 className="text-center text-primary underline decoration-[2px] decoration-secondary font-Yesteryear text-3xl m-[10px]">{props.title}</h1>
            <h3 className="text-center text-primary font-IBMPlexSerif m-[10px]">{props.subtitle}</h3>
        </div>
    );
}