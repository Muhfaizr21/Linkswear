import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AUTH_API_BASE, fetchJson } from '../lib/api';

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    referralCode: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // [Sync Fix] Capture ref dari URL dan simpan di localStorage
  // Sesuai dokumen: referral dicatat otomatis dari link affiliate ?ref=...
  useEffect(() => {
    try {
      const params = new URLSearchParams(location.search);
      const ref = params.get('ref');
      if (ref) {
        setFormData(prev => ({ ...prev, referralCode: ref }));
        // Simpan ke localStorage agar tetap ada saat checkout (jika belum daftar dulu)
        localStorage.setItem('pending_ref', ref);
        console.log('✅ Affiliate Ref Captured & Stored:', ref);
      } else {
        // Cek dari localStorage jika sudah pernah klik link affiliate sebelumnya
        const storedRef = localStorage.getItem('pending_ref');
        if (storedRef) setFormData(prev => ({ ...prev, referralCode: storedRef }));
      }
    } catch (_err) {
      console.warn('Affiliate capture error:', _err);
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await fetchJson(`${AUTH_API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          referral_code: formData.referralCode
        })
      });

      if (data && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        // Hapus pending_ref setelah berhasil register
        localStorage.removeItem('pending_ref');
        // [Sync Fix] Redirect ke Mitra Area, bukan homepage
        // Sesuai dokumen: "Setelah registrasi selesai, mitra dapat login ke Mitra Area"
        navigate('/affiliate');
      }
    } catch (_err) {
      setError(_err.message || 'Pendaftaran gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex font-sans bg-white">
      {/* Left Side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-16 xl:p-24 relative overflow-y-auto">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Daftar Akun</h1>
          <p className="text-gray-500 text-sm mb-8 text-center">Bergabunglah dan mulai pengalaman baru Anda bersama kami.</p>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm font-medium rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Nama Lengkap</label>
              <input 
                type="text" 
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="John Doe" 
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-sm outline-none focus:border-gray-900 transition-colors placeholder:text-gray-400" 
              />
            </div>
            
            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Alamat Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="nama@email.com" 
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-sm outline-none focus:border-gray-900 transition-colors placeholder:text-gray-400" 
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Nomor Handphone</label>
              <div className="flex border border-gray-200 rounded-lg overflow-hidden focus-within:border-gray-900 transition-colors bg-white">
                <span className="flex items-center justify-center px-4 bg-gray-50 text-gray-500 text-xs border-r border-gray-200 font-bold">+62</span>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="81234567890" 
                  className="w-full px-4 py-3.5 text-sm bg-transparent outline-none placeholder:text-gray-400" 
                />
              </div>
            </div>
            
            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-gray-900 uppercase tracking-widest mb-2">Kata Sandi</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Minimal 8 karakter" 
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

            {/* Referral Code */}
            <div className="pt-2">
              <label className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-2 flex justify-between items-center">
                Kode Referral (Opsional)
                {formData.referralCode && <span className="text-[9px] text-white bg-gray-900 px-2 py-0.5 rounded-sm font-bold">AKTIF</span>}
              </label>
              <input 
                type="text" 
                name="referralCode"
                value={formData.referralCode}
                onChange={handleChange}
                placeholder="Cth: AKU-REF" 
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-sm outline-none focus:border-gray-900 transition-colors placeholder:text-gray-400" 
              />
            </div>
            
            {/* Submit Button */}
            <button 
              disabled={loading} 
              className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-sm tracking-widest uppercase transition-colors flex justify-center items-center gap-2 mt-8 active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>Memproses...</span>
                </>
              ) : (
                "Daftar Akun"
              )}
            </button>
            
            {/* Login Redirect */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Sudah punya akun? <Link to="/login" className="text-gray-900 font-bold underline underline-offset-4 hover:text-gray-600 transition-colors">Masuk sekarang</Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Fashion Lifestyle" 
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
    </main>
  );
}
