import React from "react";
import Image from "next/image";
import "../app/globals.css";
import { userinfo } from "@/Helpers/User";

const ActiveUser = () => {
   


  return (
    <div>
      <div className="flex gap-[30px] py-[10px] border-b border-[rgba(0,0,0,0.10)] overflow-x-auto scrollbar-hide ">
        {userinfo.map((user, i) => (
          <div key={i} className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 p-0.5">
              <div className="w-full h-full rounded-full bg-white p-0.5">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={user.image}
                    alt="user"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveUser;
