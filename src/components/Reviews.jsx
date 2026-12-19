
import "../styles/Reviews.css";

import { Star, Quote, ArrowUpRight } from "lucide-react";

const reviews = [
    {
        name: "Almir Fejzic",
        details: "1 recenzija",
        date: "Prije tjedan dana",
        text: "Vi ste primjer da može bolje od originala. Pred vama je sigurna i uspješna budućnost. Svaka čast!",
    },
    {
        name: "Andrej Atanackovic",
        details: "Lokalni vodič · 33 recenzije · 11 fotografija",
        date: "Prije 11 mjeseci",
        text: "Posao vrhunski odrađen, bolje ne može. Isplatilo se nešto duže čekanje. Osoblje ljubazno i profesionalno, sve pohvale.",
    },
    {
        name: "Sanjin Josipovic-Valentic",
        details: "Lokalni vodič · 37 recenzija · 87 fotografija",
        date: "Prije 4 godine",
        text: "Vrhunski odrađen posao. Isplati se čekati na termin. Svaka čast, preporuke... 👍",
    },
];

function Reviews() {
    return (
        <section className="reviews" id="recenzije">
            <div className="section-heading reviews-heading">
                <div>
                    <span className="eyebrow dark-eyebrow">
                        <span className="eyebrow-line" />
                        ISKUSTVA NAŠIH KLIJENATA
                    </span>

                    <h2>
                        Lijepa riječ naših klijenata
                        <br />
                        <span>vrijedi najviše.</span>
                    </h2>
                </div>
            </div>
  
            <div className="reviews-grid">
                {reviews.map((review) => (
                    <article className="review-card" key={review.name}>
                        <div className="review-card-top">
                            <div>
                                <h3>{review.name}</h3>
                                <span className="review-details">{review.details}</span>
                            </div>

                            <Quote className="review-quote-icon" size={27} />
                        </div>

                        <div className="review-stars">
                            {Array.from({ length: 5 }, (_, index) => (
                                <Star key={index} size={16} fill="currentColor" />
                            ))}
                        </div>

                        <p>{review.text}</p>

                        <span className="review-date">{review.date}</span>
                    </article>
                ))}
            </div>

            <a
                href="https://www.google.com/search?q=MKM+d.o.o.+tapetarska+radionica"
                target="_blank"
                rel="noopener noreferrer"
                className="reviews-link"
            >
                Pogledajte sve recenzije na Googleu
                <ArrowUpRight size={17} />
            </a>
        </section>
    );
}

export default Reviews;
