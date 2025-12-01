import React, { useState } from "react";
import { DatePicker } from "antd";

const ContactForm: React.FC = () => {
    const [selectedDate, setSelectedDate] = useState(null);

    // Form State
    const [form, setForm] = useState({
        organization: "",
        name: "",
        email: "",
        phone: "",
    });

    // Errors
    const [errors, setErrors] = useState<any>({});

    // Handle input change
    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Validation
    const validate = () => {
        const newErrors: any = {};

        if (!form.organization.trim()) newErrors.organization = "Organization is required";
        if (!form.name.trim()) newErrors.name = "Name is required";

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Enter a valid email";
        }

        if (!form.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^\d+$/.test(form.phone)) {
            newErrors.phone = "Phone must contain only numbers";
        } else if (form.phone.length < 7) {
            newErrors.phone = "Phone number is too short";
        }

        if (!selectedDate) newErrors.date = "Please select a date";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Submit
    const handleSubmit = (e: any) => {
        e.preventDefault();

        if (!validate()) return;

        alert("Form submitted successfully!");
    };

    return (
        <section
            id="contact-us"
            className="w-full bg-[#e2e8f0] py-12 pb-16 flex justify-center"
        >
            <div className="w-full max-w-xl text-center px-6">
                {/* Header */}
                <h2 className="text-4xl font-extrabold text-gray-900">
                    Contact <span className="text-sky-600">Us</span>
                </h2>
                <p className="text-gray-500 mt-2">* All fields are required</p>

                <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
                    {/* Organization */}
                    <div>
                        <input
                            type="text"
                            name="organization"
                            placeholder="Organization"
                            value={form.organization}
                            onChange={handleChange}
                            className={`
                                 w-full px-4 py-3 rounded-xl bg-white placeholder:text-gray-300 
                                focus:outline-none focus:ring-1 border${errors.organization ? "border-red-300 focus:ring-red-300" : "border-sky-100 focus:ring-sky-500"}`}
                        />
                        {errors.organization && (
                            <p className="text-red-300 text-left text-sm mt-1">{errors.organization}</p>
                        )}
                    </div>

                    {/* Name */}
                    <div>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={form.name}
                            onChange={handleChange}
                            className={`
                                      w-full px-4 py-3 rounded-xl bg-white placeholder:text-gray-300 focus:outline-none focus:ring-1 border ${errors.name ? "border-red-300 focus:ring-red-300" : "border-sky-100 focus:ring-sky-500"}`}
                        />
                        {errors.name && <p className="text-red-300 text-left text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className={`
                                     w-full px-4 py-3 rounded-xl bg-white placeholder:text-gray-300  focus:outline-none focus:ring-1  border ${errors.email ? "border-red-300 focus:ring-red-300" : "border-sky-100 focus:ring-sky-500"} `}
                        />
                        {errors.email && <p className="text-red-300 text-left text-sm mt-1">{errors.email}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                            className={`
                                      w-full px-4 py-3 rounded-xl bg-white placeholder:text-gray-300 focus:outline-none focus:ring-1  border ${errors.phone ? "border-red-300 focus:ring-red-300" : "border-sky-100 focus:ring-sky-500"} `}
                        />
                        {errors.phone && <p className="text-red-300 text-left text-sm mt-1">{errors.phone}</p>}
                    </div>

                    {/* Date Picker */}
                    <div>
                        <DatePicker
                            value={selectedDate}
                            onChange={(date) => setSelectedDate(date)}
                            placeholder="YYYY-MM-DD"
                            format="YYYY-MM-DD"
                            size="large"
                            className={`w-full py-3 rounded-xl bg-white placeholder:text-gray-300 border  ${errors.date ? "border-red-300!" : "border-gray-200 focus:ring-1 focus:ring-sky-500"} `}
                        />
                        {errors.date && <p className="text-red-300 text-left text-sm mt-1">{errors.date}</p>}
                    </div>

                    {/* Submit Button (left aligned) */}
                    <button
                        type="submit"
                        className="px-8 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl transition mt-3"
                    >
                        Request a Demo
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
