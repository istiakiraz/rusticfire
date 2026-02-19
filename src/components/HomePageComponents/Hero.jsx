import { Button } from "@/components/ui/button";
import heroImg from "../../assets/Img/heroImg.png";
import ArrowDownSvg from "../Svg/ArrowDownSvg";
import PrimaryBtn from "../common/PrimaryBtn";
import { useSelector } from "react-redux";

export default function Hero() {

  const accessToken = useSelector((state) => state?.userToken?.value);

  return (
    <section className="relative  lg:-mt-40 md:-mt-60 -mt-25 md:min-h-[800px] pt-35 pb-10  md:py-40 px-5 lg:px-0 flex items-center justify-center text-white overflow-hidden">
      {/* Background Image + Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Solar Panel Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10  2xl:w-9/12 mx-auto   text-center md:text-left">
        <h1 className="lg:text-7xl text-4xl md:text-5xl text-center  font-bold mb-4 ">
          Your Fire, Your Space, Your Style
        </h1>
        <p className=" text-center lg:text-3xl mb-6 text-gray-200">
          Premium Quality, Expert service, Make every space feel like home
        </p>
        <div className="flex justify-center">

    {
      accessToken?  <PrimaryBtn
            text="Shop Now"
            href="/all-products"
            icon={<ArrowDownSvg />}
            className="w-fit"
          /> : <PrimaryBtn
            text="Join Now"
            href="/auth/create-account"
            icon={<ArrowDownSvg />}
            className="w-fit"
          />
    }

          {/* <PrimaryBtn
            text="Join Now"
            href="/auth/create-account"
            icon={<ArrowDownSvg />}
            className="w-fit"
          /> */}
        </div>
      </div>
    </section>
  );
}
