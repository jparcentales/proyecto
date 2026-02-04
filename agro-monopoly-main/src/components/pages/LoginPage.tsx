import { useState } from 'react';
import { useMember } from '@/integrations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Mail, Lock, User } from 'lucide-react';

export default function LoginPage() {
  const { actions } = useMember();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Wix login redirects to the current page after authentication
      actions.login();
    } catch (err) {
      setError('Error al iniciar sesión. Intenta de nuevo.');
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Wix registration - uses the same login flow which handles registration
      // The Wix Members SDK will show a registration option if user doesn't exist
      actions.login();
    } catch (err) {
      setError('Error al registrarse. Intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md p-8 bg-white shadow-lg border-0">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-heading text-foreground mb-2">
              Acceso a tu Cuenta
            </h1>
            <p className="text-gray-600 font-paragraph">
              Inicia sesión o crea una nueva cuenta para acceder a tu perfil
            </p>
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              {loading ? 'Procesando...' : 'Iniciar Sesión / Registrarse'}
            </Button>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center font-paragraph">
              Al continuar, aceptas nuestros términos de servicio y política de privacidad
            </p>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900 font-paragraph">
              <strong>ℹ️ Información:</strong> Se abrirá una ventana de autenticación segura donde podrás iniciar sesión o crear una nueva cuenta.
            </p>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
