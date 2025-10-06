"use client"

import banner from '../../public/assets/banner_halloween3.png'
import pumpkin from '../../public/assets/logo_halloween.png'

import { Card } from "components/Card/Card";
import { Button } from "components/Button/Button";
import { CustomImage } from "components/Image/Image";

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css';

import ProductsClient from '@/ProductsClient/ProductsClients';
import { Menu } from '@/Menu/Menu';
import { Form } from '@/Form/Form';
import { Footer } from '@/Footer/Footer';
import { Separator } from '@/Separator/Separator';

const events = [
  {
    src: "/assets/house3.png",
    title: "Jefrey's house",
    subtitle: "October 30th 9pm"
  },
  {
    src: "/assets/house2.png",
    title: "costume zebra",
    subtitle: "$ 110.00"
  },
  {
    src: "/assets/house4.png",
    title: "costume zebra",
    subtitle: "$ 110.00"
  },
]


export default function Page() {  

  return(
    <div className="min-h-screen bg-[#2e0549] flex flex-col scroll-smooth">
      <section id="banner" className="relative w-full h-screen relative flex items-center justify-center">
        <CustomImage source={banner} alt="" className="w-full relative" filler={true} />

        <Menu optLogin={true} />

        <div className="absolute flex flex-col items-center justify-center w-full mb-[90] gap-[1rem]">
          <h1  className="text-[50px] sm:text-[4rem] font-bold font-creepster tracking-widest font-halloween">Halloween</h1>

          <Button title="Products on sale" classes="bg-[#e26d08] text-[#fff] p-[1.5rem] rounded-md font-bold cursor-pointer transition-all animate-bounce" />
        </div>

        <div className="absolute self-end">
          <CustomImage className="w-[250px] md:w-[320px]" source={pumpkin} alt="" />
        </div>

      </section>

      <section id="trendings" className="min-h-screen w-full flex flex-col  gap-[4rem]">
        <h1 className="self-center text-[2.5rem] mt-[4rem]">Trending</h1>

        <div className="flex-col self-center gap-[2rem] w-full justify-evenly items-center sm:gap-[1rem] mt-auto mb-auto md:flex-row sm:flex">  
          <ProductsClient isSlide={false} isTrending={true} isNormal={true} />
        </div>

        <Separator />
      </section>

      <section id="products" className="min-h-screen w-full flex flex-col justify-center items-center gap-[4rem]">
        <h1 className="self-center text-[2.5rem] mt-[4rem]">Products</h1>

        <div className="w-full p-[1rem] mt-auto mb-auto">
          <ProductsClient isSlide={true} />
        </div>

        <Separator />
      </section>

      <section id="events" className="min-h-screen w-full flex flex-col justify-center items-center gap-[4rem]">
        <h1 className="self-center text-[2.5rem] mt-[4rem]">Events</h1>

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
            events.map((item, index) => (
              <SwiperSlide key={index}>
              <Card picture={item.src} 
                    title={item.title} subtitle={item.subtitle} buttonTitle="join us"
                    classes="flex flex-col justify-center items-center gap-[0.5rem]"
                    normal={true}
              />
              </SwiperSlide>
            ))
          }
          </Swiper>
        </div>

        <Separator />
      </section>

      <section id="form" className="min-h-screen w-full">
        <Form />
        
        <div className="flex justify-center">
          <Separator />
        </div>
      </section>

      <footer className="min-h-[100vh] w-full">
        <Footer />
      </footer>
    </div>
  )
}