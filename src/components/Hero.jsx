import { useEffect, useRef } from "react";
import { gsap } from "gsap";


export default function Hero() {
const myNameElement = useRef(null);
const circleContainer = useRef(null);


useEffect(() => {
const nameEl = myNameElement.current;
const text = nameEl.textContent;
nameEl.textContent = "";


const letters = text.split("").map((char) => {
const span = document.createElement("span");
span.textContent = char === " " ? " " : char;
nameEl.appendChild(span);
return span;
});


gsap.from(letters, {
opacity: 0,
y: 50,
stagger: 0.1,
ease: "power3.out",
delay: 0.5,
});


gsap.to(circleContainer.current, {
rotation: 360,
duration: 15,
ease: "none",
repeat: -1,
});
}, []);


return (
<section className="hero" id="about">
<div className="hero__content">
<h1 ref={myNameElement}>Othman Ahmed</h1>
<p className="hero__content__p">Junior front-end Developer.</p>
<button>
<a href="\public\Screenshot 2025-12-03 021540.png" target="_blank">Download CV</a>
</button>
</div>


<div className="image-container">
<div className="spinning-circle" ref={circleContainer}></div>
<img className="hero__image" src=".\public\photo_2025-10-30_12-53-02.jpg" alt="Profile" />
</div>
</section>
);
}