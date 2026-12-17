import { Search, Bell, Play, TrendingUp } from 'lucide-react';

const featuredMovies = [
  {
    id: 1,
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    genre: 'Sci-Fi',
  },
  {
    id: 2,
    title: 'Interstellar',
    year: 2014,
    rating: 8.6,
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    genre: 'Sci-Fi',
  },
];

const trendingRecaps = [
  { id: 1, title: 'Inception Explained', duration: '12:34', views: '2.1M', thumb: 'https://image.tmdb.org/t/p/w300/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' },
  { id: 2, title: 'Dune Recap', duration: '15:20', views: '1.8M', thumb: 'https://image.tmdb.org/t/p/w300/d5NXSklXo0qyIYkgV94XAgMIckC.jpg' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-xl px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            RecapVerse
          </h1>
          <p className="text-xs text-gray-500">Movie Recaps AI</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <Search className="w-5 h-5 text-gray-300" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-gray-300" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full" />
          </button>
        </div>
      </header>

      {/* Hero Card */}
      <section className="px-4 mt-2">
        <div className="relative rounded-2xl overflow-hidden h-64">
          <img
            src={featuredMovies[0].image}
            alt={featuredMovies[0].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-[10px] font-semibold rounded-md border border-purple-500/30">
                FEATURED
              </span>
              <span className="px-2 py-1 bg-white/10 text-white text-[10px] rounded-md">
                {featuredMovies[0].genre}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">
              {featuredMovies[0].title}
            </h2>
            <div className="flex items-center gap-3 text-xs text-gray-300 mb-3">
              <span>⭐ {featuredMovies[0].rating}</span>
              <span>•</span>
              <span>{featuredMovies[0].year}</span>
            </div>
            <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl font-semibold text-white flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <Play className="w-4 h-4 fill-white" />
              Watch Recap
            </button>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-pink-400" />
            <h3 className="text-lg font-bold">Trending Recaps</h3>
          </div>
          <button className="text-xs text-purple-400 font-medium">See all</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {trendingRecaps.map((recap) => (
            <div key={recap.id} className="flex-shrink-0 w-40">
              <div className="relative rounded-xl overflow-hidden aspect-video bg-white/5">
                <img src={recap.thumb} alt={recap.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 rounded text-[10px] font-medium">
                  {recap.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-4 h-4 fill-white text-white" />
                  </div>
                </div>
              </div>
              <h4 className="text-sm font-semibold mt-2 line-clamp-1">{recap.title}</h4>
              <p className="text-xs text-gray-500">{recap.views} views</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 mt-6">
        <h3 className="text-lg font-bold mb-3">Categories</h3>
        <div className="grid grid-cols-2 gap-3">
          {['Action', 'Thriller', 'Drama', 'Sci-Fi'].map((cat) => (
            <button
              key={cat}
              className="h-16 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 flex items-center justify-center font-semibold text-sm active:scale-95 transition-transform"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
