import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { ReglasdelJuego } from '@/entities';

export default function ReglasPage() {
  const [rules, setRules] = useState<ReglasdelJuego[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    loadRules();
  }, []);

  const loadRules = async () => {
    try {
      const result = await BaseCrudService.getAll<ReglasdelJuego>('reglasdeljuego');
      const sortedRules = result.items.sort((a, b) => (a.ruleNumber || 0) - (b.ruleNumber || 0));
      setRules(sortedRules);
    } catch (error) {
      console.error('Error loading rules:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ['all', ...Array.from(new Set(rules.map(rule => rule.category).filter(Boolean)))];
  const filteredRules = selectedCategory === 'all' 
    ? rules 
    : rules.filter(rule => rule.category === selectedCategory);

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
            Reglas del Juego
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-paragraph text-xl text-white/90 max-w-3xl mx-auto"
          >
            Conoce todas las reglas oficiales del Monopolio Agrícola del Ecuador para jugar correctamente.
          </motion.p>
        </div>
      </section>
      {/* Category Filter */}
      {categories.length > 1 && (
        <section className="w-full py-12 px-8 bg-background">
          <div className="max-w-[100rem] mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`font-paragraph px-6 py-3 rounded-full transition-all ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-primary hover:bg-primary/10'
                  }`}
                >
                  {category === 'all' ? 'Todas' : category}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Rules Section */}
      <section className="w-full py-20 px-8">
        <div className="max-w-[100rem] mx-auto min-h-[400px]">
          {isLoading ? null : filteredRules.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredRules.map((rule, index) => (
                <motion.div
                  key={rule._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-secondary rounded-3xl p-8 hover:shadow-lg transition-shadow"
                >
                  {/* Rule Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-heading text-xl flex-shrink-0">
                      {rule.ruleNumber}
                    </div>
                    <div className="flex-1">
                      <h2 className="font-heading text-2xl text-primary mb-2">
                        {rule.ruleTitle}
                      </h2>
                      {rule.category && (
                        <span className="inline-block bg-background text-primary rounded-full px-3 py-1 text-sm font-paragraph">
                          {rule.category}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Rule Image */}
                  {rule.ruleImage && (
                    <div className="mb-6 rounded-2xl overflow-hidden">
                      <Image
                        src={rule.ruleImage}
                        alt={rule.ruleTitle || 'Regla del juego'}
                        width={500}
                        className="w-full h-auto"
                      />
                    </div>
                  )}

                  {/* Rule Description */}
                  {rule.ruleDescription && (
                    <p className="font-paragraph text-base text-primary mb-6 leading-relaxed">Cada jugador representa a un productor agrícola ecuatoriano. Al iniciar el juego, eliges tu ficha y recibes un capital inicial del Banco Agrícola del Ecuador, destinado a invertir en tierras, cultivos y desarrollo rural. El jugador que obtenga el mejor resultado en los dados comienza, simbolizando una buena temporada agrícola.</p>
                  )}

                  {/* Example Scenario */}
                  {rule.exampleScenario && (
                    <div className="bg-background rounded-2xl p-6">
                      <h3 className="font-heading text-lg text-primary mb-3">
                        Ejemplo
                      </h3>
                      <p className="font-paragraph text-base text-primary">
                        {rule.exampleScenario}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-paragraph text-xl text-primary">
                {selectedCategory === 'all' 
                  ? 'No hay reglas disponibles en este momento.'
                  : 'No hay reglas en esta categoría.'}
              </p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
