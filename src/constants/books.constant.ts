import type { BookDefinition } from '@/types';

export const BOOKS: readonly BookDefinition[] = [
  {
    slug: 'quantum-computing',
    title: 'Quantum Computing',
    subtitle:
      'A structured reading path from complex linear algebra and operator geometry to qubits, entanglement, and foundational quantum algorithms.',
    description:
      'Designed as a self-contained study sequence: start with the complex numbers, inner products, projections, and tensor-product linear algebra required by quantum mechanics, then step through single-qubit geometry, Dirac formalism, teleportation, phase kickback, and Bell inequalities.',
    domain: 'quantum-information',
    updatedAt: '2026-12-31',
    chapters: [
      {
        id: 'mathematical-foundations',
        index: '01',
        title: 'Mathematical Foundations',
        description:
          'Complex amplitudes, vector spaces over C, inner and outer products, projections, Hermitian and unitary operators, tensor products, and eigenvalues.',
        noteSlugs: [
          'complex-numbers-phases-and-wave-interference',
          'complex-vector-spaces-linear-independence-and-bases',
          'inner-products-norms-and-orthonormal-bases',
          'outer-products-orthogonal-projections-and-gram-schmidt',
          'linear-maps-adjoints-hermitian-and-unitary-operators',
          'tensor-products-eigenvalues-and-diagonalisation',
        ],
      },
      {
        id: 'qc-foundations',
        index: '02',
        title: 'Quantum Computing Foundations',
        description:
          'Qubit state geometry, Dirac bra-ket algebra, entanglement, no-cloning, teleportation, Deutsch–Jozsa phase kickback, and CHSH Bell nonlocality.',
        noteSlugs: [
          'qubits-bloch-sphere-and-single-qubit-gates',
          'dirac-notation-outer-products-and-unitarity',
          'tensor-products-entanglement-and-deutsch-jozsa-proof',
          'no-cloning-teleportation-and-superdense-coding',
          'phase-kickback-interference-and-deutsch-jozsa',
          'the-chsh-game-and-bell-inequalities',
        ],
      },
    ],
  },
  {
    slug: 'mathematics',
    title: 'Mathematics',
    subtitle:
      'A comprehensive mathematics track organized from algebra, geometry, calculus, and linear algebra to analysis, topology, and applied mathematics.',
    description:
      'Structured around core mathematical disciplines—moving from algebraic and geometric foundations through calculus, linear algebra, differential equations, probability, real and complex analysis, optimization, topology, numerical computing, and applied modeling.',
    domain: 'physics-mathematics',
    updatedAt: '2026-12-31',
    chapters: [
      {
        id: 'algebra',
        index: '01',
        title: 'Algebra',
        description:
          'Elementary algebra, equations and inequalities, polynomials, functions, and abstract algebraic structures.',
        noteSlugs: [],
      },
      {
        id: 'geometry',
        index: '02',
        title: 'Geometry',
        description:
          'Euclidean geometry, analytic geometry, projective geometry, differential geometry, and algebraic geometry.',
        noteSlugs: [],
      },
      {
        id: 'trigonometry',
        index: '03',
        title: 'Trigonometry',
        description:
          'Trigonometric functions, identities, trigonometric equations, and spherical trigonometry.',
        noteSlugs: [],
      },
      {
        id: 'calculus',
        index: '04',
        title: 'Calculus',
        description:
          'Limits, differential calculus, integral calculus, multivariable calculus, and vector calculus.',
        noteSlugs: [],
      },
      {
        id: 'linear-algebra',
        index: '05',
        title: 'Linear Algebra',
        description:
          'Vectors, matrices, linear transformations, complex vector spaces, inner products, projections, and eigenvalues and eigenvectors.',
        noteSlugs: [
          'complex-vector-spaces-linear-independence-and-bases',
          'inner-products-norms-and-orthonormal-bases',
          'outer-products-orthogonal-projections-and-gram-schmidt',
          'linear-maps-adjoints-hermitian-and-unitary-operators',
          'tensor-products-eigenvalues-and-diagonalisation',
        ],
      },
      {
        id: 'differential-equations',
        index: '06',
        title: 'Differential Equations',
        description:
          'Ordinary differential equations, partial differential equations, nonlinear equations, and dynamical systems.',
        noteSlugs: [],
      },
      {
        id: 'discrete-mathematics-and-combinatorics',
        index: '07',
        title: 'Discrete Mathematics & Combinatorics',
        description:
          'Combinatorics, graph theory, discrete structures, and recurrence and enumeration.',
        noteSlugs: [],
      },
      {
        id: 'number-theory',
        index: '08',
        title: 'Number Theory',
        description:
          'Elementary number theory, analytic number theory, algebraic number theory, and Diophantine mathematics.',
        noteSlugs: [],
      },
      {
        id: 'probability-and-statistics',
        index: '09',
        title: 'Probability & Statistics',
        description:
          'Probability theory, stochastic processes, mathematical statistics, statistical inference, and Bayesian statistics.',
        noteSlugs: [],
      },
      {
        id: 'mathematical-analysis',
        index: '10',
        title: 'Mathematical Analysis',
        description:
          'Real analysis, complex analysis, functional analysis, harmonic analysis, and measure theory.',
        noteSlugs: ['complex-numbers-phases-and-wave-interference'],
      },
      {
        id: 'optimization',
        index: '11',
        title: 'Optimization',
        description:
          'Linear optimization, nonlinear optimization, convex optimization, integer optimization, and optimal control.',
        noteSlugs: [],
      },
      {
        id: 'topology',
        index: '12',
        title: 'Topology',
        description:
          'Point-set topology, algebraic topology, differential topology, and geometric topology.',
        noteSlugs: [],
      },
      {
        id: 'numerical-and-computational-mathematics',
        index: '13',
        title: 'Numerical & Computational Mathematics',
        description:
          'Numerical analysis, numerical linear algebra, numerical PDEs, scientific computing, and computer algebra.',
        noteSlugs: [],
      },
      {
        id: 'applied-mathematics',
        index: '14',
        title: 'Applied Mathematics',
        description:
          'Mathematical physics, mathematical biology, mathematical finance, mathematical economics, operations research, and mathematical modeling.',
        noteSlugs: [],
      },
    ],
  },
  {
    slug: 'physics',
    title: 'Physics',
    subtitle:
      'A theoretical physics track spanning classical mechanics and relativity alongside quantum mechanics, quantum field theory, and quantum gravity.',
    description:
      'Organizes physics into classical and relativistic foundations studied in parallel with the quantum-first hierarchy—covering quantum mechanics, quantum statistical mechanics, quantum foundations, quantum field theory, and quantum gravity.',
    domain: 'physics-mathematics',
    updatedAt: '2026-12-31',
    chapters: [
      {
        id: 'classical-physics',
        index: '01',
        title: 'Classical Physics',
        description:
          'Classical mechanics (Newtonian, Lagrangian, Hamiltonian), classical electromagnetism, classical optics, continuum mechanics, thermodynamics, and statistical mechanics.',
        noteSlugs: [],
      },
      {
        id: 'relativistic-physics',
        index: '02',
        title: 'Relativistic Physics',
        description:
          'Special relativity (relativistic mechanics and electrodynamics) and general relativity (gravitation, relativistic astrophysics, and cosmology).',
        noteSlugs: [],
      },
      {
        id: 'quantum-physics',
        index: '03',
        title: 'Quantum Physics',
        description:
          'Quantum mechanics, quantum statistical mechanics, and quantum foundations—including states, operators, entanglement, teleportation, and Bell nonlocality.',
        noteSlugs: [
          'qubits-bloch-sphere-and-single-qubit-gates',
          'dirac-notation-outer-products-and-unitarity',
          'tensor-products-entanglement-and-deutsch-jozsa-proof',
          'no-cloning-teleportation-and-superdense-coding',
          'phase-kickback-interference-and-deutsch-jozsa',
          'the-chsh-game-and-bell-inequalities',
        ],
      },
      {
        id: 'quantum-field-theory',
        index: '04',
        title: 'Quantum Field Theory',
        description:
          'Quantum electrodynamics (QED), quantum chromodynamics (QCD), electroweak theory, and general quantum field theories.',
        noteSlugs: [],
      },
      {
        id: 'quantum-gravity',
        index: '05',
        title: 'Quantum Gravity',
        description: 'String theory, loop quantum gravity, holography, and quantum cosmology.',
        noteSlugs: [],
      },
    ],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    subtitle:
      'A complete theoretical framework of intelligence—from symbolic logic and probabilistic reasoning to deep learning, reinforcement learning, and embodied agents.',
    description:
      'Maps out the ten core paradigms of artificial intelligence: symbolic and probabilistic AI, machine learning, deep learning, reinforcement learning, evolutionary computation, fuzzy reasoning, foundation models, neuro-symbolic systems, and embodied agentic AI.',
    domain: 'intelligence-computation',
    updatedAt: '2026-12-31',
    chapters: [
      {
        id: 'symbolic-knowledge-based-ai',
        index: '01',
        title: 'Symbolic / Knowledge-Based AI',
        description: 'Logic, rules, knowledge representation, planning, and constraint-based AI.',
        noteSlugs: [],
      },
      {
        id: 'probabilistic-ai',
        index: '02',
        title: 'Probabilistic AI',
        description: 'Bayesian methods, graphical models, sequential models, and decision theory.',
        noteSlugs: [],
      },
      {
        id: 'machine-learning',
        index: '03',
        title: 'Machine Learning',
        description:
          'Supervised learning, unsupervised learning, semi-supervised learning, and self-supervised learning.',
        noteSlugs: [],
      },
      {
        id: 'deep-learning',
        index: '04',
        title: 'Deep Learning',
        description:
          'Feedforward networks, CNNs, RNNs, Transformers, and generative neural models.',
        noteSlugs: [],
      },
      {
        id: 'reinforcement-learning',
        index: '05',
        title: 'Reinforcement Learning',
        description: 'Value-based, policy-based, model-based, multi-agent RL, and offline RL.',
        noteSlugs: [],
      },
      {
        id: 'evolutionary-nature-inspired-ai',
        index: '06',
        title: 'Evolutionary / Nature-Inspired AI',
        description: 'Evolutionary computation, genetic algorithms, and swarm intelligence.',
        noteSlugs: [],
      },
      {
        id: 'fuzzy-approximate-reasoning',
        index: '07',
        title: 'Fuzzy / Approximate Reasoning',
        description: 'Fuzzy logic and neuro-fuzzy systems.',
        noteSlugs: [],
      },
      {
        id: 'generative-ai-foundation-models',
        index: '08',
        title: 'Generative AI / Foundation Models',
        description:
          'Generative models, foundation models, large language models (LLMs), and multimodal AI.',
        noteSlugs: [],
      },
      {
        id: 'hybrid-neuro-symbolic-ai',
        index: '09',
        title: 'Hybrid / Neuro-Symbolic AI',
        description: 'Neuro-symbolic and neuro-probabilistic architectures.',
        noteSlugs: [],
      },
      {
        id: 'embodied-agentic-ai',
        index: '10',
        title: 'Embodied / Agentic AI',
        description: 'AI agents, robotics, and embodied intelligence.',
        noteSlugs: [],
      },
    ],
  },
] as const;
