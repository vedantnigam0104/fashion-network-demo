'use client';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

export default function PaymentStatusPage() {
  const router = useRouter();
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
      <CheckCircle2 className="h-16 w-16 text-[#D4AF37]" />
      <h1 className="mt-4 text-2xl font-semibold text-neutral-900">Payment Successful</h1>
      <p className="mt-2 text-sm text-neutral-500">Your subscription has been updated.</p>
      <button type="button" onClick={() => router.push('/home')} className="mt-6 rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-[#c4a030]">
        Back to Home
      </button>
    </div>
  );
}
