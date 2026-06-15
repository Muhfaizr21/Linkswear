import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import { PUBLIC_API_BASE, fetchJson } from '../lib/api';
import { useConfig } from '../hooks/useConfig';
import toast from 'react-hot-toast';
import SEO from '../components/SEO';

export default function ContactPage() {
  const { config } = useConfig();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetchJson(`${PUBLIC_API_BASE}/contact/submit`, {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      toast.success('Pesan Anda telah terkirim!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error('Gagal mengirim pesan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-16 md:py-20">
      <SEO 
        title="Hubungi Kami - Linkswear"
        description="Ada pertanyaan atau butuh bantuan? Hubungi Linkswear melalui formulir kontak atau WhatsApp."
      />
      <div className="text-center mb-16">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h1>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">Ada pertanyaan atau butuh bantuan? Tim kami siap membantu.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 border border-gray-100 p-8 md:p-10">
          <h2 className="text-lg font-medium text-gray-900 mb-8">Kirim Pesan</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-2">Nama</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required
                  placeholder="Nama kamu"
                  className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400 transition-colors" />
              </div>
              <div>
                <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-2">Email</label>
                <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required
                  placeholder="email@kamu.com"
                  className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400 transition-colors" />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-2">Subjek</label>
              <input type="text" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} required
                placeholder="Subjek pesan"
                className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400 transition-colors" />
            </div>
            <div>
              <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-2">Pesan</label>
              <textarea rows={5} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required
                placeholder="Tulis pesan kamu..."
                className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-400 transition-colors resize-none" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3.5 text-sm transition-colors flex items-center justify-center gap-2">
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={16} />
                  Kirim Pesan
                </>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-lg font-medium text-gray-900">Informasi Kontak</h2>
          <div className="space-y-3">
            <div className="border border-gray-100 p-5 flex items-start gap-4">
              <MapPin size={18} className="text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">Linkswear Distro</p>
                <p className="text-xs text-gray-400 leading-relaxed">{config.contact_address || 'Jl. Villa Mutiara Cikarang No.52, Ciantra, Cikarang Sel., Kabupaten Bekasi'}</p>
              </div>
            </div>
            <div className="border border-gray-100 p-5 flex items-start gap-4">
              <Phone size={18} className="text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">Telepon & WhatsApp</p>
                <p className="text-xs text-gray-400">{config.contact_phone || '0877-7266-9587'}</p>
              </div>
            </div>
            <div className="border border-gray-100 p-5 flex items-start gap-4">
              <Mail size={18} className="text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">Email</p>
                <p className="text-xs text-gray-400">{config.contact_email || 'support@linkswear.id'}</p>
              </div>
            </div>
            <div className="border border-gray-100 p-5 flex items-start gap-4">
              <Clock size={18} className="text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">Jam Operasional</p>
                <p className="text-xs text-gray-400">{config.contact_hours || 'Senin - Jumat, 09:00 - 18:00'}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-8 text-white">
            <h3 className="text-base font-medium mb-3">Butuh bantuan cepat?</h3>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">Hubungi Linkswear Care untuk respon instan</p>
            <div className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors cursor-pointer">
              <MessageCircle size={16} />
              Linkswear Care
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
