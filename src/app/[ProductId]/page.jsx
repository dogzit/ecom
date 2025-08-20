"use client";

import { useEffect, useState } from "react";
import Footer from "../_component/footer";
import Header from "../_component/header";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { Rating, RatingButton } from "@/components/ui/shadcn-io/rating";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Product from "../_component/page";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const params = useParams();
  const productId = params.ProductId;

  const fetchProduct = async () => {
    const response = await fetch(`https://dummyjson.com/products/${productId}`);
    const data = await response.json();
    setProduct(data);
  };

  const fetchRelatedProducts = async (category) => {
    const response2 = await fetch(
      `https://dummyjson.com/products/category/${category}?limit=4`
    );
    const data2 = await response2.json();

    const filteredProducts = (data2.products || []).filter(
      (p) => p.id !== product.id
    );

    setRelatedProducts(filteredProducts);
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  useEffect(() => {
    if (product?.category) {
      fetchRelatedProducts(product.category);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div>
      <Header />
      <button
        onClick={router.back}
        className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow hover:bg-gray-100 hover:scale-105 transition-transform text-black font-semibold ml-[40px] mt-[20px]"
      >
        {"<- Back"}
      </button>
      <div className="ml-[40px] mt-[50px] mb-[50px]">
        <a
          href="http://localhost:3000/"
          className="text-gray-600 hover:text-black"
        >
          home
        </a>{" "}
        {"/"}{" "}
        <a
          href="http://localhost:3000/products"
          className="text-gray-600 hover:text-black"
        >
          products
        </a>{" "}
        {"/"} <b>{product.title}</b>
      </div>

      <div className="flex justify-center mb-30">
        <div className="flex gap-20 h-[750px] w-[1600px] ">
          <div className="border rounded-4xl bg-gray-100">
            <img src={product.images[0]} alt={product.title} />
          </div>
          <div className="flex flex-col gap-[30px]">
            <div className="text-3xl font-bold">{product.title}</div>
            <div className="flex items-center gap-3">
              <Rating defaultValue={product?.rating}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <RatingButton key={index} />
                ))}
              </Rating>

              <b>{product.rating?.toFixed(1)}</b>
              <span>Brand: {product.brand}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-[30px] font-bold">${product.price}</span>
              <span className="text-[#016630] border border-green-600 bg-[#dbfbe6] rounded-2xl text-[12px] h-[32px] items-center justify-center flex">
                {Math.floor(product.discountPercentage)}% OFF
              </span>
            </div>
            <div>{product.description}</div>
            <div>
              Available:{" "}
              <span className="text-green-600 ml-1">
                {product.availabilityStatus} {"("}
                {product.stock}
                {")"}
              </span>
            </div>
            <div className="font-bold">Quantity</div>
            <Select>
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="1" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>
                    {i + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-5">
              <Button className="w-100 h-[40px] hover:cursor-pointer">
                Add to Cart
              </Button>
              <Button
                className="w-100 h-[40px] hover:cursor-pointer"
                variant="outline"
              >
                Add to Wish List
              </Button>
            </div>
            <div className="pt-4 space-y-3 border-t">
              <div className="flex items-start gap-2 flex-col">
                <p className="font-medium">Free Shipping</p>
                <p className="text-sm text-muted-foreground">
                  Free standard shipping on orders over $50
                </p>
              </div>
              <div className="flex items-start gap-2 flex-col">
                <p className="font-medium">30-Day Returns</p>
                <p className="text-sm text-muted-foreground">
                  Shop with confidence with our 30-day return policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-20 flex flex-col relative">
        <b className="text-2xl ml-100 mb-10">Related Products</b>
        <div className="flex flex-wrap gap-5 justify-center">
          {relatedProducts.map((p) => (
            <Card
              key={p.id}
              className="w-[354px] h-[578px] hover:cursor-pointer hover:shadow-2xl"
              onClick={() => {
                router.push(`${p.id}`);
              }}
            >
              <Product
                ProductUrl={p.images[0]}
                title={p.title}
                category={p.category}
                price={p.price}
              />
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Page;
