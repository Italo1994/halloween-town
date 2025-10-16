"use client"

import banner from '../../public/assets/banner_halloween3.png'
import pumpkin from '../../public/assets/logo_halloween.png'

import { Card } from "components/Card/Card";
import { CustomImage } from "components/Image/Image";

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css';

import ProductsClient from '@/ProductsClient/ProductsClients';
import { Menu } from '@/Menu/Menu';
import { Form } from '@/Form/Form';
import { Footer } from '@/Footer/Footer';

const events = [
  {
    src: "/assets/house3.png",
    title: "Jefrey's house",
    subtitle: "October 30th 9pm"
  },
  {
    src: "/assets/house2.png",
    title: "Wilson's house",
    subtitle: "October 31th 10pm"
  },
  {
    src: "/assets/house4.png",
    title: "Many's house",
    subtitle: "October 30th 7pm"
  },
]


export default function Page() {  

  return(
    <div className="min-h-screen bg-[#2e0549] flex flex-col scroll-smooth">
      <section id="banner" className="relative w-full h-screen relative flex items-center justify-center">
        <CustomImage source={banner} alt="" className="w-full relative" filler={true} />

        <Menu classesContainer="fixed top-0 bg-[#0009] h-[4rem] flex justify-between items-center z-10" optLogin={true} />

        <div className="absolute flex flex-col items-center justify-center w-full mb-[90] gap-[1rem]">
          <h1  className="text-[50px] sm:text-[4rem] font-bold font-creepster tracking-widest font-halloween">Halloween</h1>

          <a href="/products" title="Products on sale" className="bg-[#e26d08] text-[#fff] p-[1.5rem] rounded-md font-bold cursor-pointer transition-all animate-bounce">Products on sale</a>
        </div>

        <div className="absolute self-end">
          <CustomImage className="w-[250px] md:w-[320px]" source={pumpkin} alt="pumpkin" aria-label="pumpkin" />
        </div>

      </section>

      <section data-fade className="w-full min-h-screen flex flex-col justify-center items-center relative gap-[2rem]">
        <h2 className="lg:absolute top-0 mt-[4rem] text-[2.5rem]">About us</h2>
        <div className="w-full p-[3rem] sm:w-[25rem] md:w-[35rem] text-[1rem] md:text-[0.9rem] text-justify leading-[2rem] md:leading-[3rem]">
          <p>
            Halloween Town is a specialized retailer offering themed products for Halloween. 
            We provide a curated selection of costumes, decorations, and accessories designed to ensure quality, comfort, and style in every detail. 
            Our commitment is to deliver a safe, convenient, and complete shopping experience, so you can find everything 
            you need to celebrate Halloween with creativity and confidence.
          </p>
        </div>
      </section>

      <section id="trendings" className="min-h-screen w-full flex flex-col  gap-[4rem]">
        <h1 className="self-center text-[2.5rem] mt-[4rem]">Trending</h1>

        <div className="self-center gap-[4rem] w-full justify-evenly items-center sm:gap-[1rem] mt-auto mb-auto md:flex-row sm:flex">  
          <ProductsClient isSlide={false} isTrending={true} isNormal={true} />
        </div>

      </section>

      <section id="products" className="min-h-screen w-full flex flex-col justify-center items-center gap-[2rem]">
        <h1 className="self-center text-[2.5rem] mt-[4rem]">Products</h1>

        <div className="w-full p-[1rem] mt-auto mb-auto">
          <ProductsClient isSlide={true} />
        </div>
        
      </section>

      <section id="events" className="relative min-h-screen w-full flex flex-col justify-center items-center gap-[4rem]">
        <h1 className="self-center text-[2.5rem] mt-[4rem]">Events</h1>

        <div className="w-full p-[1rem] mt-auto mb-auto"> 

          <Swiper spaceBetween={30} 
                  slidesPerView={1} 
                  loop 
                  autoplay
                  breakpoints={{
                    440: { // >= 640px (tablet)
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
                    normal={false}
              />
              </SwiperSlide>
            ))
          }
          </Swiper>
        </div>
      </section>

      <section id="form" className="min-h-screen w-full">
        <Form />
      </section>

      <footer className="min-h-[100vh] w-full">
        <Footer />
      </footer>
    </div>
  )
}