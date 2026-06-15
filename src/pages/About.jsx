import { useState } from "react";
import { Link } from "react-router-dom";
import about1 from "../../asadbek/assets/about1.png";
import about2 from "../../asadbek/assets/about2.png";
import Comp1 from "../../asadbek/ImageUploadZone";
import Comp2 from "../../asadbek/PricingAndSubmitForm";


const photos = [0, 1, 2];

const banks = [
  {
    name: "СБЕРБАНК",
    logo: (
      <div className="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#21A038" strokeWidth="2" />
          <path d="M8 12l3 3 5-5" stroke="#21A038" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="text-[#21A038] text-sm font-bold tracking-tight">
          СБЕР БАНК
        </span>
      </div>
    ),
  },
  {
    name: "ВТБ",
    logo: (
      <span className="text-[#003087] text-base font-bold tracking-widest flex items-center">≡ ВТБ</span>
    ),
  },
  {
    name: "Альфа-Банк",
    logo: (
      <div className="flex items-center gap-1">
        <span className="text-[#EF3124] text-xl font-bold pb-0.5 border-b-2 border-[#EF3124]">A</span>
        <span className="text-sm font-semibold text-gray-800">Альфа-Банк</span>
      </div>
    ),
  },
  {
    name: "СБЕРБАНК 2",
    logo: (
      <div className="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#21A038" strokeWidth="2" />
          <path d="M8 12l3 3 5-5" stroke="#21A038" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="text-[#21A038] text-sm font-bold tracking-tight">
          СБЕР БАНК
        </span>
      </div>
    ),
  },
];



function PhotoPlaceholder({ variant }) {
  const numbers = ["#1", "#2", "#3"];
}

function NavButtons() {
  return (
    <div className="flex gap-2">
      <button className="w-9 h-9 rounded bg-gray-100 text-gray-400 flex justify-center text-xl hover:bg-gray-200 transition">
        ‹
      </button>
      <button className="w-9 h-9 rounded bg-[#cc1e1e] text-white flex justify-center text-xl hover:bg-[#b01a1a] transition">
        ›
      </button>
    </div>
  );
}



export default function About() {
  return (
    <div className=" min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <p className="mb-2">
          <Link to="/" className="text-sm text-gray-400">Главная</Link> <span className="text-gray-300">/ О компании</span>
        </p>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-gray-900">О компании</h1>

        
        {/* Divider */}
        <div className="border-t border-[#e1e1e1] mb-10 sm:mb-12" />


        {/* Body text */}
        <p className="text-sm leading-relaxed text-gray-700 mb-4">
          Официальный дилер Азимут Варшавка предлагает широкий выбор автомобилей различных цветов и
          комплектаций на самых выгодных условиях. На территории автосалона представлено свыше
          двухсот новых автомобилей и с пробегом. Среди ассортимента представленных автомобилей
          встречаются наиболее популярные представители европейского, азиатского и российского
          производства. Для каждого клиента в нашем автосалоне предоставляется полная персональная
          консультация по любому из представленных автомобилей. Подробнее о представленных в салоне
          моделях Вы можете узнать на сайте и у наших менеджеров.
        </p>

        <p className="text-sm leading-relaxed text-gray-700 mb-3">
          Выбирая автосалон Азимут Варшавка Вы получаете:
        </p>

        <ul className="mb-4 space-y-1">
          {[
            "самые выгодные цены на автомобили в Москве;",
            "возможность выбора автомобилей более чем из двухсот моделей различных цветов и комплектаций;",
            "приобретение автомобилей с пробегом, прошедших предпродажную подготовку и юридическую экспертизу;",
            "быстрое и качественное оформление документов;",
            "высокий уровень сервиса и индивидуальный подход;",
            "выгодное приобретение автомобиля по программам Trade-in и утилизация;",
            "сотрудничество с самыми крупными банками Москвы, предлагающими наиболее выгодные условия кредитования;",
            "возможность участия в программах льготного кредитования «Семейный автомобиль», и «Первый автомобиль», а также льготные условия для медицинских работников и тех, кто сдает свой автомобиль по программе Trade-in в счёт оплаты первоначального взноса;",
            "акции и подарки от автосалона при покупке автомобиля.",
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-[#cc1e1e] mt-1.5 text-[7px] shrink-0">●</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm leading-relaxed text-gray-700 mb-3">
          Все вопросы о наличии, цветах и комплектациях автомобилей, а также по работе автосалона
          Вы всегда можете узнать по телефону, указанному на сайте, а также при помощи формы
          обратной связи.
        </p>
        <p className="text-sm leading-relaxed text-gray-700 mb-3">
          Мы ценим каждого клиента и гарантируем высокий уровень сервиса!
        </p>
        <p className="text-sm leading-relaxed text-gray-700 mb-8">
          Азимут Варшавка — с нами Вам покорятся все направления!
        </p>

        {/* Photos Section */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Фото автосалона</h2>
          <NavButtons />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {photos.map((v) => (
            <div key={v} className="rounded-lg overflow-hidden aspect-[4/3] bg-gray-200">
              <img src={about1} alt={`Photo ${v + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Left: number + stats */}
            <div className="flex flex-col items-center sm:items-start">
              <span className="text-[100px] sm:text-[120px] font-bold text-[#cc1e1e] leading-none">
                12
              </span>
              <span className="text-[#cc1e1e] font-medium text-base mt-1">
                Городов присутствия
              </span>

              <div className="flex gap-8 mt-6">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-11 h-11 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M20 21a8 8 0 1 0-16 0" />
                      <path d="M15 8h1a2 2 0 0 1 0 4h-1" />
                      <path d="M18 8v4" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">1000</span>
                  <span className="text-xs text-gray-400">работников</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-11 h-11 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">20 лет</span>
                  <span className="text-xs text-gray-400">на рынке</span>
                </div>
              </div>

            </div>

            {/* Right: placeholder */}
            <img src={about2} alt="Stats" className="w-full aspect-[1.6/1] rounded-lg" />
          </div>
        </div>

        {/* Banks Section */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Банки-партнёры</h2>
          <NavButtons />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {banks.map((bank, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-lg p-4 flex items-center justify-center min-h-[64px]"
            >
              {bank.logo}
            </div>
          ))}
        </div>
      </div>
      {/* <Comp1 />
      <Comp2 /> */}
    </div>
  );
}