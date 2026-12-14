import '../App.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import specialsData from '../data/specials.json';
import FoodCard from '../components/FoodCard';

export default function Menu()
{
    console.log(specialsData);

    return(
        <>
            <Header title = "Charlie Brown's Pancake & Steakhouse" subtitle = "Specials"/>

            <div className = "card-container">
                {specialsData.specials.map((item, index) => (
                    <FoodCard key={index} item={item} />
                ))}
            </div>

            <Footer
            copyright = "&copy; Charlie Brown's Pancake and Steakhouse"
            address = "1038 North Main Street Indianapolis, IN 46224"
            />
        </>
    );
};