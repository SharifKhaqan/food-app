import aboutImg from "../assets/images/About.png";

function About() {
  return (
    <section id="about" className="w-full bg-[#F9FBF2] px-8 py-20">

      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">


        {/* Left Side */}
        <div>

          <h2 className="text-5xl font-bold mb-6">
            About Us
          </h2>


          <p className="text-xl font-semibold mb-4">
            The only thing we're serious about is our food.
          </p>


          <p className="text-gray-700 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, tenetur, harum quos voluptatibus nihil facilis laborum commodi laudantium molestiae neque sint, quas ullam vel autem nostrum recusandae rem. Quis provident delectus facere, laborum eligendi atque officiis, est ipsam a maiores vel nobis doloribus distinctio, aliquam repudiandae placeat iste totam velit!
          </p>


          {/* Button */}
          <button className="group flex items-center gap-3 border border-black bg-white text-black rounded-full px-6 py-3 hover:bg-black hover:text-white transition cursor-pointer">

            <span>Explore Menu</span>

            {/* Arrow Icon */}
            <span className="bg-black text-white group-hover:bg-white group-hover:text-black rounded-full w-6 h-6 flex items-center justify-center text-sm transition duration-300">
              →
            </span>

          </button>

        </div>


        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src={aboutImg}
            alt="about"
            className="w-full max-w-[550px] rounded-2xl object-cover"
          />

        </div>

      </div>

    </section>
  )
}

export default About;