import Image from "next/image";
import logo from "../../../public/images/logo.png";
import googleIcon from "../../../public/images/google_icon.jpg";
import registerImage from "../../../public/images/Car_and_motorcycle_parked_652d997c_2K.jpg"
import { ArrowRight, CarFront, Check, EyeOff, Headset, LockKeyhole, Phone, ShieldCheck, Smartphone, User, User2, Zap } from "lucide-react";
import { AuthButton, AuthButtonOutline } from "../../component/button";
import '../style.css';
export default function SignUp () {
    return (
        <main className="bg-white text-black h-screen flex justify-center items-center">
            <div className="lg:w-[80%] w-[95%] rounded-2xl shadow-2xl h-[90%] md:flex *:md:w-1/2 *:w-full">
                <section className="h-full overflow-hidden relative md:block hidden">
                    <Image src={registerImage} alt="Woman Booking Owo Ride" className="w-full h-full object-cover" />
                    <div className="features feature-one">
                        <div className="features feature-two lg:text-[13px] lg:justify-around justify-between text-[11px] lg:px-10 px-5">
                            <div className="flex flex-col items-center">
                                <ShieldCheck />
                                <p>Safe & Secure Rides</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <Zap />
                                <p>Fast & Reliable Service</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <Headset />
                                <p>24/7 Support</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="space-y-5 h-full w-full lg:px-20 px-5 py-10 gap-10 overflow-y-auto">
                    <div className="flex flex-col items-center">
                        <div className="w-25">
                            <Image src={logo} alt="Logo" />
                        </div>
                        <div className="flex flex-col items-center">
                            <h1 className="font-bold font-mono lg:text-[25px] text-[20px]">Create Your Account</h1>
                            <p className="font-serif text-center">Join Owo Ride today and enjoy safe, reliable and affordable rides.</p>
                        </div>
                    </div>
                    <div className="flex bg-gray-300 rounded-2xl h-10 w-full *:w-1/2 overflow-hidden">
                        <button className="bg-green-700 text-white flex items-center justify-center gap-2">
                            <User fill="white"  />
                            <span>Passenger</span>
                        </button>
                        <button className="text-black flex items-center justify-center gap-2">
                            <CarFront />
                            <span>Driver</span>
                        </button>
                    </div>
                    <div className="w-full space-y-4">
                        <div className="flex gap-2 h-12 w-full border-2 p-2 border-gray-200 rounded-xl">
                            <User2 className="w-6 h-full text-green-800" />
                            <input type="text" name="name" id="name" placeholder="Full Name" className="text-[13px] text-gray-600 w-[calc(100%-32px)] outline-0" />
                        </div>
                        <div className="flex gap-2 h-12 w-full border-2 p-2 border-gray-200 rounded-xl">
                            <Smartphone className="w-6 h-full text-green-800" />
                            <input type="text" name="email" id="email" placeholder="Email Address" className="text-[13px] text-gray-600 w-[calc(100%-32px)] outline-0" />
                        </div>
                        <div className="flex gap-2 h-12 w-full border-2 p-2 border-gray-200 rounded-xl">
                            <Phone className="w-6 h-full text-green-800" />
                            <input type="tel" name="phone" id="phone" placeholder="Phone Number" className="text-[13px] text-gray-600 w-[calc(100%-32px)] outline-0" />
                        </div>
                        <div className="flex gap-2 h-12 w-full border-2 p-2 border-gray-200 rounded-xl">
                            <LockKeyhole className="w-6 h-full text-green-800" />
                            <input type="password" name="password" id="password" placeholder="Password" className="text-[13px] text-gray-600 w-[calc(100%-32px)] outline-0" />
                            <button className="w-10 h-full text-green-800"><EyeOff size={20} /></button>
                        </div>
                        <div className="flex gap-2 h-12 w-full border-2 p-2 border-gray-200 rounded-xl">
                            <LockKeyhole className="w-6 h-full text-green-800" />
                            <input type="password" name="confirmpassword" id="confirmPassword" placeholder="Confirm Password" className="text-[13px] text-gray-600 w-[calc(100%-32px)] outline-0" />
                            <button className="w-10 h-full text-green-800"><EyeOff size={20} /></button>
                        </div>
                    </div>
                    <AuthButton label={
                        <>
                            Register Account <ArrowRight />
                        </>
                    } />

                    <div className="flex justify-center items-center">
                        <span className="h-[2px] w-[calc(50%-40px)] bg-gray-200" />
                        <span className="w-10 text-gray-400 text-[13px] font-medium font-mono text-center">or</span>
                        <span className="h-[2px] w-[calc(50%-40px)] bg-gray-200" />
                    </div>

                    <AuthButtonOutline label={
                        <>
                            <Image src={googleIcon} alt="Google Icon" className="w-10" />
                            Continue with Google
                        </>
                    } />

                    <p className="text-center">Already have an account? <span className="text-green-800 font-semibold">Login</span></p>
                </section>
            </div>
        </main>
    )
}