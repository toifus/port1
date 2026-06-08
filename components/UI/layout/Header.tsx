import Image from "next/image";
import Img from "@/public/alien-svgrepo-com.svg"
import Imgs from "@/public/checkmark-svgrepo-com.svg"
import { URL } from "next/dist/compiled/@edge-runtime/primitives/url";


export default function Header() {
  return (
    <div className=" text-[#000000] flex items-center justify-center gap-240 text-[24px] font-bold pt-2 pb-2">
        <div className="flex items-center gap-2 bg-white/40  p-2 rounded-2xl">
            <Image
                src={Img}
                width={24}
                height={48}
                alt=""
            />
            <p>Мое портфолио</p>
        </div>
        <div className="flex items-center bg-white/40 p-2 rounded-2xl gap-2">
            <p>Связь со мной</p>
            <Image
                src={Imgs}
                width={24}
                height={48}
                alt=""
            />
        </div>




    </div>
  );
}
