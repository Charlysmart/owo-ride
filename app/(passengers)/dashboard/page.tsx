import Image from "next/image";
import { AuthButton, AuthButtonOutline, Button } from "@/app/component/button";
import { ArrowRight, Bell, Car, CarFront, Clock, Headset, History, LucideMotorbike, MapPin, Plus, User2, Wallet, Zap } from "lucide-react";
import bookRide from "@/public/images/Woman_booking_ride_with_smartphone_c96d5caf_2K.jpg";
import betterRide from "@/public/images/Car_and_motorcycle_parked_652d997c_2K.jpg";
import suv from "@/public/images/suv.png";
import bike from "@/public/images/rider.png";
import "./style.css";
import SideBar from "../components/sidebar";
import MobileNav from "../components/mobilenav";

export default function PassengerDashboard () {
    return(
        <div className="bg-white text-black w-full md:h-screen md:flex block justify-between overflow-hidden">
            <aside className="lg:w-[20%] w-[40%] border md:block hidden">
                <SideBar />
            </aside>
            <main className="lg:w-[80%] md:w-[60%] w-full lg:px-10 md:px-5 md:mb-0 mb-25 relative px-2 py-10 overflow-y-scroll border-amber-300">
                <section className="flex justify-between relative overflow-hidden">
                    <div className="w-[60%] z-100 p-5">
                        <h1 className="font-mono font-semibold">Good morning, <br />Chiemerie</h1>
                        <p className="text-[13px]">Where are you headed today?</p>
                    </div>
                    <div className="flex item-start justify-end w-[30%] gap-5 z-100 p-5">
                        <div className="lg:flex hidden gap-2 items-center border-2 border-gray-200 p-2 rounded-full h-12">
                            <Wallet color="green" className="" />
                            <span className="text-[13px] font-sans font-semibold">₦2,500<span>.00</span></span>
                            <button className="bg-green-700 w-6 h-6 flex items-center justify-center rounded-full p-1">
                                <Plus color="white" />
                            </button>
                        </div>
                        <button className="flex items-center justify-center-safe border-2 border-gray-200 p-2 rounded-full h-12 w-12">
                            <Bell size={25} />
                        </button>
                        <div className="flex items-center justify-center-safe border-2 border-gray-200 p-2 rounded-full w-12 h-12 bg-gray-200">
                            <User2 size={25} />
                        </div>
                    </div>
                </section>

                <section className="flex items-center gap-4 mt-5">
                    <div className="p-3 rounded-3xl shadow-2xl shadow-gray-300 space-y-4 lg:w-[65%] w-full">
                        <div className="flex gap-4">
                            <AuthButton label = {
                                <>
                                    <Car /> car
                                </>
                            } />
                            <AuthButtonOutline label = {
                                <>
                                    <LucideMotorbike />  Bike
                                </>
                            } />
                        </div>
                        <div className="flex lg:flex-nowrap justify-center flex-wrap gap-4">
                            <div className="shadow flex h-20 py-1 rounded-2xl lg:w-[40%] w-full">
                                <div className="w-15 flex justify-center">
                                    <MapPin fill="green" color="white" className="w-10 h-full" />
                                </div>
                                <div className="*:block w-[calc(100%-80px)]">
                                    <label htmlFor="from" className="text-[13px] font-semibold text-gray-700">From</label>
                                    <input type="search" placeholder="Enter current location" className="text-[15px] border-2 border-gray-200 p-2 rounded w-full outline-green-800" />
                                </div>
                            </div>
                            <div className="shadow flex h-20 py-1 rounded-2xl lg:w-[40%] w-full">
                                <div className="w-15 flex justify-center">
                                    <MapPin fill="red" color="white" className="w-10 h-full" />
                                </div>
                                <div className="*:block w-[calc(100%-80px)]">
                                    <label htmlFor="from" className="text-[13px] font-semibold text-gray-700">To</label>
                                    <input type="search" value="" placeholder="Where are you going?" className="text-[15px] border-2 border-gray-200 p-2 rounded w-full outline-green-800" />
                                </div>
                            </div>
                            <Button label={
                                <>
                                    Book Ride <ArrowRight />
                                </>
                            } extraClass="bg-green-800 lg:w-[20%] w-full h-20 text-white" />
                        </div>
                    </div>

                    <div className="h-55 lg:block hidden rounded-3xl relative overflow-hidden w-[35%]">
                        <Image src={bookRide} alt="Woman booking ride" className="h-full w-full object-cover object-center" />
                        <div className="w-full h-full bg-green-800 opacity-30 absolute top-0 left-0"/>
                        <div className="w-[50%] h-full flex flex-col justify-center px-7 absolute top-0 left-0 text-white">
                            <h2 className="font-bold text-[30px] leading-9">
                                Ride with Confidence
                            </h2>
                            <p>Safe. Reliable. Affordable.</p>
                        </div>
                    </div>
                </section>

                <section className="flex lg:flex-row flex-col justify-between mt-5">
                    <section className="lg:w-[68%] w-full space-y-10">
                        <div className="w-full h-75 border rounded-3xl">

                        </div>

                        <div className="w-full h-50 rounded-3xl shadow p-4">
                            <div className="flex justify-between pb-2 border-b border-gray-200">
                                <h2 className="flex items-center gap-2 font-semibold text-[20px]">
                                    <Clock />
                                    Recent Rides
                                </h2>
                                <p className="flex items-center gap-2 text-green-800">
                                    View All
                                    <ArrowRight />
                                </p>
                            </div>
                            <table className="w-full mt-3 *:mt-2">
                                <tbody>
                                    <tr className="h-15">
                                        <td className="w-25 lg:table-cell hidden">
                                            <Image src={suv} alt="Car Ride" className="w-22" />
                                        </td>
                                        <td className="lg:w-[calc(100%-200px)] w-[calc(100%-100px)]">
                                            <p className="text-[13px]">Today, 8:24 AM</p>
                                            <p className="font-semibold text-[15px]">Lekki → Victoria Island</p>
                                        </td>
                                        <td className="w-25">
                                            <span className="rounded-full bg-green-100 p-2 text-[13px] text-green-800 font-serif font-medium w-full flex items-center justify-center">Completed</span>
                                        </td>
                                    </tr>
                                    <tr className="h-15">
                                        <td className="w-25 lg:table-cell hidden">
                                            <Image src={bike} alt="Car Ride" className="w-22" />
                                        </td>
                                        <td className="lg:w-[calc(100%-200px)] w-[calc(100%-100px)]">
                                            <p className="text-[13px]">Today, 8:24 AM</p>
                                            <p className="font-semibold text-[15px]">Lekki → Victoria Island</p>
                                        </td>
                                        <td className="w-25">
                                            <span className="rounded-full bg-red-100 p-2 text-[13px] text-red-800 font-serif font-medium w-full flex items-center justify-center">Cancelled</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                    <section className="lg:w-[30%] w-full space-y-10">
                        <div className="p-5 space-y-5 shadow rounded-2xl">
                            <h2 className="text-green-900 flex items-center gap-2 text-[20px] font-semibold font-serif">
                                <Zap /> Quick Actions
                            </h2>
                            <div className="flex flex-wrap gap-2 justify-between font-sans">
                                <div className="w-[48%] bg-green-100 rounded-3xl h-25 flex flex-col items-center justify-center gap-2 text-green-900">
                                    <CarFront size={30} />
                                    <p>Book a Ride</p>
                                </div>
                                <div className="w-[48%] bg-blue-100 rounded-3xl h-25 flex flex-col items-center justify-center gap-2 text-blue-900">
                                    <Wallet size={30} />
                                    <p>Top Up Wallet</p>
                                </div>
                                <div className="w-[48%] bg-pink-100 rounded-3xl h-25 flex flex-col items-center justify-center gap-2 text-pink-900">
                                    <History size={30} />
                                    <p>View History</p>
                                </div>
                                <div className="w-[48%] bg-yellow-100 rounded-3xl h-25 flex flex-col items-center justify-center gap-2 text-yellow-900">
                                    <Headset size={30} />
                                    <p>Contact Support</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl w-full h-50 overflow-hidden relative">
                            <Image src={betterRide} alt="Car and Bike parked at a place" className="w-full h-full object-cover object-center" />
                            <div className="inset-0 bg-linear-to-r from-[#1d9e53c7] via-[#0B6B33]/50 to-transparent absolute top-0 w-full h-full" />
                            <div className="absolute top-10 left-5 *:block text-[20px] text-white">
                                <b>Better Rides.</b>
                                <b>A Great Nigeria.</b>
                            </div>
                        </div>
                    </section>
                </section>
            </main>
            <footer className="md:hidden">
                <MobileNav />
            </footer>
        </div>
    )
}