import { useState } from "react";
import reservationImg from "../assets/images/reservation.png";

function Reservation() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:5000/api/reserve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      alert("Reservation submitted successfully!");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        date: "",
        time: ""
      });

    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <section id="reservation" className="w-full flex flex-col md:flex-row">

      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 bg-[#F8F3F8] flex items-center justify-center p-10">

        <img
          src={reservationImg}
          alt="reservation"
          className="w-[80%] rounded-2xl object-cover border-none"
        />

      </div>


      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-10">

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-[0_10px_60px_#E6D6EF]"
        >

          {/* Heading */}
          <h2 className="text-4xl font-bold mb-3">
            Make a Reservation
          </h2>

          <p className="text-gray-600 mb-8">
            Fill in the form below to make a reservation
          </p>


          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Name"
              className="border p-3 rounded-md w-full outline-none"
            />

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="border p-3 rounded-md w-full outline-none"
            />

          </div>


          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="border p-3 rounded-md w-full outline-none"
            />

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="border p-3 rounded-md w-full outline-none"
            />

          </div>


          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="border p-3 rounded-md w-full outline-none"
            />

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="border p-3 rounded-md w-full outline-none"
            />

          </div>


          {/* Button */}
          <button
            type="submit"
            className="flex items-center gap-3 border border-black rounded-full px-6 py-3 hover:bg-black hover:text-white transition"
          >

            <span>Reserve Now</span>

            <span className="bg-black text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">
              →
            </span>

          </button>

        </form>

      </div>

    </section>
  );
}

export default Reservation;