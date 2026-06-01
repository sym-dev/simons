import React, { useState } from "react";
import { CiMail } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // Initialize EmailJS - Replace with your actual public key from EmailJS
  React.useEffect(() => {
    emailjs.init("p7EBnP5wUgpkklRJp"); // Your EmailJS public key
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatusMessage("✗ Please fill in all fields.");
      return;
    }

    setLoading(true);
    setStatusMessage("");

    const templateParams = {
      to_email: "kubwasimon@gmail.com",
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      reply_to: formData.email
    };

    try {
      await emailjs.send(
        "service_f3ot8lq", // Your EmailJS service ID
        "template_8iemf36", // Your EmailJS template ID
        templateParams
      );
      setStatusMessage("✓ Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatusMessage(""), 5000);
    } catch (error) {
      console.error("Email send error:", error);
      setStatusMessage("✗ Failed to send message. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact" className="w-full px-6 py-5 border-t border-gray-300">
      <h1 className="text-xl font-bold px-6 mb-4">Get in Touch</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LEFT SECTION */}
        <div className="flex flex-col p-6 justify-between">
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-2">
              <CiMail />
              <a href="mailto:kubwasimon@gmail.com">kubwasimon@gmail.com</a>
            </li>
            <li className="flex items-center gap-2">
              <CiLocationOn /> Nairobi - Kenya (Open to remote)
            </li>
            <li className="flex items-center gap-2">
              <SlCalender /> Response within 24 hours
            </li>
          </ul>

          <ul className="flex items-center gap-4 cursor-pointer mt-4">
            <li className="border p-1.5 rounded-md hover:bg-gray-100 transition">
              <a
                href="https://github.com/sym-dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
              </a>
            </li>
            <li className="border p-1.5 rounded-md hover:bg-gray-100 transition">
              <a
                href="https://wa.me/254791798554"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </li>
            <li className="border p-1.5 rounded-md hover:bg-gray-100 transition">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <CiLinkedin />
              </a>
            </li>
            <li className="border p-1.5 rounded-md hover:bg-gray-100 transition">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <CiTwitter />
              </a>
            </li>
          </ul>

          {/* MAP */}
          <div className="mt-4 rounded-xl overflow-hidden border border-gray-200 h-48 w-full">
            <iframe
              title="location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35853743783!2d36.68238895!3d-1.3028617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* RIGHT SECTION — FORM */}
        <form onSubmit={handleSubmit} className="flex flex-col justify-between border border-gray-200 rounded-xl p-6 bg-white min-h-70">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="mt-1 block w-full border border-gray-300 px-3 py-2 rounded-md shadow-sm bg-[#f5f4ef] focus:outline-none focus:ring-2 focus:ring-blue-100"
                disabled={loading}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="mt-1 block w-full border border-gray-300 px-3 py-2 rounded-lg shadow-sm bg-[#f5f4ef] focus:outline-none focus:ring-2 focus:ring-blue-100"
                disabled={loading}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                className="mt-1 block w-full border border-gray-300 px-3 py-2 rounded-lg shadow-sm bg-[#f5f4ef] focus:outline-none focus:ring-2 focus:ring-blue-100"
                disabled={loading}
              ></textarea>
            </div>

            {/* Status Message */}
            {statusMessage && (
              <div className={`p-3 rounded-lg text-sm font-medium ${
                statusMessage.includes("✓") 
                  ? "bg-green-100 text-green-800" 
                  : "bg-red-100 text-red-800"
              }`}>
                {statusMessage}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full inline-flex items-center justify-center px-6 py-3 border-0 text-base bg-black font-semibold rounded-lg shadow-md text-white hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
