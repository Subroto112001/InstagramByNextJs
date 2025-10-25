import ActiveUser from "@/HomePageComponent/ActiveUser";
import Header from "@/HomePageComponent/Header";
import Timeline from "@/HomePageComponent/Timeline";
import Image from "next/image";
import "./globals.css"
export default function Home() {
  return (
    <div className="container">
      <Header />
      <ActiveUser />
      <Timeline/>
    </div>
  );
}
