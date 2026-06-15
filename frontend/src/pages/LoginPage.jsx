import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AUTH_API_BASE, fetchJson } from '../lib/api';
import { getStoredUser, isAdminUser } from '../lib/auth';

const getRedirectPath = (user) => {
  if (!user) return '/';
  if (user.role === 'admin' || user.role === 'superadmin') return '/admin';
  if (user.role === 'merchant') return '/merchant';
  if (user.role === 'affiliate') return '/affiliate';
  return '/';
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (token) {
      // CLEANUP: Hapus token dari URL segera setelah dibaca untuk keamanan
      window.history.replaceState({}, document.title, window.location.pathname);

      setLoading(true);
      localStorage.setItem('token', token);

      // Ambil profil user lengkap menggunakan token baru
      fetchJson(`${AUTH_API_BASE}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(user => {
        localStorage.setItem('user', JSON.stringify(user));
        navigate(getRedirectPath(user), { replace: true });
      }).catch(() => {
        setError('Gagal sinkronisasi data Google. Silakan coba lagi.');
        setLoading(false);
      });
    }
  }, [location, navigate]);

  const handleGoogleLogin = () => {
    window.location.href = `${AUTH_API_BASE}/google/login`;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await fetchJson(`${AUTH_API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember })
      });

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate(getRedirectPath(data.user), { replace: true });
    } catch (_err) {
      setError(_err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex font-sans bg-white">
      {/* Left Side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-16 xl:p-24 relative">
        <div className="absolute top-8 left-8 sm:top-12 sm:left-12">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-widest group">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Masuk Akun</h1>
          <p className="text-gray-500 text-sm mb-8 text-center">Selamat datang kembali. Silakan masuk ke akun Anda.</p>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm font-medium rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Alamat Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="nama@email.com"
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-sm outline-none focus:border-gray-900 transition-colors placeholder:text-gray-400"
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest">Kata Sandi</label>
                <Link to="/forgot-password" className="text-xs text-gray-500 hover:text-gray-900 underline underline-offset-4">Lupa Sandi?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-3.5 text-sm outline-none focus:border-gray-900 transition-colors placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900 p-1"
                >
                  <span className="material-symbols-outlined text-sm">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-3 mt-2">
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-gray-900 cursor-pointer"
              />
              <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer select-none">Ingat saya di perangkat ini</label>
            </div>

            <button 
              disabled={loading} 
              className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-sm tracking-widest uppercase transition-colors flex justify-center items-center gap-2 mt-6 active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>Memproses...</span>
                </>
              ) : (
                "Masuk Akun"
              )}
            </button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-xs text-gray-500 tracking-widest uppercase">Atau masuk dengan</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-900 py-3.5 rounded-lg font-medium text-sm transition-colors active:scale-[0.99]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.0003 12.0001V15.6806H18.7846C18.4908 17.0658 17.5147 18.2325 16.2731 18.917L20.3541 22.0717C22.7317 19.8824 24.1843 16.4806 24.1843 12.0001C24.1843 11.1718 24.1166 10.5186 23.9723 9.87329H12.0003V12.0001Z" />
                <path fill="#34A853" d="M12.0003 24.0004C15.4262 24.0004 18.2974 22.8631 20.3541 22.0717L16.2731 18.917C15.1106 19.6975 13.6848 20.1781 12.0003 20.1781C8.80789 20.1781 6.10398 18.0163 5.12198 15.143L0.902344 18.4116C2.94977 22.4842 7.15197 24.0004 12.0003 24.0004Z" />
                <path fill="#FBBC05" d="M5.122 15.143C4.8703 14.3941 4.72145 13.6063 4.72145 12.8001C4.72145 11.9939 4.8703 11.2061 5.122 10.4572L0.902359 7.18854C0.0620868 8.86877 -0.00020108 10.8715 -0.00020108 12.8001C-0.00020108 14.7288 0.0620868 16.7315 0.902359 18.4117L5.122 15.143Z" />
                <path fill="#4285F4" d="M12.0003 5.42226C13.8447 5.42226 15.518 6.06213 16.8209 7.20015L20.4435 3.5776C18.2718 1.54512 15.3995 0 12.0003 0C7.15197 0 2.94977 1.51624 0.902344 5.58882L5.12198 8.85746C6.10398 5.98418 8.80789 5.42226 12.0003 5.42226Z" />
              </svg>
              <span>Google</span>
            </button>

            <p className="text-center text-sm text-gray-600 mt-8">
              Belum punya akun? <Link to="/register" className="text-gray-900 font-bold underline underline-offset-4 hover:text-gray-600 transition-colors">Daftar sekarang</Link>
            </p>
          </form>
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
