import Header from "../components/Header";
import Footer from "../components/Footer";
import Carousel from "../components/Carousel";

export default function Home()
{
    const gallery =
    [
        {title: "Building Front", image: "/images/buildingfront.jpg"},
        {title: "Speedway Diner Mural", image: "/images/spwdiner.jpg"},
        {title: "Waffle", image: "/images/waffle.jpg"}
    ];

    return(
        <>
            <Header title = "Charlie Brown's Pancake & Steakhouse" subtitle = "Welcome!"/>

            <h1 className="homeBanner">Welcome to Charlie Brown's website, come have a look around!</h1>
            <div className = "carousel-container">
                <Carousel items={gallery}/>
            </div>

            <Footer
            copyright = "&copy; Charlie Brown's Pancake and Steakhouse"
            address = "1038 North Main Street Indianapolis, IN 46224"/>
        </>
    );
};