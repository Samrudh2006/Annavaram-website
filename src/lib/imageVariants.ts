// Generated: which responsive widths exist on disk for each image.
// Regenerate with the script in the repo notes when images change.
export const IMAGE_VARIANTS: Record<string, number[]> = {
  "/images/media/hill-path-illustrative.webp": [
    800
  ],
  "/images/media/lamps-illustrative.webp": [
    800
  ],
  "/images/media/teppotsavam-illustrative.webp": [
    800
  ],
  "/images/official/DSC_0170.webp": [
    800
  ],
  "/images/official/DSC_0185.webp": [
    800
  ],
  "/images/official/DSC_0220.webp": [
    800
  ],
  "/images/official/DSC_0225.webp": [
    800
  ],
  "/images/official/accomdation.webp": [
    800
  ],
  "/images/official/accommodation-1.webp": [
    800
  ],
  "/images/official/annadanam-hall-2.webp": [
    800
  ],
  "/images/official/annadanam-hall-3.webp": [
    800
  ],
  "/images/official/annadanam.webp": [
    800
  ],
  "/images/official/canteen.webp": [
    800
  ],
  "/images/official/darshan2.webp": [
    800
  ],
  "/images/official/facility-dispensary.webp": [
    800
  ],
  "/images/official/facility-sahaja-yoga.webp": [
    800
  ],
  "/images/official/festival-lighting-4.webp": [
    800
  ],
  "/images/official/festival-lighting-5.webp": [
    800
  ],
  "/images/official/gokulam-p2.webp": [
    800
  ],
  "/images/official/gokulam-p3.webp": [
    800
  ],
  "/images/official/history.webp": [
    800
  ],
  "/images/official/kalaradhana-1.webp": [
    800
  ],
  "/images/official/kalyanam-utsav-1.webp": [
    800
  ],
  "/images/official/p1.webp": [
    800
  ],
  "/images/official/prasadam.webp": [
    800
  ],
  "/images/official/sundialMain.webp": [
    800
  ],
  "/images/official/transport.webp": [
    800
  ],
  "/images/official/upi-qr-banner.webp": [
    800
  ],
  "/images/temple/annavaram-sundial.webp": [
    800,
    1400
  ],
  "/images/temple/complex-view.webp": [
    800
  ],
  "/images/temple/east-gopuram-01.webp": [
    800
  ],
  "/images/temple/east-gopuram-02.webp": [
    800
  ],
  "/images/temple/entrance-arch.webp": [
    800
  ],
  "/images/temple/hero-gopuram.webp": [
    800
  ],
  "/images/temple/hills-pampa-river.webp": [
    800,
    1400
  ],
  "/images/temple/pampa-dam-view.webp": [
    800
  ],
  "/images/temple/ratnagiri-hill-view.webp": [
    800,
    1400
  ],
  "/images/temple/sanctum-deities.webp": [
    800
  ],
  "/images/temple/simhasana-mandapam.webp": [
    800
  ],
  "/images/temple/sunset-ratnagiri.webp": [
    800
  ],
  "/images/temple/temple-garden.webp": [
    800
  ],
  "/images/temple/temple-panorama.webp": [
    800,
    1400
  ],
  "/images/temple/temple-steps.webp": [
    800
  ],
  "/images/temple/vana-durga-temple.webp": [
    800
  ]
};

/** srcset for a site image, using only the widths that actually exist. */
export const respSet = (src: string, originalWidth = 1600): string | undefined => {
  const widths = IMAGE_VARIANTS[src];
  if (!widths || !widths.length) return undefined;
  const base = src.replace(/\.webp$/, '');
  return [...widths.map((w) => `${base}-${w}.webp ${w}w`), `${src} ${originalWidth}w`].join(', ');
};
