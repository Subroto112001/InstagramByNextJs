"use client";
import React from "react";
import Logo from "@/../public/InstaLogo.png";
import { IoCameraOutline } from "react-icons/io5";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa";
import { PiTelegramLogoLight } from "react-icons/pi";
const Header = () => {
  return (
    <div className="flex justify-between items-center mt-10 border-b pb-[12px]  border-[rgba(0,0,0,0.10)]">
      <span className="text-[25px] cursor-pointer">
        <IoCameraOutline />
      </span>
      <div>
        <Image src={Logo} alt="Logo" width={105} />
      </div>
      <div className="flex items-center gap-[20px] ">
        <span className="text-[25px] cursor-pointer">
          <FaInstagram />
        </span>
        <span className="text-[25px] cursor-pointer">
          <PiTelegramLogoLight />
        </span>
      </div>
    </div>
  );
};

export default Header;
