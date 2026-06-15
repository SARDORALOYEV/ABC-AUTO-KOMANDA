import insurance1 from "../../asadbek/assets/insurance1.jpg";
import insurance2 from "../../asadbek/assets/insurance2.png";
import insurance3 from "../../asadbek/assets/insurance3.png";
import insurance4 from "../../asadbek/assets/insurance4.png";



function NavButtons() {
  return (
    <div className="flex gap-2">
      <button className="w-9 h-9 rounded bg-gray-100 text-gray-400 flex justify-center text-xl hover:bg-gray-200 transition">‹</button>
      <button className="w-9 h-9 rounded bg-[#cc1e1e] text-white flex justify-center text-xl hover:bg-[#b01a1a] transition">›</button>
    </div>
  );
}

function CheckItem({ text }) {
  return (
    <div className="flex items-start gap-2">
      <div className="mt-0.5 w-4 h-4 rounded-full bg-[#cc1e1e] flex items-center justify-center shrink-0">
        <svg width="8" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span className="text-xs text-gray-700 leading-relaxed">{text}</span>
    </div>
  );
}

function ArrowItem({ text }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-[#cc1e1e] font-bold text-sm shrink-0 mt-0.5">→</span>
      <span className="text-sm text-gray-700 leading-relaxed">{text}</span>
    </div>
  );
}

const kaskoPlans = [
  {
    title: "Доступное КАСКО",
    items: [
      "Единый тариф независимо от стажа и возраста - 1,9%",
      "Защита по основным рискам: угон, полная гибель, ДТП с участием третьих лиц, в котором установлена вина клиента",
      "Необходимый уровень защиты по доступной цене",
      "Нет ограничений по допущенным к управлению",
    ],
  },
  {
    title: "Оптимальное КАСКО",
    items: [
      "Выгода до 20% от стоимости полного КАСКО",
      "Полная страховая защита по рискам «Угон» и «Ущерб»",
      "Первый страховой случай покрывается без ограничений",
      "Со 2-го страхового случая применяется безусловная франшиза",
      "Индивидуальный выгодный тариф для каждого клиента",
    ],
  },
  {
    title: "Полное КАСКО",
    items: [
      "Полная защита по рискам «Угон» и «Ущерб»",
      "Возможность выбора франшизы при покупке за наличные",
      "Индивидуальный выгодный тариф для каждого клиента",
    ],
  },
];

const partners = ["АЛЬФАСТРАХОВАНИЕ", "ВСК страховой дом", "СОВКОМБАНК СТРАХОВАНИЕ", "РОСГОССТРАХ"];

export default function Insurance() {
  return (
    <div className="bg-white min-h-screen font-sans">

      {/* ── HERO ── */}
      <div className="relative w-full min-h-[280px] sm:min-h-[400px] bg-gray-300 overflow-hidden">
        {/*
          Replace this div with your own <img> or CSS background:
          e.g. <img src="/your-hero.jpg" className="absolute inset-0 w-full h-full object-cover" alt="" />
        */}
        <img src={insurance1} alt="Insurance" className="absolute inset-0 w-full h-full object-cover" />

        <div className="relative z-10 px-4 pt-10 pb-6 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <p className="text-xs text-gray-300 mb-4">Главная &nbsp;/&nbsp; Каталог авто &nbsp;/&nbsp; Toyota</p>

          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mb-2">
            Страховые полисы<br />без комиссий и надбавок
          </h1>
          <p className="text-xs sm:text-sm text-gray-200 mb-5 max-w-xs">
            Расчет сразу в нескольких компаниях и официальное оформление страхового полиса
          </p>

          {/* Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-md">
            {[
              "ОСАГО для такси",
              "Гарантия самой низкой цены полиса",
              "Официальные полисы",
              "Оплата после проверки",
              "На все категории A B C D E",
              "Возможен безналичный расчёт",
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-[#cc1e1e] flex items-center justify-center shrink-0">
                  <svg width="8" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[11px] text-white leading-tight">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── LEAD FORM ── */}
      <div className="max-w-6xl mx-auto -translate-y-1/2 bg-white rounded-xl shadow-lg sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="shrink-0">
            <p className="font-semibold text-gray-900 text-sm">Получите специальную цену</p>
            <span className="inline-block mt-1 bg-[#cc1e1e] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              Только до 10.10.21
            </span>
          </div>
          <input
            className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-[#cc1e1e]"
            placeholder="Ваше имя"
          />
          <input
            className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-[#cc1e1e]"
            placeholder="Ваш телефон"
          />
          <button className="bg-[#cc1e1e] hover:bg-[#b01a1a] text-white text-xs font-bold px-4 py-2.5 rounded transition whitespace-nowrap">
            ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ
          </button>
        </div>
        <p className="text-[10px] text-gray-400 mt-2">
          Нажимая кнопку "Получить скидку" Вы даёте согласие на обработку своих персональных данных
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">

        {/* ── KASKO / OSAGO CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border border-gray-100 rounded-xl p-4 flex items-center gap-4 bg-white shadow-sm">
            <img src={insurance4} className="w-20 h-20 object-fit rounded-lg shrink-0" />
            <div className="flex-1">
              <p className="font-bold text-gray-900 mb-0.5">КАСКО</p>
              <p className="text-xs text-gray-500">Страхование транспортного средства от ущерба, хищения и угона</p>
            </div>
            <button className="bg-[#cc1e1e] hover:bg-[#b01a1a] text-white text-xs font-bold px-4 py-2 rounded transition">
              РАССЧИТАТЬ
            </button>
          </div>
          <div className="border border-gray-100 rounded-xl p-4 flex items-center gap-4 bg-white shadow-sm">
            <img src={insurance3} alt="ОСАГО" className="w-20 h-20 object-fit rounded-lg shrink-0" />
            <div className="flex-1">
              <p className="font-bold text-gray-900 mb-0.5">ОСАГО</p>
              <p className="text-xs text-gray-500">Обязательное страхование автогражданской ответственности</p>
            </div>
            <button className="bg-[#cc1e1e] hover:bg-[#b01a1a] text-white text-xs font-bold px-4 py-2 rounded transition">
              РАССЧИТАТЬ
            </button>
          </div>
        </div>

        {/* ── OSAGO SECTION ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Оформить ОСАГО легко и удобно
            </h2>
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              Полис ОСАГО — это обязательное страхование автогражданской ответственности за
              причинение вреда жизни, здоровью и имуществу третьих лиц при эксплуатации автомобиля.
            </p>
            <p className="text-sm font-bold text-gray-900 mb-3">Преимущества электронного полиса</p>
            <div className="space-y-2.5 mb-6">
              <ArrowItem text="Нет необходимости посещать офис для оформления или продления полиса ОСАГО" />
              <ArrowItem text="Отсутствуют риски потерять бумажный экземпляр страховки. Полис всегда в почтовом ящике клиента" />
              <ArrowItem text="100% гарантия достоверности полиса (аналог бумажного экземпляра)" />
              <ArrowItem text="Надёжная защита сведений клиента и его операций по оформлению и оплате страховки. Отсутствует риск мошенничества (только отобранные страховщики)" />
            </div>
            <button className="bg-[#cc1e1e] hover:bg-[#b01a1a] text-white text-sm font-bold px-6 py-3 rounded transition">
              ОФОРМИТЬ ПОЛИС
            </button>
          </div>

          {/* OSAGO image */}
          <img src={insurance2} alt="OSAGO" className="w-full rounded-xl object-cover" />
        </div>

        {/* ── KASKO PLANS ── */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Выбрать своё КАСКО просто и выгодно
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {kaskoPlans.map((plan) => (
              <div key={plan.title} className="border border-gray-100 rounded-xl p-5 bg-[#EFF0F0] shadow-sm flex flex-col">
                <p className="font-bold text-gray-900 mb-4">{plan.title}</p>
                <div className="space-y-2.5 flex-1">
                  {plan.items.map((item, i) => (
                    <CheckItem key={i} text={item} />
                  ))}
                </div>
                <button className="mt-6 w-full bg-[#cc1e1e] hover:bg-[#b01a1a] text-white text-xs font-bold py-2.5 rounded transition">
                  ОФОРМИТЬ ПОЛИС
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ── PARTNERS ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Наши партнёры</h2>
            <NavButtons />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {partners.map((p) => (
              <div key={p} className="border border-gray-100 rounded-lg p-4 flex items-center justify-center min-h-[64px] bg-[#EFF0F0]">
                <span className="text-xs font-bold text-[#990032] text-center">{p}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}