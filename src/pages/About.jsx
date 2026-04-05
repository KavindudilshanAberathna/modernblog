import PageTransition from '../components/PageTransition';

const About = () => {
  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team Working" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Text Side */}
          <div>
            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Story</h4>
            <h2 className="text-5xl font-black text-slate-900 leading-[1.1]">
              Sharing Knowledge <br/>
              <span className="text-blue-600 text-4xl">Since 2018.</span>
            </h2>
            <p className="mt-8 text-slate-600 text-lg leading-relaxed">
              We started as a small group of tech enthusiasts and grew into a platform where millions learn and share. Our focus is to deliver high-quality, research-based content that helps you stay ahead in this fast-paced world.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-3xl font-bold text-slate-900">10k+</span>
                <span className="text-slate-500 text-sm">Monthly Readers</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-slate-900">500+</span>
                <span className="text-slate-500 text-sm">Published Articles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
export default About;