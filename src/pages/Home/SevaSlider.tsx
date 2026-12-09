import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useLanguage } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { SEVAS_LIST } from '../../data/sevas';

const SevaSlider: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  return (
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={reducedMotion ? false : { delay: 5500, disableOnInteraction: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {SEVAS_LIST.map((seva) => (
              <SwiperSlide key={seva.id} className="h-auto">
                <article className="heritage-card bg-[#FBF7F0] h-full flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={seva.image}
                        alt={t(seva.title)}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold absolute top-3 left-3">
                        {t(seva.category)}
                      </span>
                    </div>
                    <div className="p-5 space-y-2.5">
                      <h3 className="font-display text-xl font-semibold text-[#2E0B14]">
                        {seva.title.en}
                      </h3>
                      <p className="font-telugu text-sm font-medium text-[#2E0B14]">
                        {seva.title.te}
                      </p>
                      <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                        {t(seva.description)}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-3 border-t border-[#2E0B14]/15 space-y-2 bg-[#FBF7F0]/45">
                    <p className="text-xs font-semibold text-[#2E0B14]">
                      {t({ en: 'Rate:', te: 'రుసుము:' })} {t(seva.rate)}
                    </p>
                    <p className="text-xs text-[#2E0B14]/75">
                      {t({ en: 'Timing:', te: 'సమయం:' })} {t(seva.timing)}
                    </p>
                    <a
                      href={seva.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold transition-colors"
                    >
                      <span>{t({ en: 'Book via Official Portal', te: 'అధికారిక పోర్టల్‌లో బుక్ చేయండి' })}</span>
                    </a>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
  );
};

export default SevaSlider;
