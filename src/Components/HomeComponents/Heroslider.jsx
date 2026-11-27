import { useEffect, useState } from "react";
import "../../Styles/HomeComponents/Heroslider.css"
import kevin from "../../images/kevin.jpg"
import sophia from "../../images/sophia.jpg"
import james from "../../images/james.jpg"

const testimonials = [
  {
    name: "KEVIN",
    age: 24,
    image: kevin,
    text: "Renting a home is difficult. With RentSlam we were given many options and were invited often. We rented the perfect apartment."
  },
  {
    name: "SOPHIA",
    age: 26,
    image: sophia,
    text: "Finding a rental home was easier than ever. The process was simple, fast and we found exactly what we wanted."
  },
  {
    name: "JAMES",
    age: 29,
    image: james,
    text: "RentSlam helped us discover amazing rental properties. I would definitely recommend it to everyone."
  }
];
const Heroslider=()=>{

   const [current, setCurrent] = useState(0);
       
   
       // AUTOMATIC TESTIMONIAL SLIDER
   
       useEffect(() => {
           const interval = setInterval(() => {
               setCurrent((prev) => (prev + 1) % testimonials.length);
           }, 4000);
   
           return () => clearInterval(interval);
       }, []);
   
       const person = testimonials[current];
return (
    <div className="testimonial-slider">

        <div className="testimonial-track" key={current}>
            <div className="testimonial-image">
                <img src={person.image} alt={person.name} />
            </div>

            <div className="testimonial-content">
                <h4>{person.name} ({person.age})</h4>
                <p>{person.text}</p>
            </div>
        </div>

    </div>
);
};
export default Heroslider