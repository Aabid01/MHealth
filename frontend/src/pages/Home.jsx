import { Link } from "react-router-dom";
import React from "react";
import "./Style/Home.css";

const Home = () => {
  const brands = [
    { name: "Moto", img: "src/assets/Moto.jpg" },
    { name: "Samsung", img: "src/assets/Samsung.jpg" },
    { name: "iPhone", img: "src/assets/iPhone.jpg" },
    { name: "Vivo", img: "src/assets/X100Pro.jpg" },
    { name: "Oppo", img: "src/assets/Oppo.jpg" },
    { name: "Asus", img: "src/assets/X100Pro.jpg" },
    { name: "Google Pixel", img: "src/assets/X100Pro.jpg" },
    { name: "Lenovo", img: "src/assets/X100Pro.jpg" },
    { name: "MI", img: "src/assets/X100Pro.jpg" },
    { name: "OnePlus", img: "src/assets/X100Pro.jpg" },
    { name: "Poco", img: "src/assets/X100Pro.jpg" },
    { name: "Nothing", img: "src/assets/X100Pro.jpg" },
    { name: "Nokia", img: "src/assets/X100Pro.jpg" },
  ];

  return (
    <div>
      {/* Banner */}
      <section className="text-center p-4">
        <video
          className="banner-video rounded shadow"
          width="80%"
          autoPlay
          muted
          loop
        >
          <source src="src/assets/video.mp4" type="video/mp4" />
        </video>
      </section>

      {/* Brand Cards */}
      <section className="container py-5">
        <h2 className="text-center mb-4 text-primary" style={{ backgroundColor: '#f0f0f0' }}>Select Your Brand</h2>
        <div className="row">
          {brands.map((brand, idx) => (
            <div className="col-md-3 col-sm-6 mb-4" key={idx}>
              <Link to={`/brand/${brand.name}`} style={{ textDecoration: "none" }}>
                <div
                  className="card shadow-lg border-0 h-100 text-center"
                  style={{ backgroundColor: "#1a1a1a", color: "#fff" }}
                >
                  <img
                    src={brand.img}
                    className="card-img-top"
                    alt={brand.name}
                    style={{ height: "240px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{brand.name}</h5>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
