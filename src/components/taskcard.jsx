import React from "react";

const Cards = () => {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center gap-12 p-10">

       <div
        className="w-[320px] h-120 rounded-[30px] shadow-xl p-5 flex flex-col justify-between text-black bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/swiss-apls-mountains-summer-with-wild-pink-flowers-foreground_70898-5954.jpg')",
        }}
      >

        <div>
          {/* Badge */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1 rounded-full w-fit text-sm">
            <span className="w-2 h-2 bg-lime-400 rounded-full"></span>
            New-Instagram Reels Creator
          </div>

          {/* Text */}
          <div className="mt-6">
            <h1 className="text-3xl font-bold">Craft Your</h1>

            <h2 className="text-2xl italic text-gray-800">
              Imaginary Escape
            </h2>

            <p className="text-sm mt-2 max-w-62.5">
              The leading AI art generation and image editing tool with
              3.5B+ creations.
            </p>
          </div>
        </div>

        {/* Button */}
          <button className="w-full py-3 rounded-xl font-semibold text-black bg-lime-400
shadow-[0_0_25px_white,0_0_40px_white,0_10px_30px_rgba(255,255,255,0.9)]
transition duration-300 hover:scale-105">
  Generate Image
</button>
      </div>

      {/* RIGHT CARD */}
      <div className="w-[320px] h-120 bg-lime-500 rounded-[30px] shadow-xl p-4 text-white flex flex-col justify-between">

  <div className="relative">

    {/* Image */}
    <img
      src="https://media.istockphoto.com/id/514990693/photo/morning-of-summer.jpg?s=170667a&w=0&k=20&c=WIW3HNr2GG_us_pyGfDYrllgkfCOGoIvJVkXzVabTgY="
      className="rounded-2xl h-52.5 w-full object-cover "
    />

    {/* Badge on Image */}
    <div className="absolute top-4 left-4 flex items-center gap-2 bg-white px-3 py-1 rounded-full text-sm text-black shadow">
      <span className="w-2 h-2 bg-lime-400 rounded-full"></span>
      New-Instagram Reels Creator
    </div>

 

          {/* Text */}
          <div className="mt-4">
            <h1 className="text-3xl font-bold">Craft Your</h1>

            <h2 className="text-2xl italic opacity-140">
              Imaginary Escape
            </h2>

            <p className="text-sm mt-2 opacity-90 text-pink-600 font-semibold">
              The leading AI art generation and image editing tool with
              3.5B+ creations.
            </p>
          </div>
        </div>

        {/* Button */}
   <button className="w-full py-3 rounded-xl font-semibold text-black bg-lime-400
shadow-[0_0_25px_white,0_0_40px_white,0_10px_30px_rgba(255,255,255,0.9)]
transition duration-300 hover:scale-105">
  Generate Image
</button>
      </div>

    </div>
  );
};

export default Cards;