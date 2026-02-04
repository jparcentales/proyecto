import { useState, useEffect } from 'react';
import { BaseCrudService } from '@/integrations';
import { PreguntasInteractivas } from '@/entities';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { motion } from 'framer-motion';

type Category = 'sierra' | 'costa' | 'oriente';

interface CategoryData {
  name: string;
  displayName: string;
  questions: PreguntasInteractivas[];
  currentIndex: number;
  selectedAnswer: string | null;
  showResult: boolean;
  score: number;
}

export default function PreguntasPage() {
  const [categories, setCategories] = useState<Record<Category, CategoryData>>({
    sierra: { name: 'sierra', displayName: 'Sierra', questions: [], currentIndex: 0, selectedAnswer: null, showResult: false, score: 0 },
    costa: { name: 'costa', displayName: 'Costa', questions: [], currentIndex: 0, selectedAnswer: null, showResult: false, score: 0 },
    oriente: { name: 'oriente', displayName: 'Oriente (Amazonía)', questions: [], currentIndex: 0, selectedAnswer: null, showResult: false, score: 0 }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [completedCategories, setCompletedCategories] = useState<Set<Category>>(new Set());

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      setIsLoading(true);
      const result = await BaseCrudService.getAll<PreguntasInteractivas>('preguntasinteractivas', [], { limit: 100 });
      const allQuestions = result.items || [];

      const categorized: Record<Category, PreguntasInteractivas[]> = {
        sierra: allQuestions.filter(q => q.category?.toLowerCase() === 'sierra'),
        costa: allQuestions.filter(q => q.category?.toLowerCase() === 'costa'),
        oriente: allQuestions.filter(q => q.category?.toLowerCase() === 'oriente')
      };

      setCategories(prev => ({
        sierra: { ...prev.sierra, questions: categorized.sierra },
        costa: { ...prev.costa, questions: categorized.costa },
        oriente: { ...prev.oriente, questions: categorized.oriente }
      }));
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (!selectedCategory) return;
    setCategories(prev => ({
      ...prev,
      [selectedCategory]: {
        ...prev[selectedCategory],
        selectedAnswer: answer
      }
    }));
  };

  const handleShowResult = () => {
    if (!selectedCategory) return;
    const category = categories[selectedCategory];
    const currentQuestion = category.questions[category.currentIndex];
    const isCorrect = category.selectedAnswer === currentQuestion.correctAnswer;

    setCategories(prev => ({
      ...prev,
      [selectedCategory]: {
        ...prev[selectedCategory],
        showResult: true,
        score: isCorrect ? prev[selectedCategory].score + 1 : prev[selectedCategory].score
      }
    }));
  };

  const handleNextQuestion = () => {
    if (!selectedCategory) return;
    const category = categories[selectedCategory];
    
    if (category.currentIndex < category.questions.length - 1) {
      setCategories(prev => ({
        ...prev,
        [selectedCategory]: {
          ...prev[selectedCategory],
          currentIndex: prev[selectedCategory].currentIndex + 1,
          selectedAnswer: null,
          showResult: false
        }
      }));
    } else {
      // Category completed
      setCompletedCategories(prev => new Set([...prev, selectedCategory]));
      setSelectedCategory(null);
    }
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
  };

  const handleResetCategory = (category: Category) => {
    setCategories(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        currentIndex: 0,
        selectedAnswer: null,
        showResult: false,
        score: 0
      }
    }));
  };

  const getOptionLetter = (index: number): string => {
    return String.fromCharCode(65 + index); // A, B, C, D
  };

  const getOptionValue = (question: PreguntasInteractivas, index: number): string | undefined => {
    const options = [question.optionA, question.optionB, question.optionC, question.optionD];
    return options[index];
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="w-full">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-b from-primary to-leaf-green py-16 md:py-24">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
                Preguntas Interactivas
              </h1>
              <p className="font-paragraph text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Pon a prueba tus conocimientos sobre agricultura ecuatoriana
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            {isLoading ? (
              <div className="flex justify-center items-center min-h-[400px]">
                <LoadingSpinner />
              </div>
            ) : selectedCategory ? (
              // Single Question View
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
              >
                {/* Back Button */}
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="mb-6 px-4 py-2 text-primary font-heading font-bold hover:text-primary/70 transition-colors"
                >
                  ← Volver a Categorías
                </button>

                {/* Category Title */}
                <div className="mb-8 text-center">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
                    {categories[selectedCategory].displayName}
                  </h2>
                  <p className="font-paragraph text-foreground/70">
                    Pregunta {categories[selectedCategory].currentIndex + 1} de {categories[selectedCategory].questions.length}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8 w-full bg-primary/10 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((categories[selectedCategory].currentIndex + 1) / categories[selectedCategory].questions.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-leaf-green rounded-full"
                  />
                </div>

                {/* Question Card */}
                {categories[selectedCategory].questions.length > 0 && (
                  <motion.div
                    key={categories[selectedCategory].currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 bg-white border-2 border-primary/10 rounded-lg"
                  >
                    {/* Question */}
                    <div className="mb-8">
                      <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
                        {categories[selectedCategory].questions[categories[selectedCategory].currentIndex].questionTitle}
                      </h3>
                      {categories[selectedCategory].questions[categories[selectedCategory].currentIndex].questionDescription && (
                        <p className="font-paragraph text-lg text-foreground/70">
                          {categories[selectedCategory].questions[categories[selectedCategory].currentIndex].questionDescription}
                        </p>
                      )}
                    </div>

                    {/* Options */}
                    <div className="space-y-3 mb-8">
                      {[0, 1, 2, 3].map((optionIndex) => {
                        const question = categories[selectedCategory].questions[categories[selectedCategory].currentIndex];
                        const optionValue = getOptionValue(question, optionIndex);
                        const optionLetter = getOptionLetter(optionIndex);
                        const isSelected = categories[selectedCategory].selectedAnswer === optionLetter;
                        const isCorrect = optionLetter === question.correctAnswer;
                        const showResult = categories[selectedCategory].showResult;

                        if (!optionValue) return null;

                        return (
                          <button
                            key={optionLetter}
                            onClick={() => !showResult && handleAnswerSelect(optionLetter)}
                            disabled={showResult}
                            className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                              isSelected
                                ? showResult
                                  ? isCorrect
                                    ? 'bg-green-50 border-green-500'
                                    : 'bg-red-50 border-red-500'
                                  : 'bg-primary/10 border-primary'
                                : showResult && isCorrect
                                ? 'bg-green-50 border-green-500'
                                : 'bg-white border-primary/20 hover:border-primary/40'
                            } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center font-heading font-bold ${
                                isSelected
                                  ? showResult
                                    ? isCorrect
                                      ? 'bg-green-500 border-green-500 text-white'
                                      : 'bg-red-500 border-red-500 text-white'
                                    : 'bg-primary border-primary text-white'
                                  : showResult && isCorrect
                                  ? 'bg-green-500 border-green-500 text-white'
                                  : 'border-primary/40'
                              }`}>
                                {optionLetter}
                              </div>
                              <span className="font-paragraph text-foreground">{optionValue}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Result Section */}
                    {categories[selectedCategory].showResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-lg mb-6 ${
                          categories[selectedCategory].selectedAnswer === categories[selectedCategory].questions[categories[selectedCategory].currentIndex].correctAnswer
                            ? 'bg-green-50 border-l-4 border-green-500'
                            : 'bg-red-50 border-l-4 border-red-500'
                        }`}
                      >
                        <p className={`font-heading font-bold mb-2 ${
                          categories[selectedCategory].selectedAnswer === categories[selectedCategory].questions[categories[selectedCategory].currentIndex].correctAnswer
                            ? 'text-green-700'
                            : 'text-red-700'
                        }`}>
                          {categories[selectedCategory].selectedAnswer === categories[selectedCategory].questions[categories[selectedCategory].currentIndex].correctAnswer
                            ? '¡Correcto!'
                            : 'Incorrecto'}
                        </p>
                        <p className="font-paragraph text-foreground/80">
                          {categories[selectedCategory].questions[categories[selectedCategory].currentIndex].answerExplanation}
                        </p>
                      </motion.div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      {!categories[selectedCategory].showResult && categories[selectedCategory].selectedAnswer && (
                        <button
                          onClick={handleShowResult}
                          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-heading font-bold hover:bg-primary/90 transition-colors"
                        >
                          Ver Resultado
                        </button>
                      )}
                      {categories[selectedCategory].showResult && (
                        <button
                          onClick={handleNextQuestion}
                          className="px-6 py-3 bg-leaf-green text-primary-foreground rounded-lg font-heading font-bold hover:bg-leaf-green/90 transition-colors"
                        >
                          {categories[selectedCategory].currentIndex < categories[selectedCategory].questions.length - 1
                            ? 'Siguiente Pregunta'
                            : 'Finalizar'}
                        </button>
                      )}
                      {!categories[selectedCategory].showResult && !categories[selectedCategory].selectedAnswer && (
                        <p className="text-foreground/60 font-paragraph text-sm">
                          Selecciona una opción para continuar
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              // Category Selection View
              <div>
                <div className="text-center mb-12">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-3">
                    Selecciona una Categoría
                  </h2>
                  <p className="font-paragraph text-lg text-foreground/70">
                    Elige la región sobre la que deseas responder preguntas
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {(['sierra', 'costa', 'oriente'] as Category[]).map((category) => {
                    const isCompleted = completedCategories.has(category);
                    const categoryData = categories[category];

                    return (
                      <motion.button
                        key={category}
                        onClick={() => handleCategorySelect(category)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -5 }}
                        className={`p-8 rounded-lg border-2 transition-all text-center ${
                          isCompleted
                            ? 'bg-green-50 border-green-500'
                            : 'bg-white border-primary/20 hover:border-primary'
                        }`}
                      >
                        <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                          {categoryData.displayName}
                        </h3>
                        <p className="font-paragraph text-foreground/70 mb-4">
                          {categoryData.questions.length} preguntas
                        </p>
                        {isCompleted && (
                          <div className="text-green-600 font-heading font-bold">
                            Completado: {categoryData.score}/{categoryData.questions.length}
                          </div>
                        )}
                        {isCompleted && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleResetCategory(category);
                              setCompletedCategories(prev => {
                                const newSet = new Set(prev);
                                newSet.delete(category);
                                return newSet;
                              });
                            }}
                            className="mt-3 text-sm text-primary hover:text-primary/70 font-heading font-bold"
                          >
                            Reintentar
                          </button>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
