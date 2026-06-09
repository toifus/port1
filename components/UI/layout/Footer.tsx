import Image from "next/image";
import Img from "@/public/alien-svgrepo-com.svg"
import Imgs from "@/public/checkmark-svgrepo-com.svg"
import { URL } from "next/dist/compiled/@edge-runtime/primitives/url";


export default function Header() {
  return (
    <div className="bg-black flex justify-center gap-200 pt-20 m-auto ">
        
        <div className="text-black bg-[url('https://i.pinimg.com/originals/08/7a/b7/087ab779ef05bb3d6ea12d52c2cefca1.gif')]  bg-cover bg-transparent bg-white p-4 rounded-2xl flex flex-col gap-4 justify-center items-center   ">
            <p className="text-2xl font-bold bg-white/50 rounded-full p-2">Портфолио ученика</p>
            <p className="bg-white/50 rounded-full p-2">Александрова Александра</p>
            <p className="bg-white/50 rounded-full p-2 items-center">ИС-15/9</p>
        </div>
        <div className="text-black bg-[url('https://i.pinimg.com/originals/08/7a/b7/087ab779ef05bb3d6ea12d52c2cefca1.gif')]  bg-cover bg-transparent bg-white p-4 rounded-2xl gap-2  flex flex-col justify-center items-center ">
            <p className="bg-white/50 p-1 rounded-2xl w-20">Связь со мной:</p>
            <p className="bg-white/50 p-1 rounded-2xl">Telegram - @hjwqi</p>
            <p className="bg-white/50 p-1 rounded-2xl">Email - abobrusikos@gmail.com</p>
        </div>

    </div>
  );
}
 