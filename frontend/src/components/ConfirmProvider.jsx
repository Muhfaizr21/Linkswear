import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { setConfirmCallback } from '../lib/confirm';

export default function ConfirmProvider() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [resolver, setResolver] = useState(null);

  useEffect(() => {
    setConfirmCallback((msg, res) => {
      setMessage(msg);
      setResolver(() => res);
      setIsOpen(true);
    });
  }, []);

  const handleConfirm = () => {
    setIsOpen(false);
    if (resolver) resolver(true);
  };

  const handleCancel = () => {
    setIsOpen(false);
    if (resolver) resolver(false);
  };

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div 
      className="fixed inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
      style={{ zIndex: 9999999 }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4 border border-slate-100">
            <span className="material-symbols-outlined text-slate-800 text-3xl">info</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Konfirmasi</h3>
          <p className="text-slate-500 text-sm leading-relaxed">{message}</p>
        </div>
        <div className="flex border-t border-slate-100 bg-slate-50">
          <button 
            onClick={handleCancel}
            className="flex-1 py-4 text-sm font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors border-r border-slate-100"
          >
            Batal
          </button>
          <button 
            onClick={handleConfirm}
            className="flex-1 py-4 text-sm font-bold text-slate-900 hover:text-black hover:bg-slate-100 transition-colors"
          >
            Ya, Lanjutkan
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
