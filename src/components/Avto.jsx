import React from 'react';
import moshina from '../assets/87666e71e5b01e92022004a6997be45b2752a057.png';

const Avto = () => {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#1c1c1c] via-[#400606] to-[#0f0f0f] text-white flex flex-col justify-between items-center px-4 py-8 overflow-hidden">
      
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: "url('/images/city-skyline.jpg')" }} 
      />

      <nav className="relative z-10 w-full max-w-4xl mx-auto">
        <ul className="flex justify-center items-center gap-6 md:gap-12 text-xs md:text-sm font-medium uppercase tracking-wider text-gray-300">
          <li className="hover:text-red-500 transition-colors cursor-pointer">Каталог авто</li>
          <li className="hover:text-red-500 transition-colors cursor-pointer">Trade-In</li>
          <li className="hover:text-red-500 transition-colors cursor-pointer">Экспресс Кредит</li>
          <li className="hover:text-red-500 transition-colors cursor-pointer">Контакты</li>
        </ul>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center text-center my-auto max-w-4xl w-full">
        
        <div className="relative flex items-center justify-center font-black text-[130px] sm:text-[190px] md:text-[250px] lg:text-[280px] leading-none tracking-tighter select-none w-full gap-[30px]">
     
          <span className="text-white">4</span>
          
         
          <div className="relative flex items-center justify-center text-white z-20 mx-[-5px] sm:mx-[-10px] md:mx-[-15px]">
        
            <span className="text-white">0</span>
 
            <div className="absolute w-[110%] sm:w-[115%] md:w-[120%] bottom-[12%] sm:bottom-[10%] left-1/2 -translate-x-1/2 z-30 pointer-events-none">
              <img className='w-[200px] ml-[30px] mb-[50px]' src={moshina} alt="" />
            </div>
          </div>
          
          
          <span className="text-white">4</span>
        </div>

       
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 tracking-wide mt-4">
          Страница не найдена!
        </h1>
        
        <p className="text-[11px] sm:text-xs md:text-sm text-gray-400 max-w-md md:max-w-xl leading-relaxed mb-8 px-4 font-light">
          «Мы запустили новый сайт, сделав его удобным и информативным. <br className="hidden sm:inline"/>
          Возможно, запрашиваемая Вами страница была перенесена или удалена. <br />
          Вы можете позвонить нам и получить квалифицированную помощь наших специалистов»
        </p>

        <button className="bg-[#cc0000] hover:bg-[#e60000] active:scale-95 text-white font-semibold text-[10px] sm:text-xs uppercase tracking-widest px-8 py-3.5 sm:px-12 sm:py-4 rounded-xs transition-all duration-200 shadow-xl shadow-red-900/30">
          На главную
        </button>
        
      </main>
      <div className="w-full h-4"></div>
    </div>
  );
};

export default Avto;