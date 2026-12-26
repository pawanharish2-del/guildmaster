import Link from 'next/link';
import { getAllBlogs } from '@/lib/blogs';
import { buildMetadata } from '@/lib/seo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Aviation Insights & Guildmaster News | The Pilot\'s Blog',
  description:
    'Stay updated with the latest in aerospace engineering, pilot experiences, and Guildmaster Aviation news. Read stories from our growing pilot community.',
  path: '/blog',
});

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default async function BlogsPage() {
  let blogs = [];
  let loadError = false;
  try {
    blogs = await getAllBlogs();
  } catch {
    loadError = true;
  }

  return (
    <>
      {/* HERO */}
      <section className="w-full bg-bgBase pt-20 md:pt-24 lg:pt-28 border-b border-white/5">
        <div className="relative w-full aspect-[16/9] min-h-[240px] max-h-[78vh] flex items-center justify-center overflow-hidden bg-bgSec">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-fleet-sunset.png"
            className="absolute inset-0 w-full h-full object-cover object-[50%_42%]"
            alt="Guildmaster golden-black 2 seater and 4 seater aircraft fleet at sunset"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-[#050505]/85 z-10 pointer-events-none" />
          <div className="relative z-20 text-center flex flex-col items-center px-6 py-8 w-full">
            <h1 className="font-serif text-5xl md:text-7xl split-text mb-4 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">Journal</h1>
            <h4 className="text-gold text-xs uppercase tracking-[0.3em] text-reveal drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              Dispatches from the hangar
            </h4>
          </div>
        </div>
      </section>

      {/* LIST */}
      <section className="pt-3 pb-8 md:py-20 bg-bgBase relative z-30 min-h-[40vh]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {loadError ? (
            <div className="glass p-12 rounded-sm border-l-4 border-gold max-w-2xl mx-auto text-center">
              <h3 className="font-serif text-2xl text-white mb-3">The Journal is resting</h3>
              <p className="text-muted text-sm leading-relaxed">
                We couldn&apos;t reach the content library just now. Please check the database
                connection and try again shortly.
              </p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="glass p-12 rounded-sm border-l-4 border-gold max-w-2xl mx-auto text-center">
              <h3 className="font-serif text-2xl text-white mb-3">No stories yet</h3>
              <p className="text-muted text-sm leading-relaxed">
                The first dispatch is being written. Check back soon for insights on engineering,
                design and the craft of flight.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="hover-trigger glass rounded-sm border-t-2 border-gold/30 hover:border-gold transition-colors group flex flex-col overflow-hidden text-reveal"
                >
                  <div className="relative overflow-hidden aspect-[16/9] bg-bgSec">
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <i className="fa-solid fa-plane text-gold/30 text-4xl -rotate-90" />
                      </div>
                    )}
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <span className="text-[10px] text-gold uppercase tracking-widest mb-3 block">
                      {formatDate(post.createdAt)}
                    </span>
                    <h3 className="font-serif text-2xl text-white mb-3 group-hover:text-gold transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed flex-grow">{post.summary}</p>
                    <span className="mt-6 text-[10px] uppercase tracking-[0.2em] text-white/60 group-hover:text-gold transition-colors">
                      Read Article <i className="fa-solid fa-arrow-right ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
