import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import { useEffect, useState, useRef } from 'react';

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {
    const { auth } = usePage().props;
    const [scrolled, setScrolled] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [statsVisible, setStatsVisible] = useState(false);
    const statsRef = useRef<HTMLElement>(null);
    const animationRef = useRef<number>(200);

    // Contadores animados
    const [counts, setCounts] = useState({
        escaladores: 0,
        rutas: 0,
        paises: 0,
        entrenos: 0,
    });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Intersection Observer para activar contadores
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setStatsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }

        return () => {
            if (statsRef.current) {
                observer.unobserve(statsRef.current);
            }
        };
    }, []);

    // Efecto para animar contadores con easing suave
    useEffect(() => {
        if (!statsVisible) return;

        const finalValues = {
            escaladores: 15000,
            rutas: 50000,
            paises: 200,
            entrenos: 1000000,
        };

        const duration = 3000; // 3 segundos
        const startTime = performance.now();

        // Función de easing easeOutCubic
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

        const animateCounts = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);

            setCounts({
                escaladores: Math.floor(finalValues.escaladores * easedProgress),
                rutas: Math.floor(finalValues.rutas * easedProgress),
                paises: Math.floor(finalValues.paises * easedProgress),
                entrenos: Math.floor(finalValues.entrenos * easedProgress),
            });

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(animateCounts);
            } else {
                // Asegurar valores finales exactos
                setCounts(finalValues);
            }
        };

        animationRef.current = requestAnimationFrame(animateCounts);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [statsVisible]);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const parallaxOffset = scrollY * 0.3;

    return (
        <>
            <Head title="Moon Board - La red social de escaladores">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=poppins:300,400,500,600,700,800"
                    rel="stylesheet"
                />
                <style>{`
                    html {
                        scroll-behavior: smooth;
                    }
                    ::-webkit-scrollbar {
                        width: 8px;
                        height: 8px;
                    }
                    ::-webkit-scrollbar-track {
                        background: #f1f1f1;
                        border-radius: 10px;
                    }
                    ::-webkit-scrollbar-thumb {
                        background: #2563eb;
                        border-radius: 10px;
                    }
                    ::-webkit-scrollbar-thumb:hover {
                        background: #1d4ed8;
                    }
                    * {
                        scrollbar-width: thin;
                        scrollbar-color: #2563eb #f1f1f1;
                    }
                `}</style>
            </Head>
            <div className="min-h-screen bg-white font-poppins text-gray-900 dark:bg-gray-950 dark:text-gray-100">
                {/* Header */}
                <header
                    className={`sticky top-0 z-50 w-full transition-all duration-300 ${
                        scrolled ? 'py-2' : 'py-4'
                    }`}
                >
                    <nav
                        className={`mx-auto transition-all duration-300 ${
                            scrolled
                                ? 'max-w-5xl rounded-2xl bg-white/60 px-6 py-3 shadow-lg backdrop-blur-md dark:bg-gray-900/60'
                                : 'max-w-7xl bg-transparent px-6 lg:px-8'
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-[#2563eb] text-white">
                                    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" fill="currentColor" />
                                    </svg>
                                </div>
                                <span className="text-lg font-bold">Moon Board</span>
                            </div>

                            <div className="hidden items-center gap-6 md:flex">
                                <a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="text-sm font-medium transition-colors hover:text-[#2563eb]">Características</a>
                                <a href="#testimonials" onClick={(e) => handleSmoothScroll(e, 'testimonials')} className="text-sm font-medium transition-colors hover:text-[#2563eb]">Testimonios</a>
                                <a href="#gallery" onClick={(e) => handleSmoothScroll(e, 'gallery')} className="text-sm font-medium transition-colors hover:text-[#2563eb]">Galería</a>
                            </div>

                            <div className="flex items-center gap-3">
                                {auth.user ? (
                                    <Link href={dashboard()} className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-1.5 text-sm font-medium transition-all hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500">
                                        <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 1L1 5v6h14V5l-7-4z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link href={login()} className="inline-block rounded-full border border-transparent px-5 py-1.5 text-sm font-medium transition-all hover:border-gray-300 dark:hover:border-gray-600">
                                            Iniciar Sesión
                                        </Link>
                                        {canRegister && (
                                            <Link href={register()} className="inline-block rounded-full bg-[#2563eb] px-5 py-1.5 text-sm font-medium text-white transition-all hover:bg-[#1d4ed8]">
                                                Regístrate
                                            </Link>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </nav>
                </header>

                {/* Hero */}
                <section className="relative mx-auto max-w-7xl px-6 pt-10 lg:pt-16 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                        <div
                            className="relative h-[70vh] min-h-[600px] w-full"
                            style={{
                                transform: `translateY(${parallaxOffset}px)`,
                                transition: 'transform 0.1s linear',
                            }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1522163182402-834f871fd851?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
                                alt="Escalada en roca"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40" />
                        </div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                            <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
                                🧗‍♂️ Más de 15,000 escaladores ya confían en nosotros
                            </span>
                            <h1 className="max-w-4xl text-5xl font-extrabold leading-tight lg:text-7xl">
                                <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                                    Conecta, entrena, supera
                                </span>
                            </h1>
                            <p className="mt-4 max-w-2xl text-lg text-white/90">
                                La red social que une a escaladores de todo el mundo. Comparte rutas, sigue tu progreso y alcanza nuevos grados.
                            </p>
                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                {!auth.user && (
                                    <Link
                                        href={register()}
                                        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#2563eb] px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-[#1d4ed8] hover:shadow-xl"
                                    >
                                        <span className="relative z-10">Empieza gratis</span>
                                        <svg className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </Link>
                                )}
                                <a
                                    href="#features"
                                    onClick={(e) => handleSmoothScroll(e, 'features')}
                                    className="inline-flex items-center gap-2 rounded-full border border-white px-8 py-3 text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10"
                                >
                                    Descubre más
                                </a>
                            </div>
                        </div>

                        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
                            <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7m14-6l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </section>

                {/* Características con colores vibrantes */}
                <section id="features" className="bg-white py-24 dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <h2 className="text-center text-3xl font-light text-gray-900 dark:text-white">
                            <span className="font-bold">Todo lo que necesitas</span> para llevar tu escalada al siguiente nivel
                        </h2>
                        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    title: 'Estadísticas avanzadas',
                                    desc: 'Sigue tu progreso con gráficos detallados de tus rutas, intensidad y volumen.',
                                    icon: (
                                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#2563eb]">
                                            <path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h-2v2z" fill="currentColor" />
                                        </svg>
                                    ),
                                    color: '#FFFFFF'
                                },
                                {
                                    title: 'Biblioteca de rutas',
                                    desc: 'Accede a miles de rutas creadas por la comunidad, filtra por dificultad, ángulo y estilo.',
                                    icon: (
                                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#f97316]">
                                            <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z" fill="currentColor" />
                                        </svg>
                                    ),
                                    color: '#FFFFFF'
                                },
                                {
                                    title: 'Comentarios y feedback',
                                    desc: 'Comparte tus sensaciones, recibe consejos y ayuda a otros escaladores.',
                                    icon: (
                                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#10b981]">
                                            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="currentColor" />
                                        </svg>
                                    ),
                                    color: '#FFFFFF'
                                },
                                {
                                    title: 'Retos mensuales',
                                    desc: 'Participa en desafíos temáticos y gana insignias para tu perfil.',
                                    icon: (
                                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#8b5cf6]">
                                            <path d="M12 2L15 9H22L16 14L19 21L12 16.5L5 21L8 14L2 9H9L12 2Z" fill="currentColor" />
                                        </svg>
                                    ),
                                    color: '#FFFFFF'
                                },
                                {
                                    title: 'App móvil',
                                    desc: 'Lleva tu Moon Board a todas partes con nuestra app para iOS y Android.',
                                    icon: (
                                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ec4899]">
                                            <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" fill="currentColor" />
                                        </svg>
                                    ),
                                    color: '#FFFFFF'
                                },
                                {
                                    title: 'Comunidad global',
                                    desc: 'Conecta con escaladores de todo el mundo, organiza quedadas.',
                                    icon: (
                                        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#14b8a6]">
                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor" />
                                        </svg>
                                    ),
                                    color: '#FFFFFF'
                                },
                            ].map((feat, i) => (
                                <div
                                    key={i}
                                    className="group rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800"
                                    style={{ borderTop: `4px solid ${feat.color}` }}
                                >
                                    <div className="mb-4 w-fit rounded-lg p-3" style={{ backgroundColor: `${feat.color}20` }}>
                                        {feat.icon}
                                    </div>
                                    <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{feat.title}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Estadísticas con animación suave */}
                <section ref={statsRef} className="bg-gradient-to-r from-[#2563eb] to-[#9c5252] py-20 text-white">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
                            <div className="transform transition-transform duration-300 hover:scale-110">
                                <div className="text-5xl font-bold">{counts.escaladores.toLocaleString()}+</div>
                                <div className="mt-2 text-lg font-light text-white/80">Escaladores</div>
                            </div>
                            <div className="transform transition-transform duration-300 hover:scale-110">
                                <div className="text-5xl font-bold">{counts.rutas.toLocaleString()}+</div>
                                <div className="mt-2 text-lg font-light text-white/80">Rutas</div>
                            </div>
                            <div className="transform transition-transform duration-300 hover:scale-110">
                                <div className="text-5xl font-bold">{counts.paises}+</div>
                                <div className="mt-2 text-lg font-light text-white/80">Países</div>
                            </div>
                            <div className="transform transition-transform duration-300 hover:scale-110">
                                <div className="text-5xl font-bold">{counts.entrenos.toLocaleString()}+</div>
                                <div className="mt-2 text-lg font-light text-white/80">Entrenos</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonios - Versión moderna */}
                <section id="testimonials" className="bg-white py-24 dark:bg-gray-950">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-3xl font-light text-gray-900 dark:text-white">
                                <span className="font-bold">Lo que dicen</span> nuestros usuarios
                            </h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                                Más de 15,000 escaladores ya confían en nosotros para llevar su entrenamiento al siguiente nivel.
                            </p>
                        </div>

                        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
                            {[
                                {
                                    name: 'Carlos Méndez',
                                    role: 'Escalador deportivo',
                                    text: 'Moon Board transformó mi forma de entrenar. Las estadísticas y la comunidad me mantienen motivado.',
                                    color: '#2563eb',
                                    grade: '7c+',
                                    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                                },
                                {
                                    name: 'Laura Gutiérrez',
                                    role: 'Escaladora de boulder',
                                    text: 'Encontrar rutas de mi nivel y compartir mis progresos nunca fue tan fácil. ¡Recomendado!',
                                    color: '#f97316',
                                    grade: '8a',
                                    image: 'https://images.unsplash.com/photo-1494790108755-27193f48e1e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                                },
                                {
                                    name: 'Javier Ruiz',
                                    role: 'Entrenador de escalada',
                                    text: 'Uso Moon Board con mis alumnos. La biblioteca de rutas y los retos son herramientas increíbles.',
                                    color: '#10b981',
                                    grade: '7b+',
                                    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                                },
                            ].map((t, i) => (
                                <div
                                    key={i}
                                    className="group relative rounded-2xl bg-white p-8 shadow-xl transition-all hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800"
                                >
                                    {/* Decoración superior con color */}
                                    <div
                                        className="absolute top-0 left-0 h-2 w-full rounded-t-2xl"
                                        style={{ backgroundColor: t.color }}
                                    />

                                    {/* Comillas decorativas */}
                                    <div className="absolute top-6 right-6 text-6xl opacity-10 select-none" style={{ color: t.color }}>
                                        &quot;
                                    </div>

                                    {/* Perfil */}
                                    <div className="flex items-center gap-4 mb-6">
                                        <img
                                            src={t.image}
                                            alt={t.name}
                                            className="h-16 w-16 rounded-full object-cover border-2"
                                            style={{ borderColor: t.color }}
                                        />
                                        <div>
                                            <p className="text-lg font-bold text-gray-900 dark:text-white">{t.name}</p>
                                            <p className="text-sm font-medium" style={{ color: t.color }}>{t.role}</p>
                                            <span className="inline-block mt-1 text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                                                Grado: {t.grade}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Texto del testimonio */}
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
                                        {t.text}
                                    </p>

                                    {/* Calificación con estrellas (opcional) */}
                                    <div className="mt-4 flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <svg key={star} className="h-5 w-5 fill-current text-yellow-400" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Botón para ver más testimonios (opcional) */}
                        <div className="mt-12 text-center">
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 transition-all hover:border-gray-400 dark:border-gray-600 dark:text-gray-300 dark:hover:border-gray-500"
                            >
                                Ver más testimonios
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Galería - Versión moderna con lightbox */}
<section id="gallery" className="bg-gray-100 py-24 dark:bg-gray-900">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white">
                <span className="font-bold">Inspírate</span> con la comunidad
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                Miles de escaladores comparten sus momentos. Descubre las fotos más destacadas.
            </p>
        </div>

        {/* Grid tipo masonry */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(200px,auto)]">
            {[
                {
                    src: 'https://images.unsplash.com/photo-1605540436563-5bca919aeae1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    alt: 'Boulder',
                    color: '#2563eb',
                    user: '@carlos_m',
                    likes: 234,
                    span: 'row-span-2', // imagen más alta
                },
                {
                    src: 'https://images.unsplash.com/photo-1526491109672-74740652b963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    alt: 'Roca',
                    color: '#f97316',
                    user: '@laura_g',
                    likes: 189,
                    span: 'row-span-1',
                },
                {
                    src: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    alt: 'Entrenamiento',
                    color: '#10b981',
                    user: '@javier_r',
                    likes: 312,
                    span: 'row-span-1',
                },
                {
                    src: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    alt: 'Comunidad',
                    color: '#8b5cf6',
                    user: '@ana_m',
                    likes: 456,
                    span: 'row-span-2', // imagen más alta
                },
                // Imágenes adicionales para más variedad
                {
                    src: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    alt: 'Escalada nocturna',
                    color: '#ec4899',
                    user: '@nocturno',
                    likes: 98,
                    span: 'row-span-1',
                },
                {
                    src: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    alt: 'Roca',
                    color: '#14b8a6',
                    user: '@alex',
                    likes: 567,
                    span: 'row-span-1',
                },
            ].map((img, i) => (
                <div
                    key={i}
                    className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl ${img.span}`}
                    style={{ boxShadow: `0 10px 25px -5px ${img.color}40` }}
                >
                    <img
                        src={img.src}
                        alt={img.alt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Overlay con degradado y efectos */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    
                    {/* Contenido del overlay */}
                    <div className="absolute bottom-0 left-0 right-0 translate-y-6 transform p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <div className="flex items-center justify-between text-white">
                            <div>
                                <p className="text-sm font-semibold">{img.user}</p>
                                <div className="flex items-center gap-1 text-xs">
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                        <path d="M10 18.35l-1.45-1.32C4.06 12.25 0 8.54 0 4.5 0 1.42 2.42 0 5.5 0 7.24 0 9 1 10 2.62 11 1 12.76 0 14.5 0 17.58 0 20 1.42 20 4.5c0 4.04-4.06 7.75-8.55 12.54L10 18.35z" />
                                    </svg>
                                    <span>{img.likes}</span>
                                </div>
                            </div>
                            <button
                                className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition hover:bg-white/40"
                                onClick={() => window.open(img.src, '_blank')}
                            >
                                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Etiqueta de color en la esquina */}
                    <div
                        className="absolute top-3 right-3 h-2 w-2 rounded-full"
                        style={{ backgroundColor: img.color }}
                    />
                </div>
            ))}
        </div>
    </div>

    {/* Lightbox modal simple (opcional - se puede implementar con estado) */}
    {/* Si quieres un modal real, necesitarías un estado y un componente aparte. Por simplicidad, he puesto un onClick que abre la imagen en nueva pestaña. */}
</section>
{/* CTA final - Versión minimalista */}
{!auth.user && (
    <section className="bg-white py-24 dark:bg-gray-950">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="text-4xl font-light text-gray-900 dark:text-white sm:text-5xl">
                <span className="font-bold">Únete</span> a la comunidad
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                Miles de escaladores ya comparten sus rutas y progresos. Empieza hoy.
            </p>
            <div className="mt-8">
                <Link
                    href={register()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-8 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-[#1d4ed8] hover:shadow-lg"
                >
                    Crear cuenta gratis
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Sin compromiso. Cancela cuando quieras.
            </p>
        </div>
    </section>
)}

                {/* Footer */}
                <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                            <div>
                                <div className="mb-4 flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-[#2563eb] text-white">
                                        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" fill="currentColor" />
                                        </svg>
                                    </div>
                                    <span className="text-lg font-bold">Moon Board</span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300">La red social definitiva para escaladores. Comparte rutas, sigue tu progreso y conecta con una comunidad global.</p>
                            </div>
                            <div>
                                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Enlaces rápidos</h4>
                                <ul className="space-y-2 text-sm">
                                    <li><a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="text-gray-600 transition-colors hover:text-[#2563eb] dark:text-gray-300">Características</a></li>
                                    <li><a href="#testimonials" onClick={(e) => handleSmoothScroll(e, 'testimonials')} className="text-gray-600 transition-colors hover:text-[#2563eb] dark:text-gray-300">Testimonios</a></li>
                                    <li><a href="#gallery" onClick={(e) => handleSmoothScroll(e, 'gallery')} className="text-gray-600 transition-colors hover:text-[#2563eb] dark:text-gray-300">Galería</a></li>
                                    <li><a href="#" className="text-gray-600 transition-colors hover:text-[#2563eb] dark:text-gray-300">Blog</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Contacto</h4>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-3">
                                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="text-gray-600 dark:text-gray-300">Av. Escalada 123, Madrid</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <a href="mailto:info@moonboard.com" className="text-gray-600 transition-colors hover:text-[#2563eb] dark:text-gray-300">info@moonboard.com</a>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <a href="tel:+34912345678" className="text-gray-600 transition-colors hover:text-[#2563eb] dark:text-gray-300">+34 912 345 678</a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Dónde estamos</h4>
                                <div className="flex h-32 w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                    <div className="text-center">
                                        <svg className="mx-auto mb-1 h-8 w-8 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                        </svg>
                                        <span>Mapa interactivo</span>
                                    </div>
                                </div>
                                <p className="mt-2 text-xs text-gray-600 dark:text-gray-300">Próximamente podrás ver nuestro gimnasio en el mapa.</p>
                            </div>
                        </div>
                        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-xs text-gray-600 dark:border-gray-800 dark:text-gray-300">
                            © {new Date().getFullYear()} Moon Board. Todos los derechos reservados.
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}