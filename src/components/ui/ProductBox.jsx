import StarRating from "./StarRating";

const ProductBox = ({ image, name, rating, price, discount, initialPrice }) => {
  return (
    <article>
      <div className="h-72 bg-[#F0EEED] rounded-xl overflow-hidden flex items-center justify-center p-2 mb-3">
        <img src={image} alt="Product" />
      </div>
      <h4 className="text-lg font-bold">{name}</h4>

      <StarRating rating={rating} showLabel={true} />
      <div className="flex gap-2.5">
        <h6 className="text-2xl font-bold">${price}</h6>
        {initialPrice && (
          <p className="text-2xl text-black/40 line-through">${initialPrice}</p>
        )}
        {discount && (
          <span className="font-medium text-[#ff3333] text-xs leading-4.5 py-1.5 px-3.5 bg-[#ff3333]/10 rounded-full">
            {discount ? `-${discount}%` : null}
          </span>
        )}
      </div>
    </article>
  );
};

export default ProductBox;
