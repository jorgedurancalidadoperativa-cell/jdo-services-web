import type { Metadata } from 'next';
import './globals.css';
import './corporate.css';

export const metadata: Metadata = {
  title: 'GRUPO JDO | Una visión. Múltiples soluciones.',
  description: 'GRUPO JDO integra unidades de negocio especializadas en mantenimiento, conservación, administración residencial y cuidado de inmuebles en México.',
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="es"><body>{children}</body></html>; }
