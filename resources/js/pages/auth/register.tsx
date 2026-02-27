import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    return (
        <AuthLayout
            title="Crear una cuenta"
            description="Ingresa tus datos a continuación para registrarte en Moon Board"
        >
            <Head title="Registro" />
            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-5">
                            {/* Name Input con Animación */}
                            <div className="grid gap-2 group">
                                <Label htmlFor="name" className="text-white/70 ml-1 font-normal transition-colors group-focus-within:text-white">
                                    Nombre completo
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    name="name"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    placeholder="Tu nombre"
                                    className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                               transition-all duration-300 ease-in-out
                                               focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                               hover:border-white/25"
                                />
                                <InputError message={errors.name} />
                            </div>

                            {/* Email Input con Animación */}
                            <div className="grid gap-2 group">
                                <Label htmlFor="email" className="text-white/70 ml-1 font-normal transition-colors group-focus-within:text-white">
                                    Correo Electrónico
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    placeholder="email@ejemplo.com"
                                    className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                               transition-all duration-300 ease-in-out
                                               focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                               hover:border-white/25"
                                />
                                <InputError message={errors.email} />
                            </div>

                            {/* Password Input con Animación */}
                            <div className="grid gap-2 group">
                                <Label htmlFor="password" className="text-white/70 ml-1 font-normal transition-colors group-focus-within:text-white">
                                    Contraseña
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    placeholder="••••••••"
                                    className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                               transition-all duration-300 ease-in-out
                                               focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                               hover:border-white/25"
                                />
                                <InputError message={errors.password} />
                            </div>

                            {/* Confirm Password Input con Animación */}
                            <div className="grid gap-2 group">
                                <Label htmlFor="password_confirmation" className="text-white/70 ml-1 font-normal transition-colors group-focus-within:text-white">
                                    Confirmar contraseña
                                </Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    placeholder="••••••••"
                                    className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                               transition-all duration-300 ease-in-out
                                               focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                               hover:border-white/25"
                                />
                                <InputError message={errors.password_confirmation} />
                            </div>

                            {/* Button Blanco con efecto de click (active:scale) */}
                            <Button
                                type="submit"
                                tabIndex={5}
                                data-test="register-user-button"
                                className="mt-2 h-12 w-full rounded-xl bg-white text-black font-bold 
                                           transition-all duration-200 
                                           hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]
                                           active:scale-[0.97] disabled:opacity-50"
                                disabled={processing}
                            >
                                {processing ? <Spinner className="mr-2 border-black/20 border-t-black" /> : null}
                                Crear cuenta
                            </Button>
                        </div>

                        {/* Enlace al Login con estilos animados */}
                        <div className="mt-4 text-center text-sm text-white/30">
                            ¿Ya tienes una cuenta?{' '}
                            <TextLink href={login()} tabIndex={6} className="font-medium text-white/70 hover:text-white transition-colors">
                                Inicia sesión
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}