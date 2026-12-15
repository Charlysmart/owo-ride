'use client';
import Image from "next/image";
import logo from "../public/images/logo.png";
import banner from "../public/images/Woman_booking_ride_with_smartphone_c96d5caf_2K.jpg";
import greenBg from "../public/images/green_background.jpg";
import purpleBg from "../public/images/purple_background.jpg";
import suv from "../public/images/suv.png";
import rider from "../public/images/rider.png";
import driverBg from "../public/images/Rider_giving_thumbs_up_df4b1976_2K.jpg";
import Button from "./component/button";
import { ArrowRight, ArrowRightLeft, CarFront, Check, CheckCircleIcon, CreditCard, Earth, Headset, MapPin, Motorbike, Navigation, ShieldCheck, Star, User, Users, Zap } from "lucide-react";
import GetYear from "./component/getDate";

const year = GetYear

export default function Home() {
  return (
    <div>
      {/* Header section */}
      <section className="relative w-full h-screen overflow-hidden">
        <Image src={banner} alt="Client ordering ride from owo ride" />
        <header className="flex justify-between w-full h-[10vh] fixed top-0 z-100 px-20 py-10 backdrop-blur-md">
          <section className="w-[20%] flex justify-start items-center">
            <Image src={logo} alt="Logo" className="w-20" />
            <p className="font-bold text-green-800 text-[30px]">Owo Ride</p>
          </section>
          <nav className="w-[50%] flex justify-start items-center list-none gap-10 text-[16px] font-semibold">
            <li>Home</li>
            <li>Services</li>
            <li>Help</li>
            <li>About</li>
          </nav>
          <section className="w-[30%] flex justify-end items-center list-none gap-10 text-xl">
            <Button label="Login" extraClass="border border-green-700 text-green-800 px-4 py-2" />
            <Button label="Sign up" extraClass="bg-green-800 text-white px-4 py-2" />
          </section>
        </header>
        <div className="banner-gradient h-full w-1/2 absolute top-0 left-0 px-20">
          <div className="absolute top-[16vh]">
            <h1 className="font-bold text-[100px] tracking-0 leading-25">Move with <br />more <span className="text-green-700">ease.</span></h1>
            <p className="font-semibold text-[20px] mt-8">Book a ride in seconds. Cars or motorcycles. <br /> Anywhere in Nigeria.</p>
            <div className="flex items-center gap-4 mt-4">
              <p className="flex items-center gap-3"><Check className="bg-green-700 p-1 text-white rounded-full" /> Safe & Reliable</p>
              <p className="flex items-center gap-3"><Check className="bg-green-700 p-1 text-white rounded-full" /> Affordable Fares</p>
            </div>
            <div className="mt-4 bg-white px-4 py-5 rounded-2xl shadow-xl">
              <div className="flex gap-4 mt-4">
                <div className="flex gap-2 bg-green-800 rounded-t-xl text-white w-fit px-5 py-1">
                  <CarFront />
                  <p>Owo Car</p>
                </div>
                <div className="flex gap-2 bg-gray-300 rounded-t-xl text-black w-fit px-5 py-1">
                  <Motorbike />
                  <p>Owo Moto</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <div className="border-2 border-gray-200 p-2 w-40 rounded-lg flex">
                  <MapPin className="text-green-700 w-[30px]" />
                  <input type="search" name="pickup" id="pickup" placeholder="Pickup location" className="outline-0 w-[calc(100%-30px)] text-[13px]" />
                </div>
                <div className="border-2 border-gray-200 p-2 w-40 rounded-lg flex">
                  <MapPin className="text-red-700 w-[30px]" />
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
      <main className="px-20">
        <section className="flex p-10 *:w-1/4 *:not-last:border-r-2 *:border-gray-300 ">
          <div className="flex items-center justify-center font-mono gap-4">
            <ShieldCheck size={40} fill="green" color="white" />
            <p className="font-semibold text-[13px]">Trusted by Millions</p>
          </div>
          <div className="flex items-center justify-center font-mono gap-4">
            <Zap size={40} fill="green" color="white" />
            <p className="font-semibold text-[13px]">Fast Booking & Arrival</p>
          </div>
          <div className="flex items-center justify-center font-mono gap-4">
            <Headset size={40} color="green" />
            <p className="font-semibold text-[13px]">24/7 Support</p>
          </div>
          <div className="flex items-center justify-center font-mono gap-4">
            <CreditCard size={40} fill="green" color="white" />
            <p className="font-semibold text-[13px]">Multiple Payments Options</p>
          </div>
        </section>

        <section className="flex justify-between mt-15">
          <div className="w-[25%]">
            <h2 className="flex gap-1 items-center text-green-700 font-semibold"><span className="block w-6 h-1 bg-green-600" />Our Services</h2>
            <h3 className="font-bold text-[50px] leading-13 mb-2">Choose your ride type</h3>
            <p>Whether you need a comfortable ride or a quick motorcycle ride, Owo Ride has got you covered.</p>
            <Button label="Explore all services" extraClass="bg-green-800 py-2 px-5 text-white mt-4" />
          </div>
          <div className="w-[35%] relative shadow-2xl rounded-xl overflow-hidden">
            <Image src={greenBg} alt="green background" />
            <div className="absolute top-1.5 w-full h-40 flex justify-center z-70">
              <Image src={suv} alt="suv" className="w-[70%] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.15)]" />
            </div>
            <div className="p-[1px] w-full absolute bottom-0 h-[calc(100%-160px)]">
              <div className="bg-white rounded-xl px-5 h-full w-full shadow-2xl flex justify-between items-center">
                <div className="flex flex-col justify-center">
                  <h2 className="text-[20px] font-bold font-mono">Owo Car</h2>
                  <p className="w-[60%] text-[15px]">Confortable and affordable rides for every occasion.</p>
                </div>
                <button className="p-3 bg-gray-200 rounded-full w-fit h-fit">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
          <div className="w-[35%] relative shadow-2xl rounded-xl overflow-hidden">
            <Image src={purpleBg} alt="purple background" />
            <div className="absolute top-1.5 w-full h-41 flex justify-center z-70">
              <Image src={rider} alt="rider" className="w-[80%] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.15)]" />
            </div>
            <div className="p-[1px] w-full absolute bottom-0 h-[calc(100%-160px)]">
              <div className="bg-white rounded-xl px-5 h-full w-full shadow-2xl flex justify-between items-center">
                <div className="flex flex-col justify-center">
                  <h2 className="text-[20px] font-bold font-mono">Owo Moto</h2>
                  <p className="w-[60%] text-[15px]">Quick and affordable trips throughout the city.</p>
                </div>
                <button className="p-3 bg-gray-200 rounded-full w-fit h-fit">
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 flex w-full justify-between">
          <div className="w-[25%]">
            <h2 className="flex gap-1 items-center text-green-700 font-semibold"><span className="block w-6 h-1 bg-green-600" />How it Works</h2>
            <h3 className="font-bold text-[30px] leading-8 mb-2">Get moving in 4 simple steps</h3>
          </div>
          <div className="w-[72%] flex justify-between items-start">
            <section className="flex w-[24%] justify-between items-center">
              <div className="flex">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">1</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <User size={30} color="green" />
                  <p className="font-semibold text-center">Create an Account.</p>
                </div>
              </div>
              <ArrowRight className="text-gray-400" />
            </section>
            <section className="flex w-[24%] justify-between items-center">
              <div className="flex">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">2</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <MapPin size={30} color="green" />
                  <p className="font-semibold text-center">Request a Ride.</p>
                </div>
              </div>
              <ArrowRight className="text-gray-400" />
            </section>
            <section className="flex w-[24%] justify-between items-center">
              <div className="flex">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">3</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <CarFront size={30} color="green" />
                  <p className="font-semibold text-center">Track Your Driver in Real-Time.</p>
                </div>
              </div>
              <ArrowRight className="text-gray-400" />
            </section>
            <section className="flex w-[24%] justify-between items-center">
              <div className="flex">
                <p className="w-7 h-7 flex items-center justify-center font-semibold rounded-full bg-green-800 text-white">4</p>
                <div className="flex flex-col items-center w-[calc(90%-28px)]">
                  <CheckCircleIcon size={30} color="green" />
                  <p className="font-semibold text-center">Reach Your Destination.</p>
                </div>
              </div>
            </section>
          </div>
        </section>

        <section className="bg-green-100 rounded-xl overflow-hidden pl-5 flex mt-15">
          <div className="flex items-center gap-4 w-[50%] py-5">
            <ShieldCheck size={40} color="green" />
            <div className="w-[60%]">
              <h3 className="font-semibold text-[20px]">Ride with Confidence</h3>
              <p>Your safety is our priority. All rides are tracked, and drivers are verified.</p>
            </div>
          </div> 
          <div className="w-[50%] flex items-center justify-between px-10 rounded-l-full shadow-xl">
            <section className="flex items-center gap-4">
              <Star size={30} fill="green" color="green" />
              <div>
                <b>Rated 4.8/5</b>
                <p>by 1M+ users</p>
              </div>
            </section>
            <section className="flex items-center gap-4">
              <Users size={30} fill="green" color="green" />
              <div>
                <b>100k+</b>
                <p>active Drivers</p>
              </div>
            </section>
            <section className="flex items-center gap-4">
              <Earth size={30} color="green" />
              <div>
                <p>Serving All of Nigeria</p>
              </div>
            </section>
          </div>
        </section>
        <section className="h-25 overflow-hidden relative mt-10 rounded-2xl">
          <Image src={driverBg} alt="Diver Background" />
          <div className="absolute top-0 bg-green-900 w-[70%] px-20 py-5 flex h-full justify-between items-center rounded-r-full">
            <div className="text-white">
              <b className="text-[25px]">Be a Driver Partner</b>
              <p>Earn more. Work on your terms.</p>
            </div>
            <Button label="Become a Driver" extraClass="bg-white h-fit text-green-700 rounded-full px-4 py-2" />
          </div>
        </section>
      </main>
      <footer className="bg-green-900 px-15 py-5 rounded-t-2xl mt-10">
        <section className="flex items-center text-white">
          <div className="w-1/4 flex">
            <Image src={logo} alt="Logo" className="w-15" />
            <div>
              <p className="text-[25px] font-bold">Owo Ride</p>
              <p>Move. Explore. Thrive</p>
            </div>
          </div>
          <div className="list-none flex justify-between w-1/4">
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
