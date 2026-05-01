import versace from "../assets/versace.png";
import gucci from "../assets/gucci.png";
import prada from "../assets/prada.png";
import zara from "../assets/zara.png";
import calvin from "../assets/calvin.png";

const Brands = () => {
  return (
    <section className="bg-black py-10">
      <div className="container mx-auto flex justify-between items-center">
        <img src={versace} alt="" />
        <img src={zara} alt="" />
        <img src={gucci} alt="" />
        <img src={prada} alt="" />
        <img src={calvin} alt="" />
      </div>
    </section>
  );
};

export default Brands;
