import { Play, Pause, SkipForward } from 'lucide-react';
import { tracks } from '../config';
import { useAudio } from '../audio';

export default function Bts() {
  const { i, playing, toggle, select, next, missing } = useAudio();

  return (
    <section
      className="relative px-6 py-28"
      style={{ background: 'linear-gradient(#120B25,#1a1040 50%,#120B25)' }}
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">
          Because Every ARMY Deserves a Little Magic.
        </h2>
        <p className="mt-4 max-w-md text-silver/70">
          For her favourite, Kim Taehyung. Sit back and press play.
        </p>

        <div className="glass mt-10 rounded-3xl p-6">
          <div className={`flex items-center gap-4 ${playing ? '' : 'paused'}`}>
            <div className="grid h-20 w-20 place-items-center rounded-xl bg-gradient-to-br from-violet to-[#2a3a9c]">
              <span className={`eq flex h-8 items-end gap-1 ${playing ? '' : 'off'}`} aria-hidden>
                <i /><i /><i /><i />
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-xl">{tracks[i].title}</p>
              <p className="text-sm text-silver/60">{tracks[i].artist}</p>
            </div>
            <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="btn !p-3">
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button onClick={next} aria-label="Next track" className="btn !p-3">
              <SkipForward size={18} />
            </button>
          </div>
          {missing && (
            <p role="status" className="mt-4 text-sm text-blush">
              Music file not found. Add your MP3s to public/assets/music.
            </p>
          )}
          <ul className="mt-6 divide-y divide-white/10">
            {tracks.map((t, n) => (
              <li key={t.title}>
                <button
                  onClick={() => select(n)}
                  className={`flex w-full items-center justify-between py-3 text-left text-sm transition hover:text-blush ${n === i ? 'text-blush' : 'text-silver/80'}`}
                >
                  <span>{t.title}</span>
                  <span className="text-silver/50">{t.artist}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-16 text-center font-hand text-3xl text-lav">Borahae. 💜 I purple you.</p>
      </div>
    </section>
  );
}
