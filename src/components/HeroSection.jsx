import backgroundImage from "../assets/hero background.png";
import star from "../assets/hero star.png";

const HeroSection = () => {
  return (
    <section className="bg-[#f2f0f1] h-[81vh] relative">
      <div className="container mx-auto h-full">
        <div className="h-full w-1/2 z-10 relative">
          <h1 className="text-[56px] font-sekuya font-bold leading-14 pt-24">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>
          <p className="py-8 pr-8 text-black/60">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button className="rounded-full bg-black text-white py-4 w-1/3 text-base font-medium mb-12">
            Shop Now
          </button>
          <div className="w-full flex justify-between items-center relative">
            <div>
              <h3 className="text-4xl font-bold">200+</h3>
              <p className="text-black/60">International Brands</p>
            </div>
            <div className="border-x border-gray-300 px-[5%]">
              <h3 className="text-4xl font-bold">2,000+</h3>
              <p className="text-black/60">High-Quality Products</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold">30,000+</h3>
              <p className="text-black/60">Happy Customers</p>
            </div>
          </div>
        </div>

        <img
          src={backgroundImage}
          className="absolute inset-0 w-full h-full"
          alt=""
        />
        <img src={star} className="absolute top-1/8 right-[10%]" alt="" />
        <img src={star} className="absolute top-1/2 right-[42%] scale-50" alt="" />
      </div>
    </section>
  );
};

export default HeroSection;
