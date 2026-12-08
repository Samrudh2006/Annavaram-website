import React, { useState } from 'react';
import { Film } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { LightboxModal } from '../../components/Gallery/LightboxModal';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '../../data/gallery';
import { MISSING_ASSET_REQUIREMENTS } from '../../data/sourceRegister';
import assetManifest from '../../data/assetManifest.json';

const HERITAGE_FILMS = [
  {
    id: 'ratnagiri-arch',
    title: { en: 'Ratnagiri Temple Architectural Film', te: 'రత్నగిరి ఆలయ శిల్పకళా చిత్రం' },
    src: '/media/ratnagiri-heritage-film.mp4',
    poster: '/images/temple/complex-view.webp',
  },
  {
    id: 'pampa-nature',
    title: { en: 'Pampa River & Hilltop Ascent', te: 'పంపా నది & రత్నగిరి మెట్ల మార్గం' },
    src: '/media/pampa-ratnagiri-film.mp4',
    poster: '/images/temple/pampa-dam-view.webp',
  },
];

export const GalleryPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [category, setCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeFilmId, setActiveFilmId] = useState(HERITAGE_FILMS[0].id);
  const activeFilm = HERITAGE_FILMS.find((f) => f.id === activeFilmId) ?? HERITAGE_FILMS[0];

  const filtered =
    category === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === category);

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'DIGITAL HERITAGE ARCHIVE', te: 'డిజిటల్ వారసత్వ చిత్రమాలిక' }}
        title={{ en: 'Sacred Gallery & Visual Archive', te: 'అన్నవరం చిత్ర & వీడియో మాలిక' }}
        subtitle={{
          en: 'Authentic photography of Sri Veera Venkata Satyanarayana Swamy Temple, Ratnagiri Hill, Pampa River, and historic monuments.',
          te: 'శ్రీ సత్యనారాయణ స్వామి వారి ఆలయం, రత్నగిరి కొండ, పంపానది మరియు చారిత్రక కట్టడాల అసలైన ఛాయాచిత్రాలు.',
        }}
        breadcrumb={{ en: 'Gallery', te: 'చిత్రమాలిక' }}
        image="/images/temple/east-gopuram-02.webp"
      />

      {/* Masonry Photography Grid */}
      <section className="py-16 sm:py-24 bg-[#F4EBDD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#351018] text-[#C49A52]'
                    : 'bg-[#EAE0D0] text-[#29201B] hover:bg-[#351018]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="break-inside-avoid w-full group relative rounded-2xl overflow-hidden border border-[#74502F]/30 bg-[#17100F] text-left cursor-pointer block"
              >
                <img
                  src={photo.src}
                  alt={t(photo.title)}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                />
                <div className="p-4 bg-[#24090F] text-[#F4EBDD]">
                  <span className="text-[10px] uppercase tracking-widest text-[#C49A52]">
                    {photo.category} · {photo.attribution}
                  </span>
                  <h3 className={`font-display text-lg font-semibold mt-0.5 ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(photo.title)}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Heritage Showcase */}
      <section className="py-16 bg-[#351018] text-[#F4EBDD]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SectionHeading
            eyebrow={{ en: 'HERITAGE FILM REEL', te: 'ఆలయ దృశ్య చిత్రం' }}
            title={{ en: 'Ratnagiri Temple Architectural Film', te: 'రత్నగిరి క్షేత్ర దృశ్యమాలిక' }}
            subtitle={{
              en: 'A cinematic visual journey across the chariot-shaped temple complex, East Raja Gopuram, and golden hour atop Ratnagiri Hill.',
              te: 'రథాకృతి ఆలయం, తూర్పు రాజగోపురం మరియు రత్నగిరి కొండపై సాయంకాల శోభను చూపే ప్రత్యేక వీడియో.',
            }}
            dark
          />
          <div className="flex flex-wrap justify-center gap-2.5">
            {HERITAGE_FILMS.map((film) => (
              <button
                key={film.id}
                type="button"
                onClick={() => setActiveFilmId(film.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeFilmId === film.id
                    ? 'bg-[#C49A52] text-[#17100F]'
                    : 'bg-[#521B25] text-[#F4EBDD] hover:bg-[#74502F]'
                } ${lang === 'te' ? 'font-telugu' : ''}`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{t(film.title)}</span>
              </button>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#C49A52]/40 bg-[#17100F] shadow-2xl">
            <video
              key={activeFilm.src}
              controls
              playsInline
              poster={activeFilm.poster}
              className="w-full max-h-[480px] object-cover"
            >
              <source src={activeFilm.src} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Digital Heritage Archive Manifest */}
      <section className="py-16 bg-[#EAE0D0]/75 border-t border-[#74502F]/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'PROVENANCE & LICENSING', te: 'మూల & లైసెన్స్ వివరాలు' }}
            title={{ en: 'Digital Heritage Asset Archive', te: 'డిజిటల్ చిత్ర మూల పట్టిక' }}
            subtitle={{
              en: 'Every photograph is documented with its authentic source and license—never AI-generated temple scenes.',
              te: 'ప్రతి ఛాయాచిత్రం దాని అసలైన మూలం మరియు లైసెన్స్ వివరాలతో నమోదు చేయబడింది.',
            }}
          />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#74502F]/30 bg-[#F4EBDD]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#351018] text-[#C49A52]">
                <tr>
                  <th className="p-3.5">Asset</th>
                  <th className="p-3.5">Description</th>
                  <th className="p-3.5">License</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#74502F]/15">
                {assetManifest.map((item) => (
                  <tr key={item.filename}>
                    <td className="p-3.5 font-mono text-xs text-[#521B25]">{item.filename}</td>
                    <td className="p-3.5 text-[#29201B]">{item.description}</td>
                    <td className="p-3.5 text-[#76685A]">{item.license}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-[#74502F]/30 bg-[#F4EBDD] p-5 space-y-2">
            <h3 className="font-display text-lg font-semibold text-[#351018]">
              {t({ en: 'Documented Asset Requirements (No Fabricated Substitutes)', te: 'కావలసిన అసలైన చిత్రాలు' })}
            </h3>
            <ul className="space-y-1.5 text-xs text-[#76685A] list-disc pl-5">
              {MISSING_ASSET_REQUIREMENTS.map((req) => (
                <li key={req.asset}>
                  <strong className="text-[#351018]">{req.asset}:</strong> {req.note} (Current fallback: <code>{req.currentFallback}</code>)
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </main>
  );
};
