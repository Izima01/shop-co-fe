import ProductBox from "./ui/ProductBox";
import image7 from "../assets/image 7.png";
import image8 from "../assets/image 8.png";
import image9 from "../assets/image 9.png";
import image10 from "../assets/image 10.png";

const newArrivalsArray = [
  {
    image: image7,
    name: "T-SHIRT WITH TAPE DETAILS",
    rating: 4.5,
    price: 120,
  },
  {
    image: image8,
    name: "Skinny Fit Jeans",
    rating: 3.5,
    price: 240,
    discount: 20,
    initalPrice: 260,
  },
  {
    image: image9,
    name: "Checkered Shirt",
    rating: 4,
    price: 180,
  },
  {
    image: image10,
    name: "SLEEVE STRIPED T-SHIRT",
    rating: 4.5,
    price: 130,
    discount: 30,
    initalPrice: 160,
  },
];

const NewArrivals = () => {
  return (
    <section className="bg-white container mx-auto my-16">
      <h2 className="text-center font-sekuya text-5xl font-bold uppercase">
        New Arrivals
      </h2>
      <div className="grid grid-cols-4 gap-6 w-full mt-12">
        {newArrivalsArray.map(
          ({ image, name, rating, price, discount, initalPrice }, index) => (
            <ProductBox
              key={name}
              discount={discount}
              image={image}
              initialPrice={initalPrice}
              name={name}
              rating={rating}
              price={price}
            />
          ),
        )}
        {/* <ProductBox />
        <ProductBox />
        <ProductBox />
        <ProductBox /> */}
      </div>
    </section>
  );
};

export default NewArrivals;
