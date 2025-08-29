import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Style/RegistrationForm.css";

const RegistrationForm = () => {
    const location = useLocation();
    const productDetails = location.state || {};

    const [formData, setFormData] = useState({
        CustName: "",
        contact: "",
        email: "",
        userDevice: productDetails.product_name || "",
        model: productDetails.device_model || "",
        problem: productDetails.problem || "",
        city: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
    };

    return (
        <div id="regform">
            <form onSubmit={handleSubmit}>
                <h3 className="form-title">
                    Get ready, We'll be contacting you shortly!
                </h3>

                <table>
                    <tbody>
                        <tr>
                            <td><label>Name</label></td>
                            <td>
                                <input
                                    type="text"
                                    name="CustName"
                                    value={formData.CustName}
                                    onChange={handleChange}
                                    placeholder="Enter Your Name"
                                    required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td><label>Contact</label></td>
                            <td>
                                <input
                                    type="number"
                                    name="contact"
                                    value={formData.contact}
                                    onChange={handleChange}
                                    placeholder="Enter Your Contact"
                                    required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td><label>Email</label></td>
                            <td>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter Your Email"
                                    required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td><label>Device</label></td>
                            <td>
                                <input
                                    type="text"
                                    name="userDevice"
                                    value={formData.userDevice}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </td>
                        </tr>
                        <tr>
                            <td><label>Device Model</label></td>
                            <td>
                                <input
                                    type="text"
                                    name="model"
                                    value={formData.model}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </td>
                        </tr>
                        <tr>
                            <td><label>Problem</label></td>
                            <td>
                                <input
                                    type="text"
                                    name="problem"
                                    value={formData.problem}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </td>
                        </tr>
                        <tr>
                            <td><label>City</label></td>
                            <td>
                                <select name="city" value={formData.city} onChange={handleChange}>
                                    <option value="">Choose Your City</option>
                                    <option value="Ghaziabad">Ghaziabad</option>
                                    <option value="Meerut">Meerut</option>
                                    <option value="Modinagar">Modinagar</option>
                                    <option value="Hapur">Hapur</option>
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td colSpan="2" style={{ textAlign: "center" }}>
                                <input type="submit" value="Submit" className="regsub" />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>
    );
};

export default RegistrationForm;
