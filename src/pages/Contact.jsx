import PageTransition from '../components/PageTransition';

const Contact = () => {
  return (
    <PageTransition>
    <div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-slate-50">
        <div className="grid md:grid-cols-2">
          {/* Contact Info */}
          <div className="bg-slate-900 p-12 text-white">
            <h2 className="text-3xl font-bold">Get in Touch</h2>
            <p className="mt-4 text-slate-400">Feel free to reach out for collaborations or queries.</p>
            
            <div className="mt-12 space-y-8">
              <div className="flex items-center gap-6">
                <span className="text-blue-400">📧</span>
                <p>contact@modernblog.com</p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-blue-400">📞</span>
                <p>+94 77 123 4567</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-12">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                <input type="text" className="w-full mt-2 p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Message</label>
                <textarea rows="4" className="w-full mt-2 p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    </PageTransition>
  );
};
export default Contact;