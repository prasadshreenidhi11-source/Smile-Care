import React from "react";
import "./Services.css";

const services = [
  {
    title: "General Dentistry",
    description:
      "Complete dental care for the whole family, from routine checkups and cleanings to maintaining a healthy, confident smile.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Enhance your smile with modern cosmetic treatments designed to improve the appearance, shape and brightness of your teeth.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Teeth Whitening",
    description:
      "Professional whitening treatments help remove stains and brighten your smile while keeping your comfort at the centre of care.",
    image:
      "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Dental Implants",
    description:
      "Restore missing teeth with natural-looking dental implants designed to provide stability, function and long-term confidence.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Orthodontics",
    description:
      "Improve the alignment of your teeth with personalised orthodontic solutions for a healthier and more balanced smile.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Emergency Care",
    description:
      "When unexpected dental problems happen, our team provides prompt professional care to help relieve pain and protect your smile.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">

      <div className="services-heading">

        <div className="services-eyebrow">
          
          OUR SERVICES
        </div>

        <h2>
          Complete Care for
          <br />
          <span>Every Smile</span>
        </h2>

        
      </div>


      <div className="services-grid">

        {services.map((service, index) => (
          <article className="service-card" key={index}>

            <img
              src={service.image}
              alt={service.title}
              className="service-image"
            />

            <div className="service-overlay"></div>

            <div className="service-content">

              <span className="service-number">
                0{index + 1}
              </span>

              <h3>{service.title}</h3>

              <div className="service-description">
                <p>{service.description}</p>

                <button className="service-arrow">
                  ↗
                </button>
              </div>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Services;