import React from 'react';
import contacts1 from "../../asadbek/assets/contacts1.png";
import about1 from "../../asadbek/assets/about1.png";
import { Link } from "react-router-dom";



const Contacts = () => {
  return (
    <div className="w-full bg-white font-sans text-[#333333] antialiased">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <p className="mb-2">
          <Link to="/" className="text-sm text-gray-400">Главная</Link> <span className="text-gray-300">/ Контакты</span>
        </p>

        {/* Page Title */}
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          Контакты
        </h1>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
          
          {/* Phone Section */}
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B22222]">
              {/* Phone Icon */}
              <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.74.6 1 1 0 011 1v3.59a1 1 0 01-1 1A16 16 0 013 4a1 1 0 011-1h3.59a1 1 0 011 1 11.72 11.72 0 00.6 3.74 1 1 0 01-.27 1.1l-2.2 2.2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-black sm:text-lg">Телефон</h3>
              <p className="mt-1 text-sm text-gray-500 sm:text-base">+7 (800) 551-94-31</p>
              <p className="text-sm text-gray-500 sm:text-base">+7 (495) 222-18-67</p>
            </div>
          </div>

          {/* Address Section */}
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B22222]">
              {/* Map Pin Icon */}
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-black sm:text-lg">Адрес</h3>
              <p className="mt-1 text-sm text-gray-500 sm:text-base">Россия, Москва, 38КМ МКАД, 6Бс1</p>
              <p className="mt-1 text-xs font-semibold text-[#B22222] sm:text-sm">
                GPS: <span className="font-medium text-gray-600">55.597068, 37.511805</span>
              </p>
            </div>
          </div>

          {/* Directions Section */}
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B22222]">
              {/* Route/Directions Icon */}
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-black sm:text-lg">Как проехать</h3>
              <ul className="mt-1 space-y-0.5 text-sm text-gray-500 sm:text-base">
                <li>
                  <a href="#" className="text-gray-500 underline decoration-gray-400 transition hover:text-black">
                    от МКАД (внутренняя сторона)
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-500 underline decoration-gray-400 transition hover:text-black">
                    от МКАД (внешняя сторона)
                  </a>
                </li>
                <li className="text-gray-400">из области, из центра</li>
              </ul>
            </div>
          </div>

        </div>

        {/* Map Container */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Static map placeholder rendering a real layout representation */}
          
          <img src={contacts1} alt="Map" className="scale-160 h-70 w-full sm:h-100" />
        </div>

        {/* "About Company" Section */}
        <div className="mt-12 md:mt-16">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
            
            {/* Text Content */}
            <div className="md:col-span-5 lg:col-span-5">
              <h2 className="mb-4 text-2xl font-bold text-black sm:text-3xl">
                О компании
              </h2>
              <p className="text-sm leading-relaxed text-gray-500 sm:text-base">
                Мы располагаем огромной торговой площадкой более 5000 квадратных метров, 
                у нас в наличии не менее 200 автомобилей как отечественного, так и иностранного 
                производства. В штате автосалона «Альтера» работают настоящие профессионалы, 
                которые знают особенности каждого конкретного автомобиля.
              </p>
            </div>

            {/* Slider / Image Showcase */}
            <div className="relative md:col-span-7 lg:col-span-7">
              <div className="overflow-hidden rounded-3xl shadow-sm">
                <img src={about1} alt="Showcase" className="h-70 w-full object-cover sm:h-100" />
              </div>
              
              {/* Slider Progress Indicators */}
              <div className="absolute bottom-4 left-1/2 flex w-[85%] -translate-x-1/2 gap-1.5 px-4">
                <div className="h-1 flex-1 rounded-full bg-[#B22222]"></div>
                <div className="h-1 flex-1 rounded-full bg-white/40"></div>
                <div className="h-1 flex-1 rounded-full bg-white/40"></div>
                <div className="h-1 flex-1 rounded-full bg-white/40"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Contacts;