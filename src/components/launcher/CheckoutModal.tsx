import { X, Lock } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  price: number;
  cover: string;
}

export function CheckoutModal({ open, onClose, title, price, cover }: Props) {
  if (!open) return null;

  const orderId = `AL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const total = price + 0.99; // tiny fake service fee for realism
  const qrPayload = encodeURIComponent(
    `alpha://checkout?item=${encodeURIComponent(title)}&amount=${total.toFixed(2)}&order=${orderId}`,
  );
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=8&bgcolor=ffffff&color=000000&data=${qrPayload}`;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md animate-fadeIn" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl bg-black/95 border border-white/15 shadow-card animate-modalEnter overflow-hidden">
        <button
          onClick={onClose}
          className="accent-hover absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/70 hover:text-white"
        >
          <X size={16} />
        </button>

        <div className="px-8 pt-8 pb-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Checkout</p>
          <h3 className="mt-1 font-display font-black text-2xl text-white">Confirm your order</h3>
        </div>

        {/* Line item */}
        <div className="mx-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <img src={cover} alt={title} className="h-16 w-12 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <p className="font-display font-bold text-white truncate">{title}</p>
            <p className="text-xs text-white/40 font-mono">Order {orderId}</p>
          </div>
          <p className="font-mono text-white">${price.toFixed(2)}</p>
        </div>

        {/* Totals */}
        <div className="mx-8 mt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-white/50"><span>Subtotal</span><span className="font-mono">${price.toFixed(2)}</span></div>
          <div className="flex justify-between text-white/50"><span>Service fee</span><span className="font-mono">$0.99</span></div>
          <div className="flex justify-between text-white pt-2 border-t border-white/10 font-display font-bold">
            <span>Total</span><span className="font-mono">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* QR */}
        <div className="mt-6 flex flex-col items-center px-8 pb-8">
          <div className="rounded-2xl bg-white p-3 shadow-2xl">
            <img src={qrUrl} alt="Payment QR code" className="h-56 w-56" />
          </div>
          <p className="mt-5 text-center text-sm font-display font-semibold text-white/80">
            Scan to complete your purchase.
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-white/40">
            <Lock size={10} /> Encrypted · Expires in 5:00
          </p>
        </div>
      </div>
    </div>
  );
}
