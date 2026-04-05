import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const Articles = () => {
  const allPosts = [
    { 
      id: 1, 
      title: "The Future of AI", 
      category: "Technology", 
      date: "Apr 5", 
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      id: 2, 
      title: "10 Tips for Health", 
      category: "Lifestyle", 
      date: "Apr 3", 
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      id: 3, 
      title: "Modern Web Dev", 
      category: "Development", 
      date: "Apr 1", 
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      id: 4, 
      title: "Cloud Computing", 
      category: "Technology", 
      date: "Mar 28", 
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" 
    },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900">Latest Articles</h1>
          <p className="text-slate-500 mt-4 italic">Discover stories that matter.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {allPosts.map((post) => (
            <div key={post.id} className="group bg-white border border-slate-100 rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 uppercase">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition">{post.title}</h3>
                <div className="flex justify-between items-center mt-6 text-sm text-slate-400 font-medium">
                    <Link to={`/post/${post.id}`}>
                  <span>{post.date}, 2026</span>
                  <span className="text-blue-600 border-b-2 border-transparent group-hover:border-blue-600 transition">Read Story</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};
export default Articles;