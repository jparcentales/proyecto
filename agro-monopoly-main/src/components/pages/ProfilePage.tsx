import { useMember } from '@/integrations';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { User, Mail, Calendar, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { member, actions } = useMember();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await actions.logout();
    navigate('/');
  };

  const firstName = member?.contact?.firstName || 'Usuario';
  const lastName = member?.contact?.lastName || '';
  const email = member?.loginEmail || '';
  const nickname = member?.profile?.nickname || firstName;
  const createdDate = member?._createdDate 
    ? new Date(member._createdDate).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : 'No disponible';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold font-heading text-foreground mb-2">
              Mi Perfil
            </h1>
            <p className="text-gray-600 font-paragraph">
              Gestiona tu información personal y configuración de cuenta
            </p>
          </div>

          <div className="grid gap-6">
            {/* Profile Card */}
            <Card className="p-8 bg-white shadow-lg border-0">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading text-foreground mb-1">
                    {firstName} {lastName}
                  </h2>
                  <p className="text-gray-600 font-paragraph">
                    @{nickname}
                  </p>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-leaf-green rounded-full flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Mail className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-gray-600 font-paragraph">Correo Electrónico</p>
                    <p className="font-semibold text-foreground font-paragraph">{email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-gray-600 font-paragraph">Miembro desde</p>
                    <p className="font-semibold text-foreground font-paragraph">{createdDate}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Account Status */}
            <Card className="p-8 bg-white shadow-lg border-0">
              <h3 className="text-xl font-bold font-heading text-foreground mb-4">
                Estado de la Cuenta
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <span className="font-paragraph text-foreground">Correo verificado</span>
                  <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-semibold">
                    ✓ Verificado
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <span className="font-paragraph text-foreground">Estado de cuenta</span>
                  <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm font-semibold">
                    Activa
                  </span>
                </div>
              </div>
            </Card>

            {/* Logout Button */}
            <div className="flex gap-4">
              <Button
                onClick={handleLogout}
                className="flex-1 bg-destructive hover:bg-destructive/90 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <LogOut size={20} />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
