import React, { useEffect, useState, useRef } from "react";
import "./Style/About.css";

const About = () => {
  const [customers, setCustomers] = useState(0);
  const [products, setProducts] = useState(0);
  const [years, setYears] = useState(0);

  const statsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const animateValue = (setter, target, duration) => {
      let start = 0;
      const increment = target / (duration / 20); // update every 20ms

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          start = target;
          clearInterval(timer);
        }
        setter(Math.floor(start));
      }, 20);
    };

    // Intersection Observer callback
    const observerCallback = (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !hasAnimated) {
        animateValue(setCustomers, 500, 2000);
        animateValue(setProducts, 300, 2000);
        animateValue(setYears, 10, 2000);
        setHasAnimated(true);
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.3, // trigger when 30% of the element is visible
    });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    // Cleanup on unmount
    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <section className="about-section">
      <div className="container">
        <h2 className="text-primary text-center mb-5">About Us</h2>

        {/* Our Story Card */}
        <div
          className="card shadow mb-4 mx-auto d-flex flex-row align-items-center"
          style={{ maxWidth: "80%", padding: "20px" }}
        >
          <div style={{ flex: "1", paddingRight: "20px" }}>
            <img
              src="https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg"
              alt="Our Story"
              style={{ width: "100%", borderRadius: "8px" }}
            />
          </div>
          <div style={{ flex: "1" }}>
            <h3 className="text-primary mb-3">Our Story</h3>
            <p>
              Founded with a passion for technology and customer service, our
              company has grown from a small startup to a leading provider in
              tech repair solutions. We focus on quality, trust, and fast
              turnaround to keep your devices working like new.
            </p>
          </div>
        </div>

        {/* Our Mission Card */}
        <div
          className="card shadow mb-5 mx-auto d-flex flex-row align-items-center"
          style={{ maxWidth: "80%", padding: "20px" }}
        >
          <div style={{ flex: "1", paddingRight: "20px" }}>
            <img
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"
              alt="Our Mission"
              style={{ width: "100%", borderRadius: "8px" }}
            />
          </div>
          <div style={{ flex: "1" }}>
            <h3 className="text-primary mb-3">Our Mission</h3>
            <p>
              Our mission is to deliver exceptional repair and product services
              that empower our customers to stay connected and productive. We
              strive for innovation, transparency, and sustainability in all we
              do.
            </p>
          </div>
        </div>

        {/* Animated stats with intersection observer */}
        <div className="text-center" ref={statsRef}>
          <p className="mb-4">
            We are a leading tech repair and product service company, offering
            the best solutions for your gadgets.
          </p>
          <div className="row about-highlight">
            <div className="col-md-4">
              <h3 className="text-primary">{customers}+</h3>
              <p>Satisfied Customers</p>
            </div>
            <div className="col-md-4">
              <h3 className="text-primary">{products}+</h3>
              <p>Products Sold</p>
            </div>
            <div className="col-md-4">
              <h3 className="text-primary">{years}+ Years</h3>
              <p>In Business</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
