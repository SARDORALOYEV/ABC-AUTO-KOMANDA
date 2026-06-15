import React, { useState } from 'react';
import Tayota from '../assets/b693425e64c9209af4423ca6dd5ba91639374f8f.png'; 
import taxi from '../assets/6e8cafd755d6ce79a656c4f84e43ae8cc62e9de6.png';

const Sravnenie = () => {
  const [activeTab, setActiveTab] = useState('new');

  const carsData = {
    new: [
      { id: 1, name: "Toyota Camry", spec: "2.5 AT Стандарт 2020", image: Tayota, engineVolume: "2487 см³" },
      { id: 2, name: "Toyota Camry", spec: "2.5 AT Стандарт 2020", image: Tayota, engineVolume: "2487 см³" },
      { id: 3, name: "Toyota Camry", spec: "2.5 AT Стандарт 2020", image: Tayota, engineVolume: "2487 см³" }
    ],
    used: [
      { id: 1, name: "Toyota Camry (С пробегом)", spec: "2.5 AT Элеганс 2018", image: Tayota, engineVolume: "2494 см³" },
      { id: 2, name: "Toyota Camry (С пробегом)", spec: "2.0 AT Стандарт 2017", image: Tayota, engineVolume: "1998 см³" }
    ],
 
    taxi: [
      { id: 1, name: "Lada Granta Liftback New", spec: "1.6 MT Comfort", image: taxi, engineVolume: "1596 см³" },
      { id: 2, name: "Lada Granta Liftback New", spec: "1.6 MT Comfort", image: taxi, engineVolume: "1596 см³" },
      { id: 3, name: "Lada Granta Liftback New", spec: "1.6 MT Comfort", image: taxi, engineVolume: "1596 см³" }
    ]
  };

  const specifications = [
    { key: "cost", label: "Стоимость" },
    { key: "discount", label: "Стоимость со скидкой" },
    { key: "condition", label: "Состояние" },
    { key: "region", label: "Регион" },
    { key: "brand", label: "Марка" },
    { key: "model", label: "Модель" },
    { key: "modification", label: "Модификация" },
    { key: "engine", label: "Тип двигателя" },
    { key: "kpp", label: "КПП" },
    { key: "body", label: "Тип кузова" },
    { key: "doors", label: "Кол-во дверей" },
    { key: "drive", label: "Тип привода" },
  ];

  const currentCars = carsData[activeTab] || [];

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans px-4 md:px-12 py-6 select-none">
      
  
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-6 mb-6 gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] tracking-tight">
            Сравнение
          </h1>
          
          <div className="flex items-center gap-2 text-xs md:text-sm font-medium">
            <button 
              onClick={() => setActiveTab('new')}
              className={`px-4 py-2 rounded-full transition-all ${activeTab === 'new' ? 'bg-[#e60000] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Новые авто <span className="ml-1 opacity-80">5</span>
            </button>
            <button 
              onClick={() => setActiveTab('used')}
              className={`px-4 py-2 rounded-full transition-all ${activeTab === 'used' ? 'bg-[#e60000] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              С пробегом <span className="ml-1 text-red-600 font-bold">3</span>
            </button>
            <button 
              onClick={() => setActiveTab('taxi')}
              className={`px-4 py-2 rounded-full transition-all ${activeTab === 'taxi' ? 'bg-[#e60000] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Такси <span className="ml-1 text-red-600 font-bold">2</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end md:self-center">
          <button className="w-8 h-8 rounded-sm bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-black transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button className="w-8 h-8 rounded-sm bg-[#e60000] flex items-center justify-center text-white hover:bg-red-700 transition-all shadow-md shadow-red-200">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      
      <div className="w-full overflow-x-auto scrollbar-thin">
        <div className="min-w-[900px] w-full">
          
          
          <div className="grid grid-cols-4 items-end border-b border-gray-100 pb-6 mb-2">
            <div className="pr-4 pb-4">
              <label className="flex items-center gap-3 cursor-pointer select-none group text-sm font-semibold text-gray-700">
                <input 
                  type="checkbox" 
                  defaultChecked
                  className="w-4 h-4 accent-[#e60000] border-gray-300 rounded focus:ring-red-500 cursor-pointer" 
                />
                <span className="group-hover:text-black transition-colors">Показать различия</span>
              </label>
            </div>

            {currentCars.map((car) => (
              <div key={car.id} className="px-4 relative group">
                <div className="absolute top-0 right-4 flex items-center gap-2 z-10 opacity-60 group-hover:opacity-100 transition-opacity">
                  <button className="text-gray-400 hover:text-red-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                  </button>
                  <button className="text-gray-400 hover:text-black transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>
                </div>

                <h3 className="font-bold text-base text-gray-900 leading-tight mb-1">{car.name}</h3>
                <p className="text-xs font-semibold text-gray-800 mb-3">{car.spec}</p>
                
                <div className="w-full h-28 flex items-center justify-center overflow-hidden">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full object-contain max-h-24 transform group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      if(activeTab === 'taxi') {
                        e.target.src = "https://via.placeholder.com/260x100/fef08a/000000?text=Lada+Granta+Taxi";
                      } else {
                        e.target.src = "https://via.placeholder.com/260x100/f3f4f6/000000?text=Toyota+Camry";
                      }
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col text-[13px]">
            {specifications.map((spec, index) => (
              <div 
                key={spec.key} 
                className={`grid grid-cols-4 items-center py-3.5 border-b border-gray-100/50 transition-colors hover:bg-gray-50/80 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
              >
                <div className="font-bold text-gray-500 pr-4">
                  {spec.label}
                </div>

                {currentCars.map((car) => (
                  <div key={car.id} className="text-gray-900 px-4 font-medium">
                    {spec.key === "engine" || spec.key === "modification" ? car.engineVolume : "1368 см³"}
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};

export default Sravnenie;