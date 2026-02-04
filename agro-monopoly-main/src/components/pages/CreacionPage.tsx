import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { ProcesodeCreacin } from '@/entities';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function CreacionPage() {
  const [phases, setPhases] = useState<ProcesodeCreacin[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPhases();
  }, []);

  const loadPhases = async () => {
    try {
      const result = await BaseCrudService.getAll<ProcesodeCreacin>('procesodecreacion');
      const sortedPhases = result.items.sort((a, b) => {
        const dateA = a.phaseDate ? new Date(a.phaseDate).getTime() : 0;
        const dateB = b.phaseDate ? new Date(b.phaseDate).getTime() : 0;
        return dateA - dateB;
      });
      setPhases(sortedPhases);
    } catch (error) {
      console.error('Error loading phases:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return '';
    try {
      return format(new Date(date), 'MMMM yyyy', { locale: es });
    } catch {
      return '';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-secondary to-field-green py-20 px-8">
        <div className="max-w-[100rem] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl text-white mb-6"
          >
            Proceso de Creación
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-paragraph text-xl text-white/90 max-w-3xl mx-auto"
          >
            Descubre la historia y el desarrollo detrás del Monopolio Agrícola del Ecuador, desde la idea inicial hasta el producto final.
          </motion.p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="w-full py-20 px-8">
        <div className="max-w-[100rem] mx-auto min-h-[400px]">
          {isLoading ? null : phases.length > 0 ? (
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-primary/20 transform -translate-x-1/2" />

              <div className="space-y-20">
                {phases.map((phase, index) => (
                  <motion.div
                    key={phase._id}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex flex-col lg:flex-row gap-8 items-center ${
                      index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Content */}
                    <div className="w-full lg:w-5/12">
                      <div className="bg-secondary rounded-3xl p-8">
                        {phase.phaseDate && (
                          <div className="inline-block bg-primary text-primary-foreground rounded-full px-4 py-2 mb-4">
                            <span className="font-paragraph text-sm font-semibold">
                              {formatDate(phase.phaseDate)}
                            </span>
                          </div>
                        )}
                        <h2 className="font-heading text-3xl text-primary mb-4">
                          {phase.phaseTitle}
                        </h2>
                        {phase.phaseDescription && (
                          <p className="font-paragraph text-base text-primary mb-6 leading-relaxed">
                            {phase.phaseDescription}
                          </p>
                        )}
                        {phase.keyLearnings && (
                          <div className="bg-background rounded-2xl p-6">
                            <h3 className="font-heading text-lg text-primary mb-3">
                              Aprendizajes Clave
                            </h3>
                            <p className="font-paragraph text-base text-primary">
                              {phase.keyLearnings}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="hidden lg:flex w-2/12 justify-center">
                      <div className="w-6 h-6 bg-primary rounded-full border-4 border-background" />
                    </div>

                    {/* Image */}
                    <div className="w-full lg:w-5/12">
                      {phase.processImage && (
                        <div className="rounded-3xl overflow-hidden">
                          <Image
                            src={phase.processImage}
                            alt={phase.phaseTitle || 'Fase del proceso'}
                            width={500}
                            className="w-full h-auto"
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-paragraph text-xl text-primary">
                No hay información del proceso de creación disponible en este momento.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
