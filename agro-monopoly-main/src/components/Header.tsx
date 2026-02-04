import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Leaf, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMember } from '@/integrations';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { member, isAuthenticated, isLoading, actions } = useMember();

  return (
    <header className="w-full bg-gradient-to-r from-primary to-leaf-green border-b border-earth-dark/20 sticky top-0 z-50 shadow-md">
      <div className="max-w-[100rem] mx-auto px-6 md:px-8 py-4 md:py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-heading text-xl md:text-2xl text-white font-bold flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Leaf className="w-6 h-6 md:w-8 md:h-8" />
            <span className="hidden sm:inline">Monopolio Agrícola</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link to="/" className="font-paragraph text-sm lg:text-base text-white hover:text-earth-light transition-colors">
              Inicio
            </Link>
            <Link to="/como-jugar" className="font-paragraph text-sm lg:text-base text-white hover:text-earth-light transition-colors">
              Cómo Jugar
            </Link>
            <Link to="/creacion" className="font-paragraph text-sm lg:text-base text-white hover:text-earth-light transition-colors">
              Creación
            </Link>
            <Link to="/reglas" className="font-paragraph text-sm lg:text-base text-white hover:text-earth-light transition-colors">
              Reglas
            </Link>
            <Link to="/preguntas" className="font-paragraph text-sm lg:text-base text-white hover:text-earth-light transition-colors">
              Preguntas
            </Link>
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-white font-paragraph text-sm"
                >
                  <User size={16} />
                  <span className="hidden lg:inline">{member?.profile?.nickname || 'Perfil'}</span>
                </Link>
                <button
                  onClick={actions.logout}
                  className="flex items-center gap-2 px-3 py-2 bg-destructive hover:bg-destructive/90 rounded-lg transition-colors text-white font-paragraph font-semibold text-sm"
                >
                  <LogOut size={16} />
                  <span className="hidden lg:inline">Salir</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-white text-primary hover:bg-earth-light rounded-lg transition-colors font-paragraph font-semibold text-sm"
              >
                Iniciar Sesión
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-6 flex flex-col gap-4 pb-4 border-t border-white/20 pt-4">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="font-paragraph text-base text-white hover:text-earth-light transition-colors py-2"
            >
              Inicio
            </Link>
            <Link
              to="/como-jugar"
              onClick={() => setIsMenuOpen(false)}
              className="font-paragraph text-base text-white hover:text-earth-light transition-colors py-2"
            >
              Cómo Jugar
            </Link>
            <Link
              to="/creacion"
              onClick={() => setIsMenuOpen(false)}
              className="font-paragraph text-base text-white hover:text-earth-light transition-colors py-2"
            >
              Creación
            </Link>
            <Link
              to="/reglas"
              onClick={() => setIsMenuOpen(false)}
              className="font-paragraph text-base text-white hover:text-earth-light transition-colors py-2"
            >
              Reglas
            </Link>
            <Link
              to="/preguntas"
              onClick={() => setIsMenuOpen(false)}
              className="font-paragraph text-base text-white hover:text-earth-light transition-colors py-2"
            >
              Preguntas
            </Link>

            {/* Mobile Auth Section */}
            <div className="border-t border-white/20 pt-4 mt-4 flex flex-col gap-3">
              {isLoading ? (
                <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-white font-paragraph"
                  >
                    <User size={18} />
                    {member?.profile?.nickname || 'Perfil'}
                  </Link>
                  <button
                    onClick={() => {
                      actions.logout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-destructive hover:bg-destructive/90 rounded-lg transition-colors text-white font-paragraph font-semibold"
                  >
                    <LogOut size={18} />
                    Salir
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-6 py-2 bg-white text-primary hover:bg-earth-light rounded-lg transition-colors font-paragraph font-semibold text-center"
                >
                  Iniciar Sesión
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export { Header };
export default Header;
