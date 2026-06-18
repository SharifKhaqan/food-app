import { useState } from "react";
import dinner1 from "../assets/images/dinner1.jpeg";
import dinner2 from "../assets/images/dinner2.png";
import breakfast1 from "../assets/images/breakfast1.png";
import dinner3 from "../assets/images/dinner3.png";
import lunch1 from "../assets/images/lunch1.png";
import dinner4 from "../assets/images/dinner4.png";
import dinner5 from "../assets/images/dinner5.png";
import whoweare from "../assets/images/whoweare.png";

function PopularDishes() {
  const [quantities, setQuantities] = useState({
    0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1
  });

  const dishes = [
    {
      id: 0,
      image: dinner1,
      category: "DINNER",
      name: "ROASTED LAMB RUMP",
      description: "Succulent lamb rump, perfectly roasted with herbs and spices.",
      price: "$18.99"
    },
    {
      id: 1,
      image: dinner2,
      category: "DINNER",
      name: "CITRUS CURED SALMON",
      description: "Fresh salmon cured with citrus flavors for a unique taste.",
      price: "$22.99"
    },
    {
      id: 2,
      image: breakfast1,
      category: "BREAKFAST",
      name: "PAN SEARED SEA BASS",
      description: "Delicate sea bass pan-seared to perfection with butter.",
      price: "$19.99"
    },
    {
      id: 3,
      image: dinner3,
      category: "DINNER",
      name: "STUFFED STRAWBERRY BEEF BURGER",
      description: "Gourmet beef burger with fresh strawberry filling.",
      price: "$16.99"
    },
    {
      id: 4,
      image: lunch1,
      category: "LUNCH",
      name: "MEALS",
      description: "Assorted fresh meals with seasonal vegetables.",
      price: "$14.99"
    },
    {
      id: 5,
      image: dinner4,
      category: "DINNER",
      name: "MUSSELS SOUP",
      description: "Rich and creamy mussel soup with white wine sauce.",
      price: "$15.99"
    },
    {
      id: 6,
      image: dinner5,
      category: "DINNER",
      name: "ITALIAN SPAGHETTI",
      description: "Authentic Italian spaghetti with rich tomato sauce.",
      price: "$13.99"
    },
    {
      id: 7,
      image: dinner4,
      category: "DINNER",
      name: "GRILLED FISH",
      description: "Perfectly grilled fish with lemon and herbs.",
      price: "$20.99"
    }
  ];

  const incrementQuantity = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  const decrementQuantity = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1
    }));
  };

  const handleAddToCart = (dish) => {
    console.log(`Added ${quantities[dish.id]} of ${dish.name} to cart`);
    alert(`${quantities[dish.id]} x ${dish.name} added to cart!`);
  };

  return (
    <section className="w-full bg-white px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 lg:py-20">

      {/* Title */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-center mb-4 sm:mb-6">
        POPULAR DISHES
      </h2>

      {/* Description */}
      <p className="text-center text-gray-600 max-w-4xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-2 sm:px-0">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, tenetur, harum quos voluptatibus nihil facilis laborum commodi laudantium molestiae neque sint, quas ullam vel autem nostrum recusandae rem. Quis provident delectus facere, laborum eligendi atque officiis, est ipsam a maiores vel nobis doloribus distinctio, aliquam repudiandae placeat iste totam velit!
      </p>

      {/* Dishes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 max-w-7xl mx-auto">
        {dishes.map((dish) => (
          <div key={dish.id} className="bg-white rounded-2xl sm:rounded-[28px] shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
            {/* Image Container */}
            <div className="relative w-full overflow-hidden aspect-[4/3]">
              <img 
                src={dish.image} 
                alt={dish.name}
                className="w-full h-full object-cover rounded-t-2xl sm:rounded-t-[28px] transition duration-300 hover:scale-105"
              />
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-black/70 text-white text-[10px] sm:text-[11px] lg:text-xs px-2.5 sm:px-3 py-1 rounded-full tracking-[0.04em] uppercase">
                {dish.category}
              </span>
            </div>

            {/* Content Container */}
            <div className="p-4 sm:p-5 flex flex-col flex-1">
              {/* Fixed height text block to align prices across row */}
              <div className="mb-3 sm:mb-4 flex flex-col justify-start" style={{ minHeight: 'clamp(5rem, 6vw, 6.5rem)' }}>
                {/* Dish Name */}
                <h3 className="font-semibold text-base sm:text-lg lg:text-xl mb-1.5 sm:mb-2 text-gray-900 leading-tight line-clamp-2">
                  {dish.name}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
              </div>

              {/* Price - Always at same position */}
              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                {dish.price}
              </p>

              <div className="mt-auto">
                {/* Quantity Controls */}
                <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4 bg-gray-100 rounded-xl sm:rounded-2xl p-1.5 sm:p-2">
                  <button
                    onClick={() => decrementQuantity(dish.id)}
                    className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-white border border-gray-300 rounded-lg sm:rounded-xl hover:bg-gray-200 transition active:scale-95"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="min-w-[28px] sm:min-w-[32px] text-center font-semibold text-gray-800 text-sm sm:text-base">
                    {quantities[dish.id]}
                  </span>
                  <button
                    onClick={() => incrementQuantity(dish.id)}
                    className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-white border border-gray-300 rounded-lg sm:rounded-xl hover:bg-gray-200 transition active:scale-95"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(dish)}
                  className="w-full bg-black text-white font-semibold py-2.5 sm:py-3 rounded-xl sm:rounded-2xl hover:bg-gray-900 transition duration-300 flex items-center justify-center gap-2 text-sm sm:text-base active:scale-[0.98]"
                >
                  <span>🛒</span>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Who We Are Stats Section */}
      <div className="mt-12 sm:mt-16 lg:mt-20 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-12 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Left Stats Column */}
        <div className="flex flex-row md:flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-16 w-full md:w-auto justify-center">
          <div className="text-center flex-1 md:flex-none">
            <p className="text-4xl sm:text-5xl md:text-6xl font-bold">14</p>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 mt-1">Restaurant</p>
          </div>

          <div className="text-center flex-1 md:flex-none">
            <p className="text-4xl sm:text-5xl md:text-6xl font-bold">20</p>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 mt-1">Chef In Kitchen</p>
          </div>
        </div>

        {/* Center Image */}
        <div className="w-full md:w-auto flex justify-center order-first md:order-none my-4 md:my-0">
          <img
            src={whoweare}
            alt="who we are"
            className="w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[470px] lg:w-[500px] lg:h-[600px] xl:w-[560px] xl:h-[700px] object-cover rounded-2xl sm:rounded-3xl"
          />
        </div>

        {/* Right Stats Column */}
        <div className="flex flex-row md:flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-16 w-full md:w-auto justify-center">
          <div className="text-center flex-1 md:flex-none">
            <p className="text-4xl sm:text-5xl md:text-6xl font-bold">08</p>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 mt-1">Years Of Experience</p>
          </div>

          <div className="text-center flex-1 md:flex-none">
            <p className="text-4xl sm:text-5xl md:text-6xl font-bold">200</p>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 mt-1">Food Dishes</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PopularDishes;