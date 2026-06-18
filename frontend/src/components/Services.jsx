import qualityFood from "../assets/images/quality_food.svg";
import superTaste from "../assets/images/super_taste.svg";
import fastDelivery from "../assets/images/fast_delivery.svg";

function Services() {
  return (
    <section id="services" className="w-full bg-white px-8 py-20">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">


        {/* Service 1 */}
        <div className="flex flex-col items-center">

          <img
            src={qualityFood}
            alt="quality food"
            className="w-20 mb-4"
          />

          <h3 className="text-2xl font-bold mb-3">
            Quality Food
          </h3>

          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis repellendus officia qui repellat.
          </p>

        </div>


        {/* Service 2 */}
        <div className="flex flex-col items-center">

          <img
            src={superTaste}
            alt="super taste"
            className="w-20 mb-4"
          />

          <h3 className="text-2xl font-bold mb-3">
            Super Taste
          </h3>

          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing sit amet elit. Sit voluptates quaerat pariatur.
          </p>

        </div>


        {/* Service 3 */}
        <div className="flex flex-col items-center">

          <img
            src={fastDelivery}
            alt="fast delivery"
            className="w-20 mb-4"
          />

          <h3 className="text-2xl font-bold mb-3">
            Fast Delivery
          </h3>

          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis repellendus officia qui repellat.
          </p>

        </div>


      </div>

    </section>
  )
}

export default Services;