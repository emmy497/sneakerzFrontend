import { useParams } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../Component/contexts/CartContext";
import api from "../assets/api";
import ProductSkelentonCard from "../Component/ProductSkelentonCard";

function SingleProduct() {
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { id } = useParams();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        setMainImage(res.data.images?.[0] || "");
      } catch (err) {
        console.error("Failed to load product", err);
      }
    };

    if (id) getProduct();
  }, [id]);

  const handleClick = () => {
    if (!product) return;
    addToCart(product, quantity);
    setQuantity(1);
  };

  if (!product) return <ProductSkelentonCard />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* IMAGE SECTION */}
      <div>
        <div className="w-full">
          <div className="aspect-square sm:aspect-[4/3] lg:aspect-square overflow-hidden rounded-xl">
            <img
              src={mainImage}
              alt={product?.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* THUMBNAILS */}
        <div className="flex gap-3 mt-4 justify-center flex-wrap">
          {product?.images?.map((image, index) => (
            <img
              key={index}
              className={`w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg cursor-pointer border-2 transition ${
                mainImage === image
                  ? "border-[#ff7d1a] scale-105"
                  : "border-transparent"
              }`}
              src={image}
              onClick={() => setMainImage(image)}
              alt=""
            />
          ))}
        </div>
      </div>

      {/* DETAILS SECTION */}
      <div className="lg:mt-[10%]">
        <p className="text-[#ff7d1a] uppercase text-xs sm:text-sm font-bold tracking-widest">
          {product?.brand}
        </p>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 sm:mt-4">
          {product?.name}
        </h1>

        <p className="text-gray-500 mt-4 sm:mt-6 text-sm sm:text-base">
          {product?.description}
        </p>

        {/* PRICE */}
        <div className="mt-6 flex items-center justify-between sm:block">
          <div className="flex items-center gap-4">
            <span className="text-2xl sm:text-3xl font-bold">
              ${product?.price}
            </span>
            <span className="bg-black text-white text-xs sm:text-sm px-2 py-1 rounded-md">
              50%
            </span>
          </div>

          <p className="text-gray-400 line-through text-sm sm:mt-2">
            ${product?.price}
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-6 sm:mt-8 flex flex-col lg:flex-row gap-4">
          {/* QUANTITY */}
          <div className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-xl w-full lg:w-40">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="text-orange-500 text-xl font-bold cursor-pointer"
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="text-orange-500 text-xl font-bold cursor-pointer"
            >
              +
            </button>
          </div>

          {/* ADD TO CART */}
          <button
            onClick={handleClick}
            className="w-full lg:flex-1 bg-orange-500 py-3 rounded-xl font-bold flex items-center justify-center gap-3 shadow-md hover:shadow-xl transition duration-300 text-white"
          >
            <img
              src="/images/icon-cart.svg"
              className="w-5  brightness-0 invert cursor-pointer"
              alt=""
            />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
