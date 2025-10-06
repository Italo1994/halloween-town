"use client"

import { CustomImage } from "components/Image/Image";

import banner from '../../public/assets/banner_halloween3.png'
import pumpkin from '../../public/assets/pumpkin.png'
import { Card } from "components/Card/Card";

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css';
import { Button } from "components/Button/Button";

const dataTrending = [
  {
    src: "/assets/costume1.png",
    title: "costume pumpkin",
    price: "$ 120.00"
  },
  {
    src: "/assets/costume2.png",
    title: "costume zebra",
    price: "$ 110.00"
  },
  {
    src: "/assets/costume3.png",
    title: "costume esqueleto",
    price: "$ 150.00"
  },
]

const dataHouses = [
  {
    src: "/assets/house3.png",
    title: "costume pumpkin",
    price: "$ 120.00"
  },
  {
    src: "/assets/house2.png",
    title: "costume zebra",
    price: "$ 110.00"
  },
  {
    src: "/assets/house4.png",
    title: "costume zebra",
    price: "$ 110.00"
  },
]


const dataProducts = [
  {
    src: "/assets/costume1.png",
    title: "costume pumpkin",
    price: "$ 120.00"
  },
  {
    src: "/assets/costume2.png",
    title: "costume zebra",
    price: "$ 110.00"
  },
  {
    src: "/assets/costume3.png",
    title: "costume esqueleto",
    price: "$ 150.00"
  },
  {
    src: "/assets/costume4.png",
    title: "costume hocus pocus",
    price: "$ 105.00"
  },

  {
    src: "/assets/costume1.png",
    title: "costume pumpkin",
    price: "$ 120.00"
  },
  {
    src: "/assets/costume2.png",
    title: "costume zebra",
    price: "$ 110.00"
  },
  {
    src: "/assets/costume3.png",
    title: "costume esqueleto",
    price: "$ 150.00"
  },
  {
    src: "/assets/costume4.png",
    title: "costume hocus pocus",
    price: "$ 105.00"
  }
]

export default function Page() {
  return(
    <div className="min-h-screen bg-[#2e0b44] flex flex-col">
      <div className="relative w-full h-screen relative flex items-center justify-center">
        <CustomImage source={banner} alt="" className="w-full relative" filler={true} />

        <div className="absolute self-start mt-[25] w-full">
          <ul className="flex justify-center gap-[15] text-[14px] sm:text-[14px] md:text-[17px] md:gap-[95] sm:gap-[25]">
            <li>
              <a href="#" >Home</a>
            </li>
            <li>
              <a href="#trendings" >Trending</a>
            </li>
            <li>
              <a href="#products" >Products</a>
            </li>
            <li>
              <a href="#events" >Events</a>
            </li>
          </ul>
        </div>

        <div className="absolute flex flex-col items-center justify-center w-full mb-[90] gap-[1rem]">
          <h1  className="text-[50px] sm:text-[4rem] font-bold font-creepster tracking-widest">Halloween</h1>

          <Button title="Products on sale" classes="bg-[#e26d08] text-[#fff] p-[1.5rem] rounded-md font-bold cursor-pointer transition-all animate-bounce" />
        </div>

        <div className="absolute self-end">
          <CustomImage className="w-[250px] md:w-[320px]" source={pumpkin} alt="" />
        </div>

      </div>

      <div id="trendings" className="min-h-screen w-full flex flex-col  gap-[4rem]">
        <h1 className="self-center sm:text-[2.5rem] mt-[4rem]">Trending</h1>

        <div className="flex-col self-center gap-[2rem] w-full justify-evenly items-center sm:gap-[1rem] mt-auto mb-auto md:flex-row sm:flex"> 
          
          {
            dataTrending.map((item, index) => (
              <Card key={index} picture={item.src} 
                    title={item.title} subtitle={item.price}
                    classes="flex flex-col justify-center items-center gap-[0.5rem]"
                    normal={true}
              />
            ))
          }
        </div>
        <div className="w-[20%] self-center border-b">

        </div>
      </div>

      <div id="products" className="min-h-screen w-full flex flex-col justify-center items-center gap-[4rem]">
        <h1 className="self-center sm:text-[2.5rem] mt-[4rem]">Products</h1>

        <div className="w-full p-[1rem] mt-auto mb-auto"> 
          
          <Swiper spaceBetween={30} 
                  slidesPerView={4} 
                  loop 
                  autoplay
                  breakpoints={{
                    340: { // >= 640px (tablet)
                      slidesPerView: 2,
                    },
                    500: {
                      slidesPerView: 3,
                    },
                    1024: { // >= 1024px (desktop)
                      slidesPerView: 4,
                    },
                  }}
          >
            {
              dataProducts.map((item, index) => (
                <SwiperSlide key={index}>
                <Card picture={item.src} 
                      title={item.title} subtitle={item.price}
                      classes="flex flex-col justify-center items-center gap-[0.5rem]"
                      normal={false}
                />
                </SwiperSlide>
              ))
            }
          </Swiper>
        </div>

        <div className="w-[20%] self-center border-b">

        </div>
      </div>

      <div id="events" className="min-h-screen w-full flex flex-col justify-center items-center gap-[4rem]">
        <h1 className="self-center sm:text-[2.5rem] mt-[4rem]">Events</h1>

        <div className="w-full p-[1rem] mt-auto mb-auto"> 

          <Swiper spaceBetween={30} 
                  slidesPerView={3} 
                  loop 
                  autoplay
                  breakpoints={{
                    340: { // >= 640px (tablet)
                      slidesPerView: 2,
                    },
                    770: {
                      slidesPerView: 3,
                    }
                  }}
          >
          {
            dataHouses.map((item, index) => (
              <SwiperSlide key={index}>
              <Card picture={item.src} 
                    title={item.title} subtitle={item.price}
                    classes="flex flex-col justify-center items-center gap-[0.5rem]"
                    normal={true}
              />
              </SwiperSlide>
            ))
          }
          </Swiper>
        </div>

        <div className="w-[20%] self-center border-b">

        </div>
      </div>

      <div id="form" className="min-h-screen w-full">
          <div className=" w-full h-screen flex flex-col">
            <h1 className="self-center text-[2.5rem] mt-[4rem]">Send us an e-mail</h1>
          
            <div className="flex justify-center items-center h-screen">
              aaaaa
            </div>
          </div>
      </div>
    </div>
  )
}