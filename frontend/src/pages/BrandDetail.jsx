import React from "react";
import { useParams, Link } from "react-router-dom";
import "./Style/Home.css";

// Import all images in /src/assets using Vite's import.meta.glob
const images = import.meta.glob('/src/assets/*.{jpg,jpeg,png,svg}', { eager: true });

// Helper function to get image by filename
const getImage = (fileName) => {
    const path = `/src/assets/${fileName}`;
    return images[path]?.default || "";
};

const BrandDetail = () => {
    const { brandName } = useParams();

    // Product data with image file names only
    const allProducts = [
        {
            brand: "Moto",
            cId: 1,
            item_pic: "Moto.jpg",
            product_name: "Moto",
            device_model: "Motto 1",
            screen_replacement: "$50",
            camera_replacement: "$30",
            mice_replacement: "$20",
            speaker_replacement: "$25",
            folder_replacement: "$15",
            glass_replacement: "$40",
            battery_replacement: "$35",
            jack_replacement: "$10",
        },
        {
            brand: "Samsung",
            cId: 2,
            item_pic: "Samsung.jpg",
            product_name: "Samsung",
            device_model: "Samsung 2",
            screen_replacement: "$55",
            camera_replacement: "$32",
            mice_replacement: "$22",
            speaker_replacement: "$28",
            folder_replacement: "$18",
            glass_replacement: "$42",
            battery_replacement: "$38",
            jack_replacement: "$12",
        },
        {
            brand: "iPhone",
            cId: 3,
            item_pic: "iPhone.jpg",
            product_name: "iPhone",
            device_model: "iPhone S20",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Vivo",
            cId: 4,
            item_pic: "X100Pro.jpg",
            product_name: "Vivo",
            device_model: "Vivo S20",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Oppo",
            cId: 5,
            item_pic: "Oppo.jpg",
            product_name: "Oppo",
            device_model: "Oppo S20",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Asus",
            cId: 6,
            item_pic: "X100Pro.jpg",
            product_name: "Asus",
            device_model: "Asus S20",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Google Pixel",
            cId: 7,
            item_pic: "X100Pro.jpg",
            product_name: "Google Pixel",
            device_model: "Google Pixel",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Lenovo",
            cId: 8,
            item_pic: "X100Pro.jpg",
            product_name: "Lenovo",
            device_model: "Lenovo S",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "MI",
            cId: 9,
            item_pic: "X100Pro.jpg",
            product_name: "MI",
            device_model: "MI 2",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "One Plus",
            cId: 10,
            item_pic: "X100Pro.jpg",
            product_name: "OnePlus",
            device_model: "OnePlus Lite",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Poco",
            cId: 11,
            item_pic: "X100Pro.jpg",
            product_name: "Poco",
            device_model: "Poco a1",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Nothing",
            cId: 12,
            item_pic: "X100Pro.jpg",
            product_name: "Nothing",
            device_model: "Nothing 2a",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },
        {
            brand: "Nokia",
            cId: 13,
            item_pic: "X100Pro.jpg",
            product_name: "Nokia",
            device_model: "Nokia 2",
            screen_replacement: "$65",
            camera_replacement: "$37",
            mice_replacement: "$27",
            speaker_replacement: "$33",
            folder_replacement: "$21",
            glass_replacement: "$48",
            battery_replacement: "$43",
            jack_replacement: "$16",
        },

        // Add more here...
    ];

    // Filter products by brand from URL
    const filteredProducts = allProducts.filter(
        (p) => p.brand.toLowerCase() === brandName.toLowerCase()
    );

    return (
        <div className="container py-5">
            <h2 className="text-center text-primary mb-4">{brandName} Models</h2>
            <div className="row">
                {filteredProducts.map((item) => (
                    <div className="col-md-4 col-lg-3 mb-4 product-card" key={item.cId}>
                        <div
                            className="card h-100 shadow-lg border-0"
                            style={{ backgroundColor: "#1a1a1a", color: "#fff" }}
                        >
                            <img
                                src={getImage(item.item_pic)}
                                className="card-img-top"
                                alt={item.product_name}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{item.product_name}</h5>
                                <p className="mb-2" style={{ fontWeight: "bold", color: "#ff9800" }}>
                                    Model: {item.device_model}
                                </p>
                                <table className="table table-sm table-striped table-dark">
                                    <tbody>
                                        {[
                                            ["Screen Replacement", item.screen_replacement],
                                            ["Camera Replacement", item.camera_replacement],
                                            ["Mice Replacement", item.mice_replacement],
                                            ["Speaker Replacement", item.speaker_replacement],
                                            ["Folder Replacement", item.folder_replacement],
                                            ["Glass Replacement", item.glass_replacement],
                                            ["Battery Replacement", item.battery_replacement],
                                            ["Jack Replacement", item.jack_replacement],
                                        ].map(([label, value], idx) => (
                                            <tr key={idx}>
                                                <td>
                                                    <Link
                                                        to="/register"
                                                        state={{
                                                            product_name: item.product_name,
                                                            device_model: item.device_model,
                                                            problem: `${label}: ${value}`,
                                                        }}
                                                        style={{ color: "#ff9800", textDecoration: "none" }}
                                                    >
                                                        {label}
                                                    </Link>
                                                </td>
                                                <td>{value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BrandDetail;
