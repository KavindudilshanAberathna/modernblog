import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { FaFacebookF, FaWhatsapp, FaTwitter, FaArrowLeft } from 'react-icons/fa';

const PostDetail = () => {
  const { id } = useParams();

  // දැනට Backend එකක් නැති නිසා, අපි Dummy Data පාවිච්චි කරමු.
  // පස්සේ කාලෙක API එකකින් මේ දත්ත ගද්දි මේ id එක අනුව data fetch කරන්න පුළුවන්.
  const post = {
    title: "The Future of Artificial Intelligence",
    category: "Technology",
    date: "April 5, 2026",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    content: `
      Artificial Intelligence (AI) is no longer a concept of the future. In 2026, it has become an 
      integral part of our daily lives, from personalized healthcare to autonomous transportation. 
      The way we interact with technology is fundamentally shifting.

      One of the biggest breakthroughs is the rise of Generative AI that understands context better 
      than ever. Businesses are leveraging these tools to automate complex tasks, allowing humans 
      to focus on creative and strategic endeavors.

      However, with great power comes great responsibility. The ethical implications of AI, 
      including data privacy and algorithmic bias, remain at the forefront of global discussions. 
      As we move forward, striking a balance between innovation and regulation will be key.
    `
  };

  return (
    <PageTransition>
      <article className="min-h-screen bg-white">
        {/* --- Featured Image --- */}
        <div className="w-full h-[50vh] md:h-[60vh] relative">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/30"></div>
          
          {/* Back Button */}
          <Link to="/" className="absolute top-8 left-8 p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition">
            <FaArrowLeft size={20} />
          </Link>
        </div>

        {/* --- Post Content --- */}
        <div className="max-w-4xl mx-auto px-6 -mt-20 relative z-10">
          <div className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl border border-slate-50">
            <span className="text-blue-600 font-black uppercase tracking-widest text-sm">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mt-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-6 mt-8 pb-8 border-b border-slate-100 text-slate-400 text-sm font-medium">
              <span>By {post.author}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>

            {/* Post Body */}
            <div className="mt-10 text-slate-600 text-lg md:text-xl leading-relaxed space-y-6">
              {post.content.split('\n').map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Social Sharing */}
            <div className="mt-16 pt-10 border-t border-slate-100">
              <h4 className="text-slate-900 font-bold mb-6">Share this article:</h4>
              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition"><FaFacebookF /></button>
                <button className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition"><FaWhatsapp /></button>
                <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"><FaTwitter /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="h-20"></div> {/* Spacer */}
      </article>
    </PageTransition>
  );
};

export default PostDetail;