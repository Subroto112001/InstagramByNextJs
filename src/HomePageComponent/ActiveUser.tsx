import React from "react";
import User from "@/../public/User.jpg"
import Image from "next/image";
const ActiveUser = () => {
  const user = [
    { name: "Jhon Doe", image: User, status: "active" },
    { name: "Mia Doe", image: User, status: "active" },
    { name: "Pop Doe", image: User, status: "active" },
    { name: "Pop Doe", image: User, status: "active" },
  ];

    return (
      <div>
        <div className="flex gap-[30px] mt-[10px]">
          {user.map((user) => (
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 p-0.5">
                <div className="w-full h-full rounded-full bg-white p-0.5">
                  {/* Image Container */}
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={user.image}
                      alt="userimage"
                      className="rounded-full w-full h-full"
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
