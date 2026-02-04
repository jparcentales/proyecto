import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-primary to-leaf-green text-primary-foreground py-12 md:py-16 px-6 md:px-8">
      <div className="max-w-[100rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 md:w-6 md:h-6" />
              <h3 className="font-heading text-lg md:text-2xl">Monopolio Agrícola del Ecuador</h3>
            </div>
            <p className="font-paragraph text-sm md:text-base opacity-90">
              Un juego educativo que celebra la diversidad agrícola de nuestro país y conecta generaciones con la tierra.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-heading text-lg md:text-xl mb-4">Navegación</h4>
            <nav className="flex flex-col gap-2 md:gap-3">
              <Link to="/" className="font-paragraph text-sm md:text-base opacity-90 hover:opacity-100 transition-opacity">
                Inicio
              </Link>
              <Link to="/como-jugar" className="font-paragraph text-sm md:text-base opacity-90 hover:opacity-100 transition-opacity">
                Cómo Jugar
              </Link>
              <Link to="/creacion" className="font-paragraph text-sm md:text-base opacity-90 hover:opacity-100 transition-opacity">
                Creación
              </Link>
              <Link to="/reglas" className="font-paragraph text-sm md:text-base opacity-90 hover:opacity-100 transition-opacity">
                Reglas
              </Link>
              <Link to="/galeria" className="font-paragraph text-sm md:text-base opacity-90 hover:opacity-100 transition-opacity">
                Galería
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg md:text-xl mb-4">Contacto</h4>
            <div className="flex flex-col gap-2 md:gap-3">
              <p className="font-paragraph text-sm md:text-base opacity-90">
                Ecuador
              </p>
              <p className="font-paragraph text-sm md:text-base opacity-90">
                Un proyecto educativo sobre agricultura ecuatoriana
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-primary-foreground/20 text-center">
          <p className="font-paragraph text-xs md:text-sm opacity-75">
            © {new Date().getFullYear()} Monopolio Agrícola del Ecuador. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
export default Footer;
