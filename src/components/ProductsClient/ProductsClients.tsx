"use client";

import { useEffect, useMemo, useState } from "react";
import { ProductModel } from "../../models/product-model";
import { Card } from "../../components/Card/Card";

import { Swiper, SwiperSlide } from "swiper/react";

interface ProductProps {
  isSlide?: boolean;
  isTrending?: boolean;
  isNormal?: boolean;
}

export default function ProductsClient({isSlide, isTrending, isNormal}: ProductProps) {
  const [products, setProducts] = useState<ProductModel[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      console.log("chamando api")
      try {
        const response = await fetch("http://localhost:3000/api/products");
        const data: ProductModel[] = await response.json();
        setProducts(data)
      } catch(err) {
        console.log("erro ao buscar produto: ", err)
      }
    }

    fetchProducts()
  }, []);

  const filteredProducts = useMemo(() => {
    if (isTrending) {
      return products.filter((p) => p.trending === true);
    }

    return products;

  }, [isTrending, products]);

  if (filteredProducts.length === 0) {
    return <p className="text-center text-white mt-10">Carregando produtos...</p>;
  }


  return (
    <div className="w-full flex justify-center items-center">
      {isSlide ? (
        // 🌀 MODO SLIDE
        <Swiper
        
          spaceBetween={10}
          slidesPerView={1}
          loop
          autoplay
          breakpoints={{
            440: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            1024: { slidesPerView: 5 },
          }}
        >
          {products.map((p) => (
            <SwiperSlide key={p.id}>
              <Card
                picture={p.img}
                title={p.name}
                subtitle={`$ ${p.price}`}
                buttonTitle="add to cart"
                classes="flex flex-col justify-center items-center gap-[0.5rem]"
                normal={isNormal}
              />
            </SwiperSlide>
          ))}
          
        </Swiper>
      ) : (
        // 🧱 MODO NORMAL (sem slide)
        
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-[5rem] p-6 justify-center items-center">
          {filteredProducts.map((p) => (
            <Card
              key={p.id}
              picture={p.img}
              title={p.name}
              subtitle={`$ ${p.price}`}
              buttonTitle="add to cart"
              classes="flex flex-col justify-center items-center gap-[0.5rem]"
              normal={isNormal}
            />
          ))}
        </div>
      )}

    </div>
  );
}
