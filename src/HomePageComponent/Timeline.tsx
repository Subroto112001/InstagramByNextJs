import Image from "next/image";
import React from "react";
import timelineimg from "../../public/InstaPost.png";
import { userinfo } from "@/Helpers/User";
import { CiBookmark, CiHeart } from "react-icons/ci";
import { GoComment } from "react-icons/go";
import { PiTelegramLogoLight } from "react-icons/pi";
import { BsThreeDots } from "react-icons/bs";
const Timeline = () => {
  return (
    <div className=" py-[11px]">
      <div className="flex items-center gap-[10px]">
        <div>
          <Image
            src={userinfo[0].image}
            alt="timeline"
            className="w-[32px] h-[32px] rounded-full"
          />
        </div>
        <div>
          <p className="font-semibold text-[14px]">{userinfo[0].name}</p>
          <p className="text-[12px] text-[rgba(0,0,0,0.50)]">
            {userinfo[0].address}
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center pt-[11px] ">
        <Image src={timelineimg} alt="Timelinephoto" width={380} height={380} />
      </div>
      <div className="flex justify-between items-center  p-[14px]">
        <div className="flex gap-[57px] items-center">
          <div className="flex gap-[18px]">
            <span className="text-2xl">
              <CiHeart />
            </span>
            <span className="text-2xl">
              <GoComment />
            </span>
            <span className="text-2xl">
              <PiTelegramLogoLight />
            </span>
          </div>
          <div>
            <span>
              <BsThreeDots />
            </span>
          </div>
        </div>
        <div>
          <span className="text-2xl">
            <CiBookmark />
          </span>
        </div>
      </div>

      {/* down description  */}
      <div className="p-[15px] flex items-center gap-[6.5px]">
        <div>
          <Image
            src={userinfo[1].image}
            alt="comment"
            className="w-[17px] h-[17px] rounded-full"
          />
        </div>
        <div>
          <p className="font-normal text-[14px]">
            Liked by <span className="font-semibold">{userinfo[1].name}</span> and <span className="font-semibold">44,999 others</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
