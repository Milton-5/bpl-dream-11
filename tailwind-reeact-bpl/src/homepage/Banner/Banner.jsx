const Banner = () => {
  return (
    <div className="min-h-[60vh] bg-linear-to-r from-purple-500 to-pink-500 flex flex-col items-center justify-center text-center px-4 container mx-auto">
      <h1 className="text-5xl font-bold text-white">
        Build Your Dream Cricket Team
      </h1>

      <h2 className="text-3xl font-semibold text-black-500 mt-3">
        Choose Your Favorite Players
      </h2>

      <p className="text-lg text-black mt-2">
        Explore talented players from around the world.
      </p>

      <p className="text-base text-white/90 mt-1">
        Check player ratings, compare prices, and create your winning squad!
      </p>
    </div>
  );
};

export default Banner;