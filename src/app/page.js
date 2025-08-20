"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import Product from "./_component/page";
import Footer from "./_component/footer";
import Header from "./_component/header";

const Page = () => {
  const [products, setProducts] = useState([]);
  const fetchData = async () => {
    const response = await fetch(
      "https://dummyjson.com/products?limit=4&skip=0",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setProducts(data.products);
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Header />
      <div className="items-center text-center text-4xl mt-9">
        <b>Featured Products</b>
      </div>
      <div className="items-center text-center text-2xl text-gray-500 mt-10">
        Check out our most popular items that customers love.
      </div>
      <div className="flex justify-center items-center gap-10 flex-col mt-15">
        <div className="flex gap-10 justify-center mt-6 ">
          {products?.map((product) => (
            <a href={product.id}>
              <Card
                key={product.id}
                className="w-[354px] h-[578px] hover:cursor-pointer hover:shadow-2xl"
              >
                <Product
                  key={product.cca3}
                  ProductUrl={product.images}
                  title={product.title}
                  category={product.category}
                  price={product.price}
                />
              </Card>{" "}
            </a>
          ))}
        </div>
        <a href="products">
          <Button className="w-fit hover:cursor-pointer mt-5">
            View All Products
          </Button>
        </a>
        <Footer />
      </div>
    </div>
  );
};
export default Page;
