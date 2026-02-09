import { ArrowUpRight } from "lucide-react";

function HeroSection() {
  return (
    <div>
      <div className="flex flex-col md:flex-row items-center gap-20 rounded-2xl bg-[#151515] p-6 md:p-14">
        <div className="w-full md:w-1/2">
          <img src="/img1.png" alt="user Image" className="w-48 h-auto" />
          <h1 className="text-[#e8e2d1] text-8xl md:text-[10rem] ">Agents</h1>
          <div className="border-y border-[#383838] mt-8 ">
            <h2 className="text-[#b5b3b0] pt-6 text-xl">
              Deep insight,creative velocity, and full execution{" "}
              <br className="hidden md:block" />
              All powered by one powerful agent.
            </h2>
            <img
              src="/img2.png"
              alt="rate Image"
              className="w-100 h-auto py-6"
            />
          </div>
          <div className=" flex items-center gap-6 mt-8">
            <button className="bg-[#ee5b2b] text-sm md:text-base rounded-full py-3 px-6  text-[#611c08] font-bold ">
              Download - it's Free
            </button>
            <button className="text-[#bfbeb9] text-sm md:text-base flex items-center underline ">
              Our Pricing
              <ArrowUpRight className="inline ml-2" />
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <img src="/hero-img.png" alt="hero Image" className="w-full h-auto" />
        </div>
      </div>
      <img
        src="/brand-img.png"
        alt="brand Image"
        className="w-full h-auto mx-auto px-5 md:px-10 mt-2"
      />
    </div>
  );
}

export default HeroSection;
