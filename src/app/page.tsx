import ActiveUser from "@/HomePageComponent/ActiveUser";
import Header from "@/HomePageComponent/Header";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container">
      <Header />
      <ActiveUser/>
    </div>
  );
}
