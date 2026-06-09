import Image from "next/image";
import Img from "@/public/alien-svgrepo-com.svg"
import Imgs from "@/public/checkmark-svgrepo-com.svg"
import { URL } from "next/dist/compiled/@edge-runtime/primitives/url";
import Img1 from '@/public/1.png'
import Img2 from '@/public/2.png'
import Img3 from '@/public/i.webp'


export default function Header() {
  return (
    <div className="bg-white/90 flex justify-center pt-20 ">

        <div className="flex flex-col gap-8 ">
            
        <Image className="rounded-2xl"
            src={Img1}
            width={600}
            height={20}
            alt=""
        />
        <Image className="rounded-2xl"
            src={Img2}
            width={600}
            height={20}
            alt=""
        />
        <Image className="rounded-2xl"
            src={Img3}
            width={600}
            height={20}
            alt=""
        />   
        </div>

        



    </div>
  );
}
