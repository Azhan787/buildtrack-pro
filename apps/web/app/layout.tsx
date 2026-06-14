import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Toaster } from 'sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BuildTrack Pro — Enterprise Construction Management',
  description:
    'The most powerful construction management platform. Track projects, manage materials, control budgets, and leverage AI-powered insights — all in one place.',
  keywords: [
    'construction management',
    'project tracking',
    'material management',
    'budget tracking',
    'AI construction',
    'building software',
  ],
  authors: [{ name: 'BuildTrack Pro' }],
  openGraph: {
    title: 'BuildTrack Pro — Enterprise Construction Management',
    description: 'The most powerful construction management platform.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast: 'bg-card border-border text-foreground shadow-elevated',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
