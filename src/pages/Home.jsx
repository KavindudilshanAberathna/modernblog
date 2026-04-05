import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const Home = () => {
  const posts = [
    { 
      id: 1, 
      title: "The Future of Artificial Intelligence", 
      category: "Technology", 
      date: "April 5, 2026", 
      excerpt: "Discover how AI is reshaping the global industry and our daily lives in 2026.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    },
    { 
      id: 2, 
      title: "10 Tips for Healthier Lifestyle", 
      category: "Lifestyle", 
      date: "April 3, 2026", 
      excerpt: "Simple habits you can adopt today to improve your physical and mental well-being.",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800"
    },
    { 
      id: 3, 
      title: "Modern Web Development Trends", 
      category: "Development", 
      date: "April 1, 2026", 
      excerpt: "Exploring the rise of Next.js, Headless CMS, and the shift towards serverless architecture.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col min-h-screen bg-slate-50">
        
        {/* --- Hero Section Updated for Mobile --- */}
        {/* h-[80vh] වෙනුවට min-h-[80vh] භාවිතා කර ඇත. 
            Mobile වලදී උස මදි වුණොත් ඉබේම උස වැඩි වේ. */}
        <section className="relative min-h-[80vh] flex items-center justify-center py-20 overflow-hidden bg-slate-900">
          
          <div className="absolute inset-0 z-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1600" 
              alt="Hero Background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <motion.span 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="px-4 py-1.5 mb-6 inline-block text-sm font-semibold tracking-wide text-blue-400 uppercase bg-blue-500/10 border border-blue-500/20 rounded-full"
            >
              Welcome to Our Blog
            </motion.span>
            
            {/* Mobile වලදී අකුරු ප්‍රමාණය text-4xl ලෙස අඩු කරන ලදී */}
            <h1 className="text-4xl md:text-7xl font-black tracking-tight text-white leading-tight">
              Insights for the <br />
              <span className="text-blue-400">Modern World.</span>
            </h1>
            
            <p className="mt-6 md:mt-8 max-w-2xl mx-auto text-base md:text-xl text-slate-200 leading-relaxed px-2">
              Stay ahead of the curve with expert analysis, deep dives into technology, and lifestyle tips curated just for you.
            </p>
            
            {/* Button container - gaps optimized for mobile */}
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row justify-center gap-4 px-6 sm:px-0">
              <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-xl shadow-blue-500/20 active:scale-95">
                Read Latest Articles
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition active:scale-95">
                Subscribe Now
              </button>
            </div>
          </div>
        </section>

        {/* --- Main Blog Grid Section --- */}
        <main className="flex-grow max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">Featured Stories</h2>
              <p className="text-slate-500 mt-2 text-base md:text-lg">Handpicked articles from our top writers.</p>
            </div>
            <a href="/articles" className="text-blue-600 font-bold hover:text-blue-700 transition border-b-2 border-blue-100 hover:border-blue-600 pb-1">
              View all posts →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {posts.map((post) => (
              <article key={post.id} className="group cursor-pointer bg-white rounded-[2rem] md:rounded-[2.5rem] p-5 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                <div className="h-56 md:h-64 rounded-[1.5rem] md:rounded-[2rem] mb-6 md:mb-8 overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="px-2">
                  <span className="text-xs font-black text-blue-600 uppercase tracking-[0.2em]">{post.category}</span>
                  <h3 className="mt-3 md:mt-4 text-xl md:text-2xl font-bold leading-tight group-hover:text-blue-600 transition duration-300">
                    {post.title}
                  </h3>
                  <p className="mt-3 md:mt-4 text-slate-500 text-sm md:text-base leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-6 md:mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                        MB
                      </div>
                      <span className="text-xs md:text-sm font-semibold text-slate-400">{post.date}</span>
                    </div>
                    <Link to={`/post/${post.id}`}>
                    <span className="text-blue-600 font-bold text-sm group-hover:translate-x-2 transition-transform duration-300">
                        Read More →
                    </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

export default Home;