import type { Metadata } from 'next';
import { SessionProvider } from '@/components/SessionProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'TheThirdEye — Blockchain Security & Audit',
  description: 'Web3 Security Operating System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-bg text-white">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
