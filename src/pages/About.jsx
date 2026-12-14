import '../App.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Accordion from '../components/Accordian';

export default function About()
{
    const accordionData =
    [
        {title: "Do you do events and parties?", content: "Yes, absolutely! Please give us a call at the phone number listed on our google profile to make reservations. Please give at least 72 hours notice."},
        {title: "Do you cater?", content: "We have no problem catering too. Please give us a call for catering and give us at least one week's advance notice."},
        {title: "Are you open during race week?", content: "Charlie Brown's is open all year round during our regularly posted hours aside from some national holidays"},
        {title: "How long have you been open?", content: "We have been open since 1975!"}
    ]


    return(
        <>
            <Header title = "Charlie Brown's Pancake & Steakhouse" subtitle = "About Us"/>

            <div className = "accordion-container">
                {accordionData.map((item, index) => (
                    <Accordion key = {index} title = {item.title} content = {item.content}/> 
                ))}
            </div>
            
            <Footer
            copyright = "&copy; Charlie Brown's Pancake and Steakhouse"
            address = "1038 North Main Street Indianapolis, IN 46224"/>
        </>
    );
};