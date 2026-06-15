import config from '../lib/config';

const INSTA_POSTS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    likes: '2.4k',
    comments: '128'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80',
    likes: '1.8k',
    comments: '86'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
    likes: '3.1k',
    comments: '210'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=600&q=80',
    likes: '1.5k',
    comments: '64'
  }
];

export default function InstagramGrid() {
  let igHandle = 'linkswear';
  if (config.SOCIAL_INSTAGRAM && config.SOCIAL_INSTAGRAM !== '#') {
    igHandle = config.SOCIAL_INSTAGRAM.split('/').pop() || 'linkswear';
  }

  return (
    <section className="py-20 md:py-32 bg-white border-t border-slate-100 overflow-hidden relative">
      {/* Decorative background blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full mb-6 shadow-sm">
          <i className="bx bxl-instagram text-indigo-600"></i>
          <p className="text-[10px] text-slate-600 font-bold tracking-[0.2em] uppercase">Follow Our Journey</p>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
          Join the <span className="text-indigo-600">Movement</span>
        </h2>
        <p className="text-slate-500 mb-12 max-w-lg mx-auto font-medium">
          Dapatkan inspirasi gaya terbaru dan jadilah bagian dari komunitas kami. Tag <span className="font-bold text-slate-700">@{igHandle}</span> untuk kesempatan direpost!
        </p>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {INSTA_POSTS.map(post => (
            <a 
              key={post.id} 
              href={config.SOCIAL_INSTAGRAM || '#'} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block relative aspect-[4/5] rounded-3xl overflow-hidden group shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <img 
                src={post.image} 
                alt="Instagram post" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Hover Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center justify-center gap-6 text-white font-bold">
                  <span className="flex items-center gap-2 drop-shadow-md">
                    <i className="bx bxs-heart text-xl text-red-500"></i> {post.likes}
                  </span>
                  <span className="flex items-center gap-2 drop-shadow-md">
                    <i className="bx bxs-message-rounded text-xl"></i> {post.comments}
                  </span>
                </div>
              </div>
              
              {/* Instagram Icon Top Right */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                 <i className="bx bxl-instagram text-white text-xl"></i>
              </div>
            </a>
          ))}
        </div>
        
        <div className="mt-12">
           <a 
              href={config.SOCIAL_INSTAGRAM || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-indigo-600 hover:-translate-y-1 transition-all active:scale-95 uppercase tracking-wider text-sm"
           >
              <i className="bx bxl-instagram text-xl"></i>
              Follow @{igHandle}
           </a>
        </div>
      </div>
    </section>
  );
}
