'use client';
import Image from "next/image";
import logo from "@/public/images/logo.png";
import banner from "@/public/images/Woman_booking_ride_with_smartphone_c96d5caf_2K.jpg";
import greenBg from "@/public/images/green_background.jpg";
import purpleBg from "@/public/images/purple_background.jpg";
import suv from "@/public/images/suv.png";
import rider from "@/public/images/rider.png";
import driverBg from "@/public/images/Rider_giving_thumbs_up_df4b1976_2K.jpg";
import { Button } from "./component/button";
import { ArrowRight, ArrowRightLeft, CarFront, Check, CheckCircleIcon, CreditCard, Earth, Headset, MapPin, Motorbike, Navigation, ShieldCheck, Star, User, Users, Zap } from "lucide-react";
import GetYear from "./component/getDate";

const year = GetYear

export default function Home() {
  return (
    <div className="bg-white text-black">
      {/* Header section */}
      <section className="relative w-full md:h-screen h-[80vh] overflow-hidden">
        <Image src={banner} alt="Client ordering ride from owo ride" className="w-full h-full object-cover" />
        <header className="flex justify-between w-full h-[10vh] fixed top-0 z-100 lg:px-20 px-5 py-10 backdrop-blur-md">
          <section className="md:w-[20%] flex justify-start items-center">
            <Image src={logo} alt="Logo" className="lg:w-20 md:w-15 w-10" />
            <p className="font-bold text-green-800 lg:text-[30px] md:text-[16px] text-[14px]">Owo Ride</p>
          </section>
          <nav className="w-[50%] md:flex hidden justify-start items-center list-none gap-10 lg:text-[16px] md:text-[14px] font-semibold">
            <li>Home</li>
            <li>Services</li>
            <li>Help</li>
            <li>About</li>
          </nav>
          <section className="w-[30%] flex justify-end items-center list-none gap-10 text-xl">
            <Button label="Login" extraClass="border border-green-700 text-green-800 px-4 py-2 lg:block hidden" />
            <Button label="Sign up" extraClass="bg-green-800 text-white px-4 py-2 lg:block hidden" />
            <Button label="Login" extraClass="bg-green-800 text-white px-4 py-2 md:text-[16px] lg:hidden text-[13px]" />
          </section>
        </header>
        <div className="banner-gradient h-full lg:w-1/2 w-full absolute top-0 left-0 lg:px-20 md:px-5 px-1.5">
          <div className="absolute top-[16vh]">
            <h1 className="font-bold lg:text-[100px] md:text-[60px] text-[35px] tracking-0 lg:leading-25 md:leading-15 leading-10">Move with <br />more <span className="text-green-700">ease.</span></h1>
            <p className="font-semibold md:text-[20px] text-[13px] md:mt-8 mt-5">Book a ride in seconds. Cars or motorcycles. <br /> Anywhere in Nigeria.</p>
            <div className="flex items-center gap-4 mt-4 md:text-[16px] text-[13px]">
              <p className="flex items-center gap-3"><Check className="bg-green-700 md:w-[20px] w-[16px] md:h-[20px] h-[16px] p-1 text-white rounded-full" /> Safe & Reliable</p>
              <p className="flex items-center gap-3"><Check className="bg-green-700 md:w-[20px] w-[16px] md:h-[20px] h-[16px] p-1 text-white rounded-full" /> Affordable Fares</p>
            </div>
            <div className="mt-4 bg-white border border-gray-100 md:px-4 px-1 flex flex-col md:items-start items-center py-5 rounded-2xl shadow-xl md:text-[16px] text-[12px]">
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-2 bg-green-800 rounded-t-xl text-white w-fit px-5 py-1">
                  <CarFront className="md:w-[30px] w-[16px]" />
                  <p>Owo Car</p>
                </div>
                <div className="flex items-center gap-2 bg-gray-300 rounded-t-xl text-black w-fit px-5 py-1">
                  <Motorbike className="md:w-[30px] w-[16px]" />
                  <p>Owo Moto</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3 justify-center">
                <div className="border-2 border-gray-200 p-2 w-40 rounded-lg flex">
                  <MapPin className="text-green-700 md:w-[30px] w-[16px] mr-1" />
                  <input type="search" name="pickup" id="pickup" placeholder="Pickup location" className="outline-0 w-[calc(100%-30px)] text-[13px]" />
                </div>
                <div className="border-2 border-gray-200 p-2 w-40 rounded-lg flex">
                  <MapPin className="text-red-700 md:w-[30px] w-[16px] mr-1" />
                  <input type="search" name="pickup" id="pickup" placeholder="Drop-off location" className="outline-0 w-[calc(100%-30px)] text-[13px]" />
                </div>
                <div className="border-2 border-gray-200 p-2 rounded-full flex">
                  <ArrowRightLeft className="text-gray-700" />
                </div>
                <Button label="Request Ride" extraClass="bg-green-900 px-3 text-white rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main section */}
      <main className="lg:px-20 md:px-5 px-2">
        <section className="flex md:flex-row flex-col items-start lg:p-10 py-10 md:px-1 px-1 *:md:w-1/4 *:md:not-last:border-r-2 *:border-gray-300 ">
          <div className="flex items-center justify-center font-mono gap-4">
            <ShieldCheck size={40} fill="green" color="white" />
            <p className="font-semibold lg:text-[13px] md:text-[10px] text-[13px]">Trusted by Millions</p>
          </div>
          <div className="flex items-center justify-center font-mono gap-4">
            <Zap size={40} fill="green" color="white" />
            <p className="font-semibold lg:text-[13px] md:text-[10px] text-[13px]">Fast Booking & Arrival</p>
          </div>
          <div className="flex items-center justify-center font-mono gap-4">
            <Headset size={40} color="green" />
            <p className="font-semibold lg:text-[13px] md:text-[10px] text-[13px]">24/7 Support</p>
          </div>
          <div className="flex items-center justify-center font-mono gap-4">
            <CreditCard size={40} fill="green" color="white" />
            <p className="font-semibold lg:text-[13px] md:text-[10px] text-[13px]">Multiple Payments Options</p>
          </div>
        </section>

        <section className="flex md:flex-row flex-col gap-y-5 justify-between lg:mt-15 mt-10">
          <div className="md:w-[25%]">
            <h2 className="flex gap-1 items-center text-green-700 font-semibold lg:text-[16px] text-[13px]"><span className="block w-6 h-1 bg-green-600" />Our Services</h2>
            <h3 className="font-bold lg:text-[50px] md:text-[25px] lg:leading-13 leading-8 mb-2">Choose your ride type</h3>
            <p className="lg:text-[16px] text-[13px]">Whether you need a comfortable ride or a quick motorcycle ride, Owo Ride has got you covered.</p>
            <Button label="Explore all services" extraClass="bg-green-800 py-2 px-5 text-white mt-4" />
          </div>
          <div className="md:w-[35%] relative shadow-2xl rounded-xl overflow-hidden">
            <Image src={greenBg} alt="green background" />
            <div className="absolute top-1.5 w-full lg:h-40 md:h-30 h-25 flex justify-center z-70">
              <Image src={suv} alt="suv" className="md:w-[70%] w-[50%] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.15)]" />
            </div>
            <div className="p-[1px] w-full absolute bottom-0 lg:h-[calc(100%-160px)] md:h-[calc(100%-120px)] h-[calc(100%-100px)]">
              <div className="bg-white rounded-xl px-5 h-full w-full shadow-2xl flex justify-between items-center">
                <div className="flex flex-col justify-center">
                  <h2 className="lg:text-[20px] text-[16px] font-bold font-mono">Owo Car</h2>
                  <p className="lg:w-[60%] lg:text-[15px] text-[13px]">Confortable and affordable rides for every occasion.</p>
                </div>
                <button className="p-3 bg-gray-200 rounded-full w-fit h-fit">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
          <div className="md:w-[35%] relative shadow-2xl rounded-xl overflow-hidden">
            <Image src={purpleBg} alt="purple background" />
            <div className="absolute top-1.5 w-full lg:h-40 md:h-30 h-25 flex justify-center z-70">
              <Image src={rider} alt="rider" className="md:w-[70%] w-[50%] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.15)]" />
            </div>
            <div className="p-[1px] w-full absolute bottom-0 lg:h-[calc(100%-160px)] md:h-[calc(100%-120px)] h-[calc(100%-100px)]">
              <div className="bg-white rounded-xl px-5 h-full w-full shadow-2xl flex justify-between items-center">
                <div className="flex flex-col justify-center">
                  <h2 className="lg:text-[20px] text-[16px] font-bold font-mono">Owo Moto</h2>
                  <p className="lg:w-[60%] lg:text-[15px] text-[13px]">Quick and affordable trips throughout the city.</p>
                </div>
                <button className="p-3 bg-gray-200 rounded-full w-fit h-fit">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 flex lg:flex-row flex-col gap-y-5 w-full justify-between">
          <div className="lg:w-[25%] flex flex-col lg:items-start items-center">
            <h2 className="flex gap-1 items-center text-green-700 font-semibold lg:text-[16px] text-[13px]"><span className="block w-6 h-1 bg-green-600" />How it Works</h2>
            <h3 className="font-bold lg:text-[30px] text-[20px] lg:leading-8 leading-7 mb-2">Get moving in 4 simple steps</h3>
          </div>
          <div className="lg:w-[72%] flex flex-wrap gap-y-5 justify-between items-center">
            <section className="flex lg:w-[24%] w-1/2 justify-between items-center lg:px-2 md:px-1">
              <div className="flex items-center lg:w-[80%] w-full">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">1</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <User size={30} color="green" />
                  <p className="font-semibold text-center lg:text-[16px] text-[13px]">Create an Account.</p>
                </div>
              </div>
              <ArrowRight className="text-gray-400 lg:block hidden" />
            </section>
            <section className="flex lg:w-[24%] w-1/2 justify-between items-center lg:px-2 md:px-1">
              <div className="flex items-center lg:w-[80%] w-full">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">2</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <MapPin size={30} color="green" />
                  <p className="font-semibold text-center lg:text-[16px] text-[13px]">Request a Ride.</p>
                </div>
              </div>
              <ArrowRight className="text-gray-400 lg:block hidden" />
            </section>
            <section className="flex lg:w-[24%] w-1/2 justify-between items-center lg:px-2 md:px-1">
              <div className="flex items-center lg:w-[80%] w-full">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">3</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <CarFront size={30} color="green" />
                  <p className="font-semibold text-center lg:text-[16px] text-[13px]">Track Your Driver in Real-Time.</p>
                </div>
              </div>
              <ArrowRight className="text-gray-400 lg:block hidden" />
            </section>
            <section className="flex lg:w-[24%] w-1/2 justify-between items-center lg:px-2 md:px-1">
              <div className="flex items-center lg:w-[80%] w-full">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">4</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <CheckCircleIcon size={30} color="green" />
                  <p className="font-semibold text-center lg:text-[16px] text-[13px]">Reach Your Destination.</p>
                </div>
              </div>
            </section>
          </div>
        </section>

        <section className="bg-green-100 rounded-xl overflow-hidden lg:pl-5 flex md:flex-row flex-col mt-15">
          <div className="flex items-center gap-4 lg:w-[50%] md:w-[40%] py-5">
            <ShieldCheck size={40} color="green" />
            <div className="w-[60%]">
              <h3 className="font-semibold lg:text-[20px] text-[16px]">Ride with Confidence</h3>
              <p className="lg:text-[16px] text-[13px]">Your safety is our priority. All rides are tracked, and drivers are verified.</p>
            </div>
          </div> 
          <div className="lg:w-[50%] md:w-[60%] flex items-center justify-between lg:px-10 px-1 md:py-0 py-2 md:rounded-l-full md:shadow-xl">
            <section className="flex items-center gap-4">
              <Star size={30} fill="green" color="green" />
              <div className="lg:text-[16px] text-[13px]">
                <b>Rated 4.8/5</b>
                <p>by 1M+ users</p>
              </div>
            </section>
            <section className="flex items-center gap-4">
              <Users size={30} fill="green" color="green" />
              <div className="lg:text-[16px] text-[13px]">
                <b>100k+</b>
                <p>active Drivers</p>
              </div>
            </section>
            <section className="flex items-center gap-4">
              <Earth size={30} color="green" />
              <div className="lg:text-[16px] text-[13px]">
                <p>Serving All of Nigeria</p>
              </div>
            </section>
          </div>
        </section>
        <section className="h-25 overflow-hidden relative mt-10 rounded-2xl">
          <Image src={driverBg} alt="Diver Background" />
          <div className="absolute top-0 bg-green-900 md:w-[70%] w-[95%] md:px-20 px-5 py-5 flex h-full justify-between items-center rounded-r-full">
            <div className="text-white">
              <b className="lg:text-[25px] text-[16px]">Be a Driver Partner</b>
              <p className="lg:text-[16px] text-[13px]">Earn more. Work on your terms.</p>
            </div>
            <Button label="Become a Driver" extraClass="bg-white h-fit text-green-700 rounded-full px-4 py-2 md:text-[16px] text-[13px]" />
          </div>
        </section>
      </main>
      <footer className="bg-green-900 md:px-15 px-5 py-5 rounded-t-2xl mt-10">
        <section className="flex md:flex-row flex-col gap-y-5 md:items-center text-white">
          <div className="lg:w-1/4 md:w-2/4 flex">
            <Image src={logo} alt="Logo" className="w-15" />
            <div>
              <p className="text-[25px] font-bold">Owo Ride</p>
              <p className="md:text-[16px] text-[13px]">Move. Explore. Thrive</p>
            </div>
          </div>
          <div className="list-none flex justify-between md:text-[16px] text-[13px] lg:w-1/4 md:w-2/4">
            <li>About</li>
            <li>Help</li>
            <li>Safety</li>
            <li>Terms</li>
            <li>Privacy</li>
          </div>
        </section>
        <hr className="my-5 border-gray-500" />
        <GetYear />
      </footer>
    </div>
  );
}
