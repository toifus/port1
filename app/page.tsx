import Image from "next/image";
import Header from "@/components/UI/layout/Header";
import Img from "@/public/bbe9c9969f40122292dd33b38371e1b6.jpg"
import { Url } from "next/dist/shared/lib/router/router";
import Vec from '@/public/Vector.svg'
import Vec2 from '@/public/Vector (1).svg'
import Card from '@/components/UI/layout/Card'
import Footer from '@/components/UI/layout/Footer'

export default function Home() {
  return (
    <div className="bg-[url('https://i.pinimg.com/originals/08/7a/b7/087ab779ef05bb3d6ea12d52c2cefca1.gif')]  bg-cover bg-transparent ">
      
      <Header/>
    <div className="bg-cover pb-25 flex pl-[125px] pt-20 ">
      <div className=" text-black flex gap-[550px] pt-16 m-auto container">

        <div className="flex flex-col w-110 p-3 rounded-2xl bg-white/40 bg-opacity-[200] gap-4">
          <p className="text-2xl font-bold">Александр Александров</p>
          <p className="`z">Добро пожаловать в мое цифровое пространство. <br /> Я совмещаю учебу на первом курсе университета <br /> с глубоким изучением 3D-моделирования. <br /> Основной рабочий инструмент — Blender. <br /> В нем я прохожу весь пайплайн: от поиска референсов <br /> и блокинга до финального композитинга и рендера в Cycles / Eevee.</p>
        </div>
        
        <div className="flex flex-col w-110 p-3 rounded-2xl bg-white/50 gap-4">
          <p className="font-bold text-2xl">Ключевые направления в моих работах:</p>
          <p>Hard-Surface & Props: Создание предметов <br /> окружения, техники  и элементов интерьера. <br /> Слежу за чистой топологией и правильным распределением полигонов.</p>
        </div>

      </div>      
    </div>

    <Image
      src={Vec}
      width={2600}
      height={86}
      alt=""
    />


    <Image className="bg-white/90"
      src={Vec2}
      width={2600}
      height={86}
      alt=""
    />
    <div className="bg-white/90 pt-10">
      <p className="flex text-3xl text-[#000000] font-bold justify-center">Мои завершенные работы</p>
    </div>
    
    <div>
      <Card/>
    </div>

    <Image className="bg-white/90 m-auto w-full"
      src={Vec}
      width={2600}
      height={86}
      alt=""
    />


    <Image className="bg-black m-auto w-full"
      src={Vec2}
      width={2600}
      height={86}
      alt=""
    />
    
    <Footer/>
    <Image className="bg-black pt-20 m-auto w-full"
      src={Vec}
      width={2600}
      height={86}
      alt=""
    />


    <Image className="bg-black m-auto w-full"
      src={Vec2}
      width={2600}
      height={86}
      alt=""
    />
      <div>
        
        <div className="bg-black text-4xl flex flex-col gap-2 items-center pt-70 pb-20">
            <p className="font-bold pt-2">У меня не бывает ошибок</p>
            <p className="font-bold pt-2">Я не такой же человек как вы,</p>
            <p className="font-bold pt-2">Я сильнее,</p>
            <p className="font-bold pt-2">Я умнее,</p>
            <p className="font-bold pt-2">Я лучше.</p>
        </div>

      </div>


    </div>
      
    



  );
}
