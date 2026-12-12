import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { reveal } from './ui/motion';

/**
 * Past clients, as a wall of logo tiles. Each logo keeps its own brand
 * colour but sits in a tile of the same shape, so a mix of flat logos and
 * photographed signage still reads as one row. Tiles are 16:10 images built
 * from the raw logos (see public/clients); Fyneline is the exception, with
 * its icon on the page and its name set as text, because its outline
 * wordmark turns to hairlines at tile size.
 */
const CLIENTS = [
  { name: 'AYK Collection', src: '/clients/ayk.webp' },
  { name: 'Kumon Manjalara', src: '/clients/kumon.webp' },
  { name: 'Malzee', src: '/clients/malzee.webp' },
  { name: 'Fyneline Studioworks', src: null },
  { name: 'Petvolusi Cat Hotel & Grooming', src: '/clients/petvolusi.webp' },
  { name: 'Banned Store', src: '/clients/banned.webp' },
] as const;

function FynelineTile() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[6%] bg-[#D1C1A0] text-[#33423D]">
      <img src="/clients/fyneline-icon.webp" alt="" width={240} height={240} loading="lazy" className="h-[42%] w-auto" />
      <span className="text-center text-[9.5px] font-medium uppercase leading-[1.35] tracking-[0.2em] sm:text-[10.5px]">
        Fyneline
        <br />
        Studioworks
      </span>
    </div>
  );
}

function TrustedBy() {
  const { pick } = useLanguage();

  return (
    <section aria-labelledby="trusted-by" className="border-t border-ink-200 bg-white">
      <div className="container-x pb-2 pt-10 md:pt-12">
        <motion.h2 {...reveal()} id="trusted-by" className="eyebrow">
          {pick('Dipercayai oleh perniagaan tempatan', 'Trusted by local businesses')}
        </motion.h2>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((client, i) => (
            <motion.li
              key={client.name}
              {...reveal(0.04 * i)}
              title={client.name}
              className="aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-ink-200"
            >
              {client.src ? (
                <img
                  src={client.src}
                  alt={client.name}
                  width={640}
                  height={400}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div role="img" aria-label={client.name} className="h-full w-full">
                  <FynelineTile />
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { TrustedBy };
