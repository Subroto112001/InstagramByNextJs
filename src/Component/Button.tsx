"use client";
import React from "react";

interface ButtonProps {
  buttontext: string;
}

const Customebutton = ({ buttontext }: ButtonProps) => {
  return <button className="bg-buttonColor w-full py-3 text-[14px] font-semibold text-white cursor-pointer">{buttontext}</button>;
};

export default Customebutton;
