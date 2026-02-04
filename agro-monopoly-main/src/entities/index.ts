/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: instruccionesdejuego
 * Interface for InstruccionesdeJuego
 */
export interface InstruccionesdeJuego {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  stepTitle?: string;
  /** @wixFieldType text */
  detailedInstruction?: string;
  /** @wixFieldType number */
  stepOrder?: number;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  stepImage?: string;
  /** @wixFieldType text */
  stepSummary?: string;
}


/**
 * Collection ID: preguntasinteractivas
 * Interface for PreguntasInteractivas
 */
export interface PreguntasInteractivas {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  questionTitle?: string;
  /** @wixFieldType text */
  questionDescription?: string;
  /** @wixFieldType text */
  optionA?: string;
  /** @wixFieldType text */
  optionB?: string;
  /** @wixFieldType text */
  optionC?: string;
  /** @wixFieldType text */
  optionD?: string;
  /** @wixFieldType text */
  correctAnswer?: string;
  /** @wixFieldType text */
  answerExplanation?: string;
  /** @wixFieldType text */
  category?: string;
}


/**
 * Collection ID: procesodecreacion
 * Interface for ProcesodeCreacin
 */
export interface ProcesodeCreacin {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  phaseTitle?: string;
  /** @wixFieldType text */
  phaseDescription?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  processImage?: string;
  /** @wixFieldType date */
  phaseDate?: Date | string;
  /** @wixFieldType text */
  keyLearnings?: string;
}


/**
 * Collection ID: reglasdeljuego
 * Interface for ReglasdelJuego
 */
export interface ReglasdelJuego {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  ruleTitle?: string;
  /** @wixFieldType text */
  ruleDescription?: string;
  /** @wixFieldType text */
  category?: string;
  /** @wixFieldType number */
  ruleNumber?: number;
  /** @wixFieldType text */
  exampleScenario?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  ruleImage?: string;
}
