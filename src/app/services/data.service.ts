import { Injectable } from '@angular/core';
import { Quote, Experiment, Formula, GlossaryTerm, Course } from '../models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private quotes: Quote[] = [
    { id: '1', text: 'Physics is really nothing more than a search for ultimate simplicity, but so far all we have is a kind of elegant messiness.', author: 'Jimmy Carter', category: 'Physics' },
    { id: '2', text: 'In physics, you don\'t have to go around making trouble for yourself—nature does it for you.', author: 'Frank Wilczek', category: 'Physics' },
    { id: '3', text: 'The most exciting phrase to hear in science is not "Eureka!" but "That\'s funny..."', author: 'Isaac Asimov', category: 'Science' },
    { id: '4', text: 'An expert is a person who has made all the mistakes that can be made in his field.', author: 'Niels Bohr', category: 'Learning' },
    { id: '5', text: 'The important thing is not to stop questioning. Curiosity has its own reason for existing.', author: 'Albert Einstein', category: 'Learning' },
  ];

  private experiments: Experiment[] = [
    {
      id: '1',
      title: 'Pendulum Motion',
      description: 'Understand simple harmonic motion by studying pendulum behavior',
      category: 'Mechanics',
      difficulty: 'Easy',
      materials: ['String', 'Weight', 'Timer', 'Ruler'],
      steps: [
        'Attach a weight to a string',
        'Set it swinging at small angles',
        'Measure the period for 10 oscillations',
        'Repeat with different string lengths'
      ],
      imageUrl: 'assets/pendulum.jpg'
    },
    {
      id: '2',
      title: 'Refraction of Light',
      description: 'Explore how light bends when passing through different mediums',
      category: 'Optics',
      difficulty: 'Medium',
      materials: ['Laser pointer', 'Glass block', 'Water', 'Protractor'],
      steps: [
        'Shine laser at different angles into water',
        'Measure angles of incidence and refraction',
        'Calculate refractive index',
        'Verify Snell\'s Law'
      ]
    },
    {
      id: '3',
      title: 'Electromagnetic Induction',
      description: 'Discover how moving magnets create electric currents',
      category: 'Electricity & Magnetism',
      difficulty: 'Hard',
      materials: ['Magnet', 'Copper coil', 'Multimeter', 'Wires'],
      steps: [
        'Setup coil and meter',
        'Move magnet through coil',
        'Record voltage changes',
        'Analyze induction patterns'
      ]
    }
  ];

  private formulas: Formula[] = [
    {
      id: '1',
      name: 'Newton\'s Second Law',
      formula: 'F = ma',
      description: 'Force equals mass times acceleration',
      category: 'Mechanics',
      variables: [
        { name: 'F', unit: 'Newton (N)' },
        { name: 'm', unit: 'kilogram (kg)' },
        { name: 'a', unit: 'm/s²' }
      ],
      examples: ['A 2 kg ball accelerated at 5 m/s² experiences 10 N of force']
    },
    {
      id: '2',
      name: 'Kinetic Energy',
      formula: 'KE = ½mv²',
      description: 'Energy of motion',
      category: 'Energy',
      variables: [
        { name: 'KE', unit: 'Joule (J)' },
        { name: 'm', unit: 'kilogram (kg)' },
        { name: 'v', unit: 'm/s' }
      ]
    },
    {
      id: '3',
      name: 'Ohm\'s Law',
      formula: 'V = IR',
      description: 'Voltage equals current times resistance',
      category: 'Electricity',
      variables: [
        { name: 'V', unit: 'Volt (V)' },
        { name: 'I', unit: 'Ampere (A)' },
        { name: 'R', unit: 'Ohm (Ω)' }
      ]
    },
    {
      id: '4',
      name: 'Gravitational Force',
      formula: 'F = G(m₁m₂)/r²',
      description: 'Force between two masses due to gravity',
      category: 'Gravity',
      variables: [
        { name: 'F', unit: 'Newton (N)' },
        { name: 'G', unit: '6.674 × 10⁻¹¹ N⋅m²/kg²' },
        { name: 'm₁, m₂', unit: 'kilogram (kg)' },
        { name: 'r', unit: 'meter (m)' }
      ]
    }
  ];

  private glossaryTerms: GlossaryTerm[] = [
    {
      id: '1',
      term: 'Acceleration',
      definition: 'The rate of change of velocity with respect to time. It tells us how quickly something is speeding up, slowing down, or changing direction.',
      category: 'Mechanics',
      relatedTerms: ['Velocity', 'Force']
    },
    {
      id: '2',
      term: 'Force',
      definition: 'A push or pull on an object that can cause it to accelerate or change its state of motion. Measured in Newtons (N).',
      category: 'Mechanics',
      relatedTerms: ['Mass', 'Acceleration']
    },
    {
      id: '3',
      term: 'Velocity',
      definition: 'The rate at which an object changes its position. It includes both speed and direction of motion.',
      category: 'Mechanics',
      relatedTerms: ['Speed', 'Acceleration']
    },
    {
      id: '4',
      term: 'Energy',
      definition: 'The capacity to do work or cause change. It exists in many forms such as kinetic, potential, thermal, and others.',
      category: 'Energy',
      relatedTerms: ['Work', 'Power']
    },
    {
      id: '5',
      term: 'Wavelength',
      definition: 'The distance between consecutive crests or troughs in a wave. Represented by the Greek letter lambda (λ).',
      category: 'Waves',
      relatedTerms: ['Frequency', 'Wave']
    },
    {
      id: '6',
      term: 'Frequency',
      definition: 'The number of complete waves that pass a point in one second. Measured in Hertz (Hz).',
      category: 'Waves',
      relatedTerms: ['Wavelength', 'Period']
    },
    {
      id: '7',
      term: 'Gravity',
      definition: 'A fundamental force of nature that attracts objects with mass toward each other. Responsible for keeping us on Earth.',
      category: 'Forces',
      relatedTerms: ['Weight', 'Mass']
    },
    {
      id: '8',
      term: 'Momentum',
      definition: 'The quantity of motion an object has, calculated as the product of its mass and velocity (p = mv).',
      category: 'Mechanics',
      relatedTerms: ['Mass', 'Velocity']
    },
    {
      id: '9',
      term: 'Density',
      definition: 'The measure of mass per unit volume. Objects with higher density are heavier for their size.',
      category: 'Properties',
      relatedTerms: ['Mass', 'Volume']
    },
    {
      id: '10',
      term: 'Refraction',
      definition: 'The bending of light (or any wave) when it passes from one medium to another where it travels at different speeds.',
      category: 'Optics',
      relatedTerms: ['Reflection', 'Light']
    }
  ];

  private courses: Course[] = [
    {
      id: '1',
      title: 'Mechanics Basics',
      description: 'Learn the fundamentals of motion and forces',
      difficulty: 'Beginner',
      duration: '4 weeks',
      lessons: ['Introduction to Motion', 'Forces and Newton\'s Laws', 'Work and Energy', 'Simple Machines']
    },
    {
      id: '2',
      title: 'Waves and Sound',
      description: 'Understanding wave behavior and acoustic phenomena',
      difficulty: 'Intermediate',
      duration: '6 weeks',
      lessons: ['Wave Properties', 'Sound Waves', 'Light and Optics', 'Interference and Diffraction']
    },
    {
      id: '3',
      title: 'Modern Physics',
      description: 'Explore quantum mechanics and relativity',
      difficulty: 'Advanced',
      duration: '8 weeks',
      lessons: ['Special Relativity', 'Quantum Mechanics', 'Atomic Structure', 'Nuclear Physics']
    }
  ];

  constructor() {}

  getRandomQuote(): Quote {
    return this.quotes[Math.floor(Math.random() * this.quotes.length)];
  }

  getRandomExperiment(): Experiment {
    return this.experiments[Math.floor(Math.random() * this.experiments.length)];
  }

  getAllExperiments(): Experiment[] {
    return this.experiments;
  }

  getAllFormulas(): Formula[] {
    return this.formulas;
  }

  getAllGlossaryTerms(): GlossaryTerm[] {
    return this.glossaryTerms;
  }

  getAllCourses(): Course[] {
    return this.courses;
  }

  getAllQuotes(): Quote[] {
    return this.quotes;
  }

  getGlossaryTermByName(term: string): GlossaryTerm | undefined {
    return this.glossaryTerms.find(t => t.term.toLowerCase() === term.toLowerCase());
  }

  getExperimentById(id: string): Experiment | undefined {
    return this.experiments.find(e => e.id === id);
  }

  getFormulaById(id: string): Formula | undefined {
    return this.formulas.find(f => f.id === id);
  }

  getCourseById(id: string): Course | undefined {
    return this.courses.find(c => c.id === id);
  }

  getQuoteById(id: string): Quote | undefined {
    return this.quotes.find(q => q.id === id);
  }

  getStats() {
    return {
      formulas: this.formulas.length,
      experiments: this.experiments.length,
      glossaryTerms: this.glossaryTerms.length,
      courses: this.courses.length
    };
  }
}
