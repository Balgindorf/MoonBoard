import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: Props) {
    return (
        <AuthLayout
            title="Iniciar Sesion"
            description="Ingresa tus credenciales para acceder a Moon Board"
        >
            <Head title="Log in" />
<Form
    {...store.form()}
    resetOnSuccess={['password']}
    className="flex flex-col gap-5"
>
    {({ processing, errors }) => (
        <>
            <div className="grid gap-5">
                {/* Email */}
                <div className="grid gap-2 group">
                    <Label htmlFor="email" className="text-white/70 ml-1 font-normal transition-colors group-focus-within:text-white">
                        Correo Electrónico
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        required
                        autoFocus
                        placeholder="tu@ejemplo.com"
                        className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                   transition-all duration-300 ease-in-out
                                   focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                   hover:border-white/25"
                    />
                    <InputError message={errors.email} />
                </div>

                {/* Password */}
                <div className="grid gap-2 group">
                    <div className="flex items-center justify-between ml-1">
                        <Label htmlFor="password" className="text-white/70 font-normal transition-colors group-focus-within:text-white">
                            Contraseña
                        </Label>
                        {canResetPassword && (
                            <TextLink 
                                href={request()} 
                                className="text-xs text-white/40 hover:text-white transition-colors underline-offset-4 hover:underline"
                            >
                                ¿La olvidaste?
                            </TextLink>
                        )}
                    </div>
                    <Input
                        id="password"
                        type="password"
                        name="password"
                        required
                        placeholder="••••••••"
                        className="h-12 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-gray-500 
                                   transition-all duration-300 ease-in-out
                                   focus:bg-white/[0.08] focus:border-white/40 focus:ring-4 focus:ring-white/5 focus:outline-none
                                   hover:border-white/25"
                    />
                    <InputError message={errors.password} />
                </div>

                {/* Remember Me */}
                <div className="flex items-center space-x-2 ml-1">
                    <Checkbox 
                        id="remember" 
                        name="remember" 
                        className="border-white/20 bg-transparent transition-transform active:scale-90 data-[state=checked]:bg-white data-[state=checked]:text-black" 
                    />
                    <Label htmlFor="remember" className="text-sm font-light text-white/50 cursor-pointer hover:text-white transition-colors">
                        Mantener sesión iniciada
                    </Label>
                </div>

                {/* Button con efecto de click */}
                <Button
                    type="submit"
                    className="mt-2 h-12 w-full rounded-xl bg-white text-black font-bold 
                               transition-all duration-200 
                               hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]
                               active:scale-[0.97] disabled:opacity-50"
                    disabled={processing}
                >
                    {processing ? <Spinner className="mr-2 border-black/20 border-t-black" /> : null}
                    Iniciar Sesión
                </Button>
            </div>

            {canRegister && (
                <div className="mt-4 text-center text-sm text-white/30">
                    ¿Nuevo en la comunidad?{' '}
                    <TextLink href={register()} className="font-medium text-white/70 hover:text-white transition-colors">
                        Crea una cuenta
                    </TextLink>
                </div>
            )}
        </>
    )}
</Form>

            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}
