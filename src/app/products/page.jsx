"use client";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import Product from "../_component/page";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Footer from "../_component/footer";
import Header from "../_component/header";
const Page = () => {
  const PAGESIZE = 12;
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const router = useRouter();
  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  useEffect(() => {
    setCurrentPage(1);
  }, [inputValue]);
  const fetchData = async () => {
    let skip = 0;
    if (currentPage > 1) {
      skip = PAGESIZE * (currentPage - 1);
    }
    let url = `https://dummyjson.com/products?limit=${PAGESIZE}&skip=${skip}`;
    if (inputValue !== "") {
      url = `https://dummyjson.com/products/search?q=${inputValue}&limit=${PAGESIZE}&skip=${skip}`;
    }
    const response = await fetch(url);
    const data = await response.json();
    setProducts(data.products);
    setTotal(data.total);
  };

  const TotalPage = Array.from(
    { length: Math.ceil(total / 12) },
    (_, i) => i + 1
  );

  useEffect(() => {
    fetchData();
  }, [currentPage, inputValue]);

  return (
    <div>
      <Header />

      <button
        onClick={router.back}
        className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow hover:bg-gray-100 hover:scale-105 transition-transform text-black font-semibold ml-[40px] mt-[20px]"
      >
        {"<- Back"}
      </button>

      <div className=" sticky top-20  ml-[40px]">
        <Input
          placeholder="Search products..."
          className="w-[300px] h-[40px] bg-white"
          value={inputValue}
          onChange={handleChange}
        />
      </div>
      <div className="flex justify-center">
        <div className="grid grid-cols-4 gap-6 mt-6   ">
          {products?.map((product) => (
            <Card
              key={product.id}
              className="w-[354px] h-[578px] hover:cursor-pointer hover:shadow-2xl"
              onClick={() => {
                router.push(`${product.id}`);
              }}
            >
              <Product
                ProductUrl={product.images[0]}
                title={product.title}
                category={product.category}
                price={product.price}
              />
            </Card>
          ))}
        </div>
      </div>
      <div className="flex gap-2 mt-20 justify-center mb-10">
        <Button
          disabled={currentPage <= 1}
          className="hover:cursor-pointer hover:bg-gray-600 hover:text-white "
          variant="secondary"
          onClick={() => {
            router.push(`?page=${currentPage - 1}`);
            setCurrentPage(currentPage - 1);
          }}
        >
          {"<"}
        </Button>
        {TotalPage.map((num) => {
          return (
            <div key={num + 1}>
              <div className="" key={num}>
                <Button
                  onClick={() => {
                    router.push(`?page=${num}`);
                    setCurrentPage(num);
                  }}
                  variant="secondary"
                  className={`hover:cursor-pointer hover:bg-gray-600 hover:text-white ${
                    currentPage === num ? "bg-gray-600 text-white" : ""
                  }`}
                >
                  {num}
                </Button>
              </div>
            </div>
          );
        })}
        <Button
          disabled={currentPage >= TotalPage.length}
          className="hover:cursor-pointer hover:bg-gray-600 hover:text-white "
          variant="secondary"
          onClick={() => {
            router.push(`?page=${currentPage + 1}`);
            setCurrentPage(currentPage + 1);
          }}
        >
          {">"}
        </Button>
      </div>
      <div className="text-gray-500 flex justify-center mb-10">
        Showing {products[0]?.id} to {products[products.length - 1]?.id} of{" "}
        {total} products.
      </div>
      <Footer />
    </div>
  );
};
export default Page;
