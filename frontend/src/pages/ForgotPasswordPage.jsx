import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AUTH_API_BASE, postJson } from '../lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [debugToken, setDebugToken] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await postJson(`${AUTH_API_BASE}/forgot-password`, { email });
      setMessage(response.message);
      if (response.debug_token) {
        setDebugToken(response.debug_token);
      }
    } catch (_err) {
      setError(_err.message || 'Gagal mengirim instruksi reset password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex font-sans bg-white">
      {/* Left Side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-16 xl:p-24 relative">
        <div className="absolute top-8 left-8 sm:top-12 sm:left-12">
          <Link to="/login" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-widest group">
            <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
            Kembali
          </Link>
        </div>
        
        <div className="max-w-sm w-full mx-auto mt-16 sm:mt-8">
          <div className="flex justify-center mb-8">
            <Link to="/" className="inline-block transition-transform active:scale-95">
               <img src="/linkswear.png" alt="Linkswear" className="h-10 sm:h-12 object-contain" />
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Lupa Sandi</h1>
          <p className="text-gray-500 text-sm mb-8 text-center">Jangan khawatir! Kami akan membantu Anda memulihkan akses.</p>
          
          {message ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-green-50 border border-green-100 text-green-700 p-6 rounded-lg mb-8 text-sm font-medium flex items-start gap-4">
                <span className="material-symbols-outlined text-xl mt-0.5">check_circle</span>
                <div>
                   <p className="mb-1 font-bold">Tautan terkirim!</p>
                   <p className="text-xs opacity-90">{message}</p>
                </div>
              </div>
              
              {debugToken && (
                <div className="bg-amber-50 border border-amber-100 text-amber-800 p-5 rounded-lg mb-8 text-xs">
                  <p className="font-bold uppercase tracking-widest text-[10px] mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">bug_report</span>
                    Developer Mode
                  </p>
                  <Link to={`/reset-password?token=${debugToken}`} className="underline break-all font-medium hover:text-gray-900 transition-colors">
                    Klik di sini untuk Reset Password (Simulasi Email)
                  </Link>
                </div>
              )}

              <Link to="/login" className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3.5 rounded-lg transition-colors flex justify-center items-center gap-2">
                Kembali ke Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-4 bg-red-50 text-red-600 text-sm font-medium rounded-lg flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">error</span>
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Alamat Email Terdaftar</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="nama@email.com"
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-sm outline-none focus:border-gray-900 transition-colors placeholder:text-gray-400"
                />
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white font-bold py-3.5 rounded-lg transition-colors flex justify-center items-center gap-2 mt-4"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <span>Kirim Tautan Reset</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Fashion Lifestyle" 
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
    </main>
  );
}
