import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { InstruccionesdeJuego } from '@/entities';

export default function ComoJugarPage() {
  const [instructions, setInstructions] = useState<InstruccionesdeJuego[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInstructions();
  }, []);

  const loadInstructions = async () => {
    try {
      const result = await BaseCrudService.getAll<InstruccionesdeJuego>('instruccionesdejuego');
      const sortedInstructions = result.items.sort((a, b) => (a.stepOrder || 0) - (b.stepOrder || 0));
      setInstructions(sortedInstructions);
    } catch (error) {
      console.error('Error loading instructions:', error);
    } finally {
      setIsLoading(false);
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
            Cómo Jugar
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-paragraph text-xl text-white/90 max-w-3xl mx-auto"
          >
            Sigue estos pasos para dominar el Monopolio Agrícola del Ecuador y disfrutar de una experiencia única.
          </motion.p>
        </div>
      </section>

      {/* Instructions Section */}
      <section className="w-full py-20 px-8">
        <div className="max-w-[100rem] mx-auto min-h-[400px]">
          {isLoading ? null : instructions.length > 0 ? (
            <div className="space-y-16">
              {instructions.map((instruction, index) => (
                <motion.div
                  key={instruction._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } gap-12 items-center`}
                >
                  {/* Image */}
                  {instruction.stepImage && (
                    <div className="w-full lg:w-1/2">
                      <div className="rounded-3xl overflow-hidden bg-secondary p-8">
                        <Image
                          src={instruction.stepImage}
                          alt={instruction.stepTitle || 'Paso del juego'}
                          width={600}
                          className="w-full h-auto rounded-2xl"
                        />
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="w-full lg:w-1/2">
                    <div className="bg-secondary rounded-3xl p-10">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-heading text-xl">
                          {instruction.stepOrder}
                        </div>
                        <h2 className="font-heading text-3xl text-primary">
                          {instruction.stepTitle}
                        </h2>
                      </div>
                      {instruction.stepSummary && (
                        <p className="font-paragraph text-lg text-primary mb-4 font-semibold">
                          {instruction.stepSummary}
                        </p>
                      )}
                      {instruction.detailedInstruction && (
                        <p className="font-paragraph text-base text-primary leading-relaxed">
                          {instruction.detailedInstruction}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-paragraph text-xl text-primary">
                No hay instrucciones disponibles en este momento.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
