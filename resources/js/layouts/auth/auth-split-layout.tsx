import { Link, usePage } from '@inertiajs/react';
import type { AuthLayoutProps } from '@/types';
import { home } from '@/routes';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { name } = usePage().props;

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-950 px-4 py-12 sm:px-6 lg:px-8">
            {/* Fondo decorativo con imagen de escalada */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1522163182402-834f871fd851?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
                    className="h-full w-full object-cover opacity-30 grayscale-[0.3]"
                    alt="Background"
                />
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Logo y Nombre */}
                <div className="mb-8 flex flex-col items-center">
                    <Link href={home()} className="flex items-center gap-2 transition-transform hover:scale-105">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563eb] text-white shadow-lg shadow-blue-500/20">
                            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" fill="currentColor" />
                            </svg>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white">Moon Board</span>
                    </Link>
                </div>

                {/* Tarjeta de Login con Glassmorphism */}
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl dark:bg-gray-900/40">
                    <div className="mb-8 flex flex-col gap-2 text-center">
                        <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
                        <p className="text-sm text-gray-400">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}