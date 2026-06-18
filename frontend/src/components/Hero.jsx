import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.png";
import logo from "../assets/images/logo.svg";
import threeLines from "../assets/images/threelines.svg";

function Hero() {
  return (
    <section id="home" className="w-full px-4 sm:px-8 py-10 bg-gradient-to-r from-[#FFFFFF] to-[#F8E7E6]">

      {/* Mobile Layout (small screens) */}
      <div className="md:hidden flex flex-col items-center w-full px-4 sm:px-6">
        <h1 className="text-6xl sm:text-8xl font-light mb-4 text-center">
          Delicious
        </h1>

        <img
          src={threeLines}
          alt="lines"
          className="w-6 sm:w-10 mb-4"
        />

        <h2 className="text-4xl sm:text-7xl font-light mb-4 text-center">
          Food
        </h2>

        <h2 className="text-4xl sm:text-7xl font-light mb-4 text-center">
          Dishes
        </h2>

        <img
          src={logo}
          alt="logo"
          className="w-20 sm:w-32 mb-8"
        />

        <div className="flex flex-col gap-6 w-full items-center">
          <img
            src={hero1}
            alt="food"
            className="w-36 h-44 sm:w-72 sm:h-80 object-cover rounded-3xl"
          />
          <img
            src={hero2}
            alt="dishes"
            className="w-36 h-44 sm:w-72 sm:h-80 rounded-3xl object-cover"
          />
        </div>
      </div>

      {/* Desktop Layout (md screens and above) */}
      <div className="hidden md:grid grid-cols-2 gap-6 lg:gap-10 items-center">

        {/* Left Section */}
        <div className="flex flex-col items-start w-full px-2 sm:px-6 md:px-4 lg:px-8">

          <h1 className="text-6xl sm:text-8xl md:text-7xl lg:text-9xl font-light mb-0">
            Delicious
          </h1>

          <div className="flex items-center gap-2 sm:gap-6 mt-0 w-full">

            <img
              src={hero1}
              alt="food"
              className="w-28 h-36 sm:w-72 sm:h-80 md:w-40 md:h-48 lg:w-72 lg:h-80 object-cover rounded-3xl mt-6 sm:mt-8"
            />

            <div className="flex flex-col items-start pl-2 sm:pl-12 md:pl-4 lg:pl-16">
              <h2 className="text-2xl sm:text-7xl md:text-5xl lg:text-8xl font-light">
                Food
              </h2>
              <img
                src={logo}
                alt="logo"
                className="w-12 sm:w-32 md:w-16 lg:w-32 mt-2 sm:mt-4"
              />
            </div>

          </div>

        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center md:items-end w-full px-2 sm:px-6 md:px-4 lg:px-8">

          <div className="relative">
            {/* Three Lines Icon */}
            <img
              src={threeLines}
              alt="lines"
              className="absolute -left-8 sm:-left-16 md:-left-6 lg:-left-16 top-10 md:top-16 lg:top-20 w-4 sm:w-10 md:w-5 lg:w-10"
            />

            <img
              src={hero2}
              alt="dishes"
              className="w-28 h-36 sm:w-72 sm:h-80 md:w-40 md:h-48 lg:w-72 lg:h-80 rounded-3xl object-cover"
            />
          </div>

          <h2 className="text-2xl sm:text-7xl md:text-5xl lg:text-8xl font-light mt-6 mr-4 sm:mr-24 md:mr-4 lg:mr-32">
            Dishes
          </h2>

        </div>

      </div>

    </section>
  )
}

export default Hero;