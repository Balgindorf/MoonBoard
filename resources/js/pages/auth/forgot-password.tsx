import { Form, Head } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <AuthLayout
            title="Recuperar contraseña"
            description="Ingresa tu correo electrónico y te enviaremos un enlace para restablecerla."
        >
            <Head title="Recuperar contraseña" />

            <div className="flex flex-col gap-5 mt-2">
                <Form {...email.form()} className="flex flex-col gap-5">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2 group">
                                <Label htmlFor="email" className="text-white/70 ml-1 font-normal transition-colors group-focus-within:text-white">
                                    Correo Electrónico
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="off"
                                    autoFocus
                                    placeholder="tu@ejemplo.com"
                                    className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                               transition-all duration-300 ease-in-out
                                               focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                               hover:border-white/25"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 h-12 w-full rounded-xl bg-white text-black font-bold 
                                           transition-all duration-200 
                                           hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]
                                           active:scale-[0.97] disabled:opacity-50"
                                disabled={processing}
                                data-test="email-password-reset-link-button"
                            >
                                {processing && (
                                    <LoaderCircle className="mr-2 h-5 w-5 animate-spin text-black" />
                                )}
                                Enviar enlace de recuperación
                            </Button>
                        </>
                    )}
                </Form>

                {/* Mensaje de éxito estilizado para el modo oscuro */}
                {status && (
                    <div className="text-center text-sm font-medium text-green-400 bg-green-400/10 py-2.5 rounded-xl border border-green-400/20">
                        {status}
                    </div>
                )}

                {/* Enlace de regreso al Login */}
                <div className="mt-2 text-center text-sm text-white/30">
                    O vuelve para{' '}
                    <TextLink href={login()} className="font-medium text-white/70 hover:text-white transition-colors">
                        iniciar sesión
                    </TextLink>
                </div>
            </div>
        </AuthLayout>
    );
}