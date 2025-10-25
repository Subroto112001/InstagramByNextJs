"use client";
import Customebutton from "@/Component/Button";
import React, { useState } from "react";
import Logo from "@/../public/InstaLogo.png";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare } from "react-icons/fa";
const page = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="flex flex-col h-screen items-center justify-center  relative">
      <div className="absolute top-[12%]">
        <Image src={Logo} alt="Logo" />
      </div>
      <div className="flex flex-col pt-[8%] gap-[30px] justify-center items-center">
        <div className="flex flex-col mt-5 gap-3.5 ">
          <div className="flex flex-col gap-[10px] ">
            <label htmlFor="email">Email</label>
            <input
              className=" p-[15px] rounded-[5px] w-[343px] bg-opacity-10 bg-[rgba(0,0,0,0.12)] outline-none"
              type="email"
              id="email"
              name="email"
              placeholder="Enter your Email"
            />
          </div>
          <div className="flex flex-col gap-[10px]">
            <label htmlFor="password">Password</label>
            <input
              className=" p-[15px] rounded-[5px] w-[343px] bg-opacity-10 bg-[rgba(0,0,0,0.12)]  outline-none"
              type="password"
              placeholder="Enter Your Password"
              id="password"
              name="password"
            />
          </div>

          <h2 className="text-[12px] text-buttonColor font-medium text-end">
            <Link href="/forgot">Forgot Password?</Link>
          </h2>
        </div>
        <Customebutton buttontext="Login" />
      </div>
      <div className="mt-[30px] flex items-center gap-3 text-buttonColor ">
        <span className="text-[20px] cursor-pointer">
          <FaFacebookSquare />
        </span>
        <h3 className="text-[14px] font-semibold cursor-pointer ">
          Log in with Facebook
        </h3>
      </div>

      <div className="flex gap-[30px] items-center mt-[30px]">
        <div className="border border-[rgba(0,0,0,0.12)] w-[132px] h-[1px]"></div>
        <h4 className="font-semibold text-[14px] uppercase text-[rgba(0,0,0,0.40)]">
          Or
        </h4>
        <div className="border border-[rgba(0,0,0,0.12)] w-[132px] h-[1px]"></div>
      </div>
      <div className="pt-[41px] pb-[60px]    flex justify-center ">
        <h3 className="font-normal text-sm text-[rgba(0,0,0,0.40)]">
         Don't' have an account?{" "}
          <Link href="/signup" className="text-buttonColor">
            Signup
          </Link>
        </h3>
      </div>
      <div className="absolute bottom-3 border-t border-[rgba(0,0,0,0.12)] w-[375px] pt-[30px]  flex justify-center">
        <h3 className="font-normal text-[12px] text-[rgba(0,0,0,0.40)]">
          Instagram OT Facebook
        </h3>
      </div>
    </div>
  );
};

export default page;
