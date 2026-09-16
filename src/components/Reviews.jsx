import React from "react";
import "./Reviews.css";

const reviews = [
  {
    name: "Emma Wilson",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "The whole experience was amazing. Everyone was friendly, professional, and made me feel completely comfortable.",
  },
  {
    name: "James Carter",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "I finally feel confident smiling again. The treatment was smooth and the results are honestly incredible.",
  },
  {
    name: "Sophia Miller",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "From the first appointment to the final result, everything was explained clearly. I couldn't be happier.",
  },
  {
    name: "Daniel Anderson",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "The clinic has such a calm atmosphere. The team took great care of me and my smile looks fantastic.",
  },
  {
    name: "Olivia Brown",
    image: "https://i.pravatar.cc/150?img=44",
    review:
      "Absolutely loved my experience here. The attention to detail was incredible and my smile feels brand new.",
  },
  {
    name: "Michael Davis",
    image: "https://i.pravatar.cc/150?img=13",
    review:
      "I was nervous before my treatment, but the team made everything easy. Great service and amazing results.",
  },
  {
    name: "Ava Thompson",
    image: "https://i.pravatar.cc/150?img=49",
    review:
      "Such a wonderful dental experience. Professional staff, modern treatment, and a beautiful final result.",
  },
  {
    name: "William Harris",
    image: "https://i.pravatar.cc/150?img=68",
    review:
      "Best dental experience I've had. Everything felt professional from start to finish and the result exceeded my expectations.",
  },
];

function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-stars">★★★★★</div>

      <p className="review-text">
        "{review.review}"
      </p>

      <div className="review-person">
        <img src={review.image} alt={review.name} />

        <div>
          <h4>{review.name}</h4>
          
        </div>
      </div>
    </div>
  );
}

function Reviews() {
  // Duplicate cards so the marquee can loop continuously.
  const firstRow = [...reviews.slice(0, 4), ...reviews.slice(0, 4)];
  const secondRow = [...reviews.slice(4), ...reviews.slice(4)];

  return (
    <section className="reviews-section" id="reviews">

      <div className="reviews-heading">
        <span className="reviews-eyebrow">PATIENT STORIES</span>

        <h2>
          Smiles that
          <br />
          <em>speak for themselves.</em>
        </h2>

        <p>
          Real experiences from patients who trusted us with
          their smile.
        </p>
      </div>

      {/* LEFT MARQUEE */}
      <div className="reviews-marquee">
        <div className="reviews-track reviews-left">
          {firstRow.map((review, index) => (
            <ReviewCard
              review={review}
              key={`left-${index}`}
            />
          ))}
        </div>
      </div>

      {/* RIGHT MARQUEE */}
      <div className="reviews-marquee">
        <div className="reviews-track reviews-right">
          {secondRow.map((review, index) => (
            <ReviewCard
              review={review}
              key={`right-${index}`}
            />
          ))}
        </div>
      </div>

    </section>
  );
}

export default Reviews;