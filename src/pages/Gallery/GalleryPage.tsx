import { teLabel } from '../../data/teLabels';
import React, { useState } from 'react';
import { Film, Music } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { LightboxModal } from '../../components/Gallery/LightboxModal';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from '../../data/gallery';
import { MISSING_ASSET_REQUIREMENTS } from '../../data/sourceRegister';
import { OFFICIAL_VIDEO_GALLERY_SOURCE, BHAKTI_AUDIO_ALBUMS } from '../../data/devasthanamServices';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import assetManifest from '../../data/assetManifest.json';
import { IMAGE_DIMS, respSet } from '../../lib/imageVariants';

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
        breadcrumb={{ en: 'Gallery', te: 'చిత్రమాలిక',
  hi: 'चित्रशाला' }}
        image="/images/temple/temple-panorama.webp"
      />

      {/* Masonry Photography Grid */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* The grid sits directly under the page title, so its card titles were
              h3s with no h2 above them and the heading outline skipped a level.
              This label names the grid for screen readers without showing text. */}
          <h2 className="sr-only">
            {t({ en: 'Photographs in the archive', te: 'చిత్రమాలికలోని ఛాయాచిత్రాలు' })}
          </h2>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-2 ${
                  category === cat
                    ? 'bg-[#2E0B14] text-[#F5A623]'
                    : 'bg-[#FBF7F0] text-[#2E0B14] hover:bg-[#2E0B14]/10'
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
                className="break-inside-avoid w-full group relative rounded-lg overflow-hidden border border-[#2E0B14]/30 bg-[#2E0B14] text-left cursor-pointer block"
              >
                <img
                  src={photo.src}
                  srcSet={respSet(photo.src, IMAGE_DIMS[photo.src]?.[0])}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
                  width={IMAGE_DIMS[photo.src]?.[0]}
                  height={IMAGE_DIMS[photo.src]?.[1]}
                  alt={t(photo.title)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                />
                <div className="p-4 bg-[#2E0B14] text-[#FBF7F0]">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5A623]">
                    {teLabel(photo.category, lang)} · {teLabel(photo.attribution, lang)}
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
      <section className="py-16 bg-[#2E0B14] text-[#FBF7F0]">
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
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer after:content-[''] after:absolute after:inset-x-0 after:-inset-y-1.5 ${
                  activeFilmId === film.id
                    ? 'bg-[#F5A623] text-[#2E0B14]'
                    : 'bg-[#2E0B14] text-[#FBF7F0] hover:bg-[#2E0B14]'
                } ${lang === 'te' ? 'font-telugu' : ''}`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{t(film.title)}</span>
              </button>
            ))}
          </div>
          <div className="rounded-lg overflow-hidden border border-[#F5A623]/40 bg-[#2E0B14] shadow-2xl">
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

      {/* Official Devotional Audio Gallery Reference */}
      <section className="py-16 bg-[#FBF7F0] border-t border-[#2E0B14]/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow={{ en: 'BHAKTI AUDIO ARCHIVE', te: 'భక్తి గీతాల మాలిక' }}
            title={{ en: 'Official Devotional Audio Gallery', te: 'అధికారిక ఆడియో గ్యాలరీ' }}
            subtitle={{
              en: 'Traditional Annavaram keerthanas and Pancha Keerthanas published on annavaramdevasthanam.nic.in.',
              te: 'annavaramdevasthanam.nic.in లో ప్రచురించబడిన అన్నవరం కీర్తనలు మరియు పంచకీర్తనలు.',
            }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BHAKTI_AUDIO_ALBUMS.map((album) => (
              <div key={album.title} className="heritage-card p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-[#2E0B14]">
                    <Music className="w-5 h-5 text-[#F5A623]" />
                    {album.title}
                  </span>
                  <a
                    href={`${OFFICIAL_PORTALS.devasthanamHome}Home/AudioGallery`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] hover:text-[#F5A623] underline"
                  >
                    <span>{teLabel('Listen Official', lang)}</span>
                  </a>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#2E0B14]/75 list-disc pl-4">
                  {album.tracks.map((tr) => (
                    <li key={tr}>{tr}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Video Gallery, link-out only */}
      <section className="py-12 bg-[#FBF7F0] border-t border-[#2E0B14]/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="heritage-card p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">Official Video Gallery</h3>
              <p className="text-sm text-[#2E0B14]/80">
                The Devasthanam lists a Devasthanam documentary and Paroksha Seva videos. We do not host or embed them; watch them on the official page.
              </p>
            </div>
            <a
              href={OFFICIAL_VIDEO_GALLERY_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold"
            >
              <span>Watch on the official page</span>
            </a>
          </div>
        </div>
      </section>

      {/* Digital Heritage Archive Manifest */}
      <section className="py-16 bg-[#FBF7F0]/75 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'PROVENANCE & LICENSING', te: 'మూల & లైసెన్స్ వివరాలు' }}
            title={{ en: 'Digital Heritage Asset Archive', te: 'డిజిటల్ చిత్ర మూల పట్టిక' }}
            subtitle={{
              en: 'Every photograph is documented with its authentic source and license—never AI-generated temple scenes.',
              te: 'ప్రతి ఛాయాచిత్రం దాని అసలైన మూలం మరియు లైసెన్స్ వివరాలతో నమోదు చేయబడింది.',
            }}
          />
          <div
            className="mt-8 overflow-x-auto rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0]"
            role="region"
            tabIndex={0}
            aria-label={t({
              en: 'Digital heritage asset archive table, scrollable',
              te: 'డిజిటల్ చిత్ర మూల పట్టిక, స్క్రోల్ చేయదగినది',
            })}
          >
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#2E0B14] text-[#F5A623]">
                <tr>
                  <th className="p-3.5">Asset</th>
                  <th className="p-3.5">Description</th>
                  <th className="p-3.5">License</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E0B14]/15">
                {assetManifest.map((item) => (
                  <tr key={item.filename}>
                    <td className="p-3.5 font-mono text-xs text-[#2E0B14]">{item.filename}</td>
                    <td className="p-3.5 text-[#2E0B14]">{item.description}</td>
                    <td className="p-3.5 text-[#2E0B14]/75">{item.license}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0] p-5 space-y-2">
            <h3 className="font-display text-lg font-semibold text-[#2E0B14]">
              {t({ en: 'Documented Asset Requirements (No Fabricated Substitutes)', te: 'కావలసిన అసలైన చిత్రాలు' })}
            </h3>
            <ul className="space-y-1.5 text-xs text-[#2E0B14]/75 list-disc pl-5">
              {MISSING_ASSET_REQUIREMENTS.map((req) => (
                <li key={req.asset}>
                  <strong className="text-[#2E0B14]">{req.asset}:</strong> {req.note} (Current fallback: <code>{req.currentFallback}</code>)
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
