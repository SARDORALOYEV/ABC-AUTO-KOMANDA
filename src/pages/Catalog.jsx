import React, { useState } from "react";
import Kia from "../assets/Kia.png";
import Ikkinchi from "../assets/Ikkinchi.png";
import Uchinchi from "../assets/Uchinchi.png";
import Tortinchi from "../assets/Tortinchi.png";
import Beshinchi from "../assets/Beshinchi.png";
import Oltinchi from "../assets/Oltinchi.png";
import Yettinchi from "../assets/Yettinchi.png";
import Sakkizinchi from "../assets/Sakkizinchi.png";
import Toqqizinchi from "../assets/Toqqizinchi.png";
import Oninchi from "../assets/Oninchi.png";
import Onbirinchi from "../assets/Onbirinchi.png";
import OnIkkinchi from "../assets/OnIkkinchi.png";
import OnUchinchi from "../assets/OnUchinchi.png";
import OnTortinchi from "../assets/OnTortinchi.png";
import OnBeshinchi from "../assets/OnBeshinchi.png";
import OnOltinchi from "../assets/OnOltinchi.png";
import OnYettinchi from "../assets/OnYettinchi.png";
import OnSakkizinchi from "../assets/OnSakkizinchi.png";
import OnToqqizinchi from "../assets/OnToqqizinchi.png";
import Yigirmanchi from "../assets/Yigirmanchi.png";
import YigirmaBirinchi from "../assets/YigirmaBirinchi.png";
import YigirmaIkkinchi from "../assets/YigirmaIkkinchi.png";
import YigirmaUchinchi from "../assets/YigirmaUchinchi.png";
import YigirmaTortinchi from "../assets/YigirmaTortinchi.png";
import YigirmaBeshinchi from "../assets/YigirmaBeshinchi.png";
import YigirmaOltinchi from "../assets/YigirmaOltinchi.png";
import YigirmaYettinchi from "../assets/YigirmaYettinchi.png";
import YigirmaSakkizinchi from "../assets/YigirmaSakkizinchi.png";
import YigirmaToqqizinchi from "../assets/YigirmaToqqizinchi.png";
import Ottizinchi from "../assets/Ottizinchi.png";
import OttizBirinchi from "../assets/OttizBirinchi.png";
import OttizIkkinchi from "../assets/OttizIkkinchi.png";
import OttizUchinchi from "../assets/OttizUchinchi.png";
import OttizTortinchi from "../assets/OttizTortinchi.png";
import OttizBeshinchi from "../assets/OttizBeshinchi.png";
import OttizOltinchi from "../assets/OttizOltinchi.png";
import OttizYettinchi from "../assets/OttizYettinchi.png";
import Yure from "../assets/Yure.png";
import Reyting from "../assets/Reyting.png";
import Gift from "../assets/Gift.png";
import BgImg from "../assets/BgImg.png";
import Skoda from "../assets/Skoda.png";
import Mator from "../assets/Mator.png";
import Zaprafka from "../assets/Zaprafka.png";
import Skorist from "../assets/Skorist.png";
import Time from "../assets/Time.png";

const Catalog = () => {
  const [maxPrice, setMaxPrice] = useState(500);
  const [bodyType, setBodyType] = useState("");
  const [gearbox, setGearbox] = useState("");

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pt-7">
        <h4 className="text-sm font-medium text-gray-400">
          Главная / Каталог авто
        </h4>
        <h1 className="text-4xl font-bold text-gray-950 mt-3">Каталог авто</h1>
      </div>

      <div className="max-w-7xl mx-auto bg-gray-200 px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6 rounded-2xl">
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-5 content-start">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img src={Kia} alt="Kia" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Kia</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Ikkinchi} alt="Brilliance" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Brilliance</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Uchinchi} alt="Citroen" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Citroen</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Tortinchi} alt="Ford" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Ford</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Beshinchi} alt="Haima" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Haima</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Oltinchi} alt="Lifan" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Lifan</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Yettinchi} alt="Peugeot" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Peugeot</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Sakkizinchi} alt="UAZ" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">UAZ</span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img src={Toqqizinchi} alt="Hyundai" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Hyundai</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Oninchi} alt="Changan" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Changan</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Onbirinchi} alt="Datsun" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Datsun</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnIkkinchi} alt="Foton" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Foton</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnUchinchi} alt="Haval" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Haval</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnTortinchi} alt="Mazda" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Mazda</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnBeshinchi} alt="Ravon" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Ravon</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnOltinchi} alt="Zotye" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Zotye</span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img src={OnYettinchi} alt="Skoda" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Skoda</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnSakkizinchi} alt="Chery" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Chery</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OnToqqizinchi} alt="Dongfeng" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Dongfeng</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Yigirmanchi} alt="GAC" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">GAC</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaBirinchi} alt="Honda" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Honda</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaIkkinchi} alt="Mitsubishi" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Mitsubishi</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaUchinchi} alt="Renault" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Renault</span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img src={YigirmaTortinchi} alt="Volkswagen" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Volkswagen</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaBeshinchi} alt="CheryExeed" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">CheryExeed</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaOltinchi} alt="DW Hower" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">DW Hower</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaYettinchi} alt="Geely" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Geely</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaSakkizinchi} alt="JAC" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">JAC</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={YigirmaToqqizinchi} alt="Nissan" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Nissan</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={Ottizinchi} alt="SsangYong" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">SsangYong</span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img src={OttizBirinchi} alt="Toyota" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Toyota</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OttizIkkinchi} alt="Chevrolet" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Chevrolet</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OttizUchinchi} alt="FAW" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">FAW</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OttizTortinchi} alt="Great Wall" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Great Wall</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OttizBeshinchi} alt="Lada" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Lada</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OttizOltinchi} alt="Opel" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Opel</span>
            </div>
            <div className="flex items-center gap-3">
              <img src={OttizYettinchi} alt="Suzuki" className="w-8 h-8 object-contain" />
              <span className="text-sm font-medium text-gray-800">Suzuki</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 p-5 rounded-xl border border-gray-200 h-fit">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Быстрый подбор авто</h2>
          <div className="mb-5">
            <div className="flex justify-between text-xs font-semibold text-gray-700 mb-2">
              <span>Цена</span>
              <span className="text-gray-950">0 - {maxPrice}т</span>
            </div>
            <input
              type="range"
              min="0"
              max="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full accent-red-600 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>0</span>
              <span>100т</span>
              <span>200т</span>
              <span>300т</span>
              <span>400т</span>
              <span>500т</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2.5 text-gray-700 outline-none cursor-pointer"
              >
                <option value="">Тип кузова</option>
                <option value="suv">Внедорожник</option>
                <option value="sedan">Седан</option>
                <option value="hatchback">Хэтчбек</option>
                <option value="liftback">Лифтбек</option>
                <option value="wagon">Универсал</option>
                <option value="minivan">Минивэн</option>
                <option value="crossover">Кроссовер</option>
                <option value="van">Фургон</option>
              </select>
            </div>
            <div>
              <select
                value={gearbox}
                onChange={(e) => setGearbox(e.target.value)}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg p-2.5 text-gray-700 outline-none cursor-pointer"
              >
                <option value="">Коробка</option>
                <option value="auto">Автомат</option>
                <option value="manual">Механика</option>
              </select>
            </div>
          </div>

          <button className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-lg transition duration-200 shadow-sm">
            Показать 73
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6 lg:grid-cols-3 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <CarCard
              key={index}
              Yure={Yure}
              Reyting={Reyting}
              Gift={Gift}
              BgImg={BgImg}
              Skoda={Skoda}
              Mator={Mator}
              Zaprafka={Zaprafka}
              Skorist={Skorist}
              Time={Time}
            />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button className="rounded-full bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-sm font-semibold shadow-lg transition">
            Показать ещё
          </button>
        </div>
      </div>

      <div className="bg-white pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 max-w-[1000px]">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-950 mb-4 tracking-tight">
              Заголовок
            </h1>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed text-justify">
              Современные автомобили становятся всё более технологичными и комфортными. 
              Производители уделяют особое внимание безопасности, экономичности и экологичности 
              транспортных средств. Многие машины оснащаются интеллектуальными системами помощи водителю, 
              мультимедийными комплексами и гибридными двигателями. Благодаря новым технологиям 
              автомобили становятся удобнее для повседневного использования и дальних поездок.
            </p>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-950 mb-3 tracking-tight">
              Подзаголовок
            </h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed text-justify">
              Электромобили стремительно набирают популярность во всём мире. Они отличаются 
              низким уровнем шума, отсутствием вредных выбросов и меньшими затратами на обслуживание. 
              Крупные автомобильные компании активно инвестируют в разработку новых аккумуляторов и 
              увеличение запаса хода, делая электрический транспорт более доступным для покупателей.
            </p>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-950 mb-3 tracking-tight">
              Подзаголовок
            </h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed text-justify">
              Спортивные автомобили привлекают внимание своим уникальным дизайном и мощными двигателями. 
              Они способны развивать высокую скорость и обеспечивать отличную управляемость на дороге. 
              Крупные спортивные автомобили создаются с использованием современных материалов и передовых 
              инженерных решений, что делает их символом производительности и технического прогресса.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CarCard = ({ Yure, Reyting, Gift, BgImg, Skoda, Mator, Zaprafka, Skorist, Time }) => {
  return (
    <div className="w-full max-w-[600px] bg-white rounded-[32px] p-6 shadow-xl font-sans relative overflow-hidden border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-[28px] sm:text-[32px] font-bold text-[#212529] leading-tight">
            Skoda Octavia
          </h2>
          <h3 className="text-[28px] sm:text-[32px] font-bold text-[#212529] leading-tight">
            1.6 MPI MT Active
          </h3>
        </div>
        <div className="flex items-center gap-1.5 pt-2">
          <img src={Yure} alt="Like" className="w-6 h-6 object-contain cursor-pointer" />
          <img src={Reyting} alt="Rating" className="h-6 object-contain" />
        </div>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="bg-[#D30000] text-white px-5 py-2 rounded-r-full rounded-l-md font-semibold text-xs sm:text-sm">
          Предложение дня
        </div>
        <div className="text-[10px] sm:text-xs text-[#D30000] font-bold uppercase tracking-wide leading-tight">
          Выгода <br /> до 300 000 ₽
        </div>
      </div>

      <div 
        className="relative min-h-[220px] bg-no-repeat bg-right-bottom bg-contain mb-6"
        style={{ backgroundImage: `url(${BgImg})` }}
      >
        <div className="flex flex-col gap-3 max-w-[180px] relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-[#212529] p-2.5 rounded-full flex items-center justify-center shrink-0 w-10 h-10">
              <img src={Gift} alt="Gift" className="w-5 h-5" />
            </div>
            <p className="text-[11px] font-medium text-[#212529] leading-tight">
              Оборудование <br /> <span className="text-[#D30000] font-bold">в подарок</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#212529] p-2.5 rounded-full flex items-center justify-center shrink-0 w-10 h-10">
              <img src={Gift} alt="Gift" className="w-5 h-5" />
            </div>
            <p className="text-[11px] font-medium text-[#212529] leading-tight">
              КАСКО <br /> <span className="text-[#D30000] font-bold">в подарок</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#212529] p-2.5 rounded-full flex items-center justify-center shrink-0 w-10 h-10">
              <img src={Gift} alt="Gift" className="w-5 h-5" />
            </div>
            <p className="text-[11px] font-medium text-[#212529] leading-tight">
              Комплект резины <br /> <span className="text-[#D30000] font-bold">в подарок</span>
            </p>
          </div>
        </div>

        <img 
          src={Skoda} 
          alt="Skoda Octavia" 
          className="absolute right-0 bottom-0 w-[72%] object-contain z-10"
        />
      </div>

      <div className="flex justify-between items-baseline mb-5 flex-wrap gap-2">
        <div className="text-[26px] sm:text-[28px] font-black text-[#212529]">
          от 1 615 000 ₽
        </div>
        <div className="text-xs sm:text-sm text-[#212529] font-medium">
          Кредит <span className="text-sm sm:text-base font-bold">от 115 000 ₽/мес.</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-6">
        <div className="border border-gray-200 rounded-full py-2 px-1 sm:px-3 flex items-center justify-center gap-1 bg-white">
          <img src={Mator} alt="Motor" className="w-4 h-4 sm:w-5 h-5 object-contain" />
          <span className="text-[10px] sm:text-xs font-semibold text-gray-700">115 л.с.</span>
        </div>

        <div className="border border-gray-200 rounded-full py-2 px-1 sm:px-3 flex items-center justify-center gap-1 bg-white">
          <img src={Zaprafka} alt="Fuel" className="w-4 h-4 sm:w-5 h-5 object-contain" />
          <span className="text-[10px] sm:text-xs font-semibold text-gray-700">5.3 л/км</span>
        </div>

        <div className="border border-gray-200 rounded-full py-2 px-1 sm:px-3 flex items-center justify-center gap-1 bg-white">
          <img src={Skorist} alt="Speed" className="w-4 h-4 sm:w-5 h-5 object-contain" />
          <span className="text-[10px] sm:text-xs font-semibold text-gray-700">189 км/ч</span>
        </div>

        <div className="border border-gray-200 rounded-full py-2 px-1 sm:px-3 flex items-center justify-center gap-1 bg-white">
          <img src={Time} alt="Time" className="w-4 h-4 sm:w-5 h-5 object-contain" />
          <span className="text-[10px] sm:text-xs font-semibold text-gray-700">10,3 с.</span>
        </div>
      </div>

      <div className="flex h-12 sm:h-14 rounded-xl overflow-hidden font-bold text-xs sm:text-sm text-center">
        <button className="flex-1 bg-[#D30000] text-white flex items-center justify-center relative pr-4" style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)' }}>
          Резерв онлайн
        </button>
        <button className="flex-1 bg-[#212529] text-white flex items-center justify-center relative -ml-4 px-4" style={{ clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0% 100%)' }}>
          Купить
        </button>
        <button className="flex-1 bg-[#76787A] text-white flex items-center justify-center -ml-4" style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)' }}>
          Подробнее
        </button>
      </div>
    </div>
  );
};

export default Catalog;