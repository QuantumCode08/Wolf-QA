import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { HelperComponent } from "../components/help";

type Rating = {
  rate: number;
  count: number;
};

type Product = {
  category: string;
  description: string;
  id: number;
  image: string;
  price: number;
  rating: Rating;
  title: string;
};

export default function ProductRoute() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) {
      setError("Product ID not found");
      return;
    }

    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const productData = await response.json();
        setProduct(productData);
      } catch (error) {
        setError("Failed to fetch product data");
        console.log("oooopppsss", error);
      }
    };

    fetchProduct();
  }, [productId]);

  if (error) {
    return <h1 className="text-5xl m-5 ">{error}</h1>;
  }

  if (!product) {
    return <h1 className="text-5xl m-5 ">Loading...</h1>;
  }

  return (
    <>
      {HelperComponent(
        <>
          <p>In this page you'll have random data from an external API.</p>
          <p>
            You can see the id of the product in the address bar. What we want
            you to do is to grab that product's information and, using the API, 
            check if the data is correctly displayed.
          </p>
          <p>
            You'll find the endpoint you need to use here:{" "}
            <a
              href="https://fakestoreapi.com/docs"
              className="underline cursor-pointer hover:text-cyan-400"
              target="_blank"
              rel="noreferrer"
            >
              https://fakestoreapi.com/docs
            </a>
          </p>
        </>
      , false)}
      <div className="mx-auto my-4 flex flex-col w-full md:w-10/12 xl:w-1/2 rounded-lg bg-white px-8 py-5 shadow-lg">
        <div className="flex flex-col sm:flex-row text-2xl font-semibold gap-4" data-testid="title-and-price">
          <h1 className="flex-grow">{product.title}</h1>
          <div className="price">
            {new Intl.NumberFormat("de-DE", {
              style: "currency",
              currency: "EUR",
            }).format(product.price)}
          </div>
        </div>

        <img
          src={product.image}
          alt={product.description}
          className="my-32 w-[400px] self-center"
        />

        <div className="flex flex-col xs:flex-row justify-between font-semibold">
          <div className="rounded bg-black px-2 py-1 text-lg text-white self-start" data-testid='category'>
            {product.category}
          </div>
          <div className="mt-2 xs:self-center xs:my-0" data-testid="reviews">
            <span>{product.rating.rate}</span> ⭐ <span>({product.rating.count})</span>
          </div>
        </div>

        <div className="my-4 px-2">{product.description}</div>
      </div>
    </>
  );
}
