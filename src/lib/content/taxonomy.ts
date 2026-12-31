import type {
  CategoryDefinition,
  DomainDefinition,
  DomainId,
  ProjectCategory,
} from '@/types/content';

export const DOMAINS: DomainDefinition[] = [
  {
    id: 'intelligence-computation',
    index: '01',
    title: 'Intelligence & Computation',
    shortTitle: 'Intelligence',
    summary:
      'Exploring how learning and reasoning work—from biological brains to neural networks and small tool-using agents.',
    schematicType: 'neural',
    plateCode: 'Cognitive & neural topology',
    subfields: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Large Language Models',
      'AI Agents',
      'Cognitive Neuroscience',
      'Computational Neuroscience',
    ],
    categories: [
      'Artificial Intelligence',
      'Machine Learning & Deep Learning',
      'Cognitive & Computational Neuroscience',
      'Computer Vision',
      'LLMs & AI Agents',
    ],
  },
  {
    id: 'quantum-information',
    index: '02',
    title: 'Quantum & Information',
    shortTitle: 'Quantum',
    summary:
      'Learning the math behind qubits, interference, entanglement, and how quantum circuits actually behave.',
    schematicType: 'quantum',
    plateCode: 'Hilbert & Bloch projection',
    subfields: [
      'Quantum Computing',
      'Quantum Algorithms',
      'Quantum Machine Learning',
      'Quantum Cryptography',
      'Quantum Information Theory',
      'Quantum Mechanics',
      'Quantum Hardware',
    ],
    categories: [
      'Quantum Computing',
      'Quantum Algorithms',
      'Quantum Cryptography',
      'Quantum Mechanics',
    ],
  },
  {
    id: 'physics-mathematics',
    index: '03',
    title: 'Physics & Mathematics',
    shortTitle: 'Physics & Math',
    summary:
      'Building intuition for calculus, linear algebra, classical mechanics, and the mathematical tools behind simulations.',
    schematicType: 'physics',
    plateCode: 'Operator & field geometry',
    subfields: [
      'Classical Mechanics',
      'Electromagnetism',
      'Quantum Mechanics',
      'Linear Algebra',
      'Calculus',
      'Probability & Statistics',
      'Information Theory',
      'Mathematical Physics',
    ],
    categories: ['Physics', 'Mathematics', 'Quantum Mechanics'],
  },
  {
    id: 'robotics-autonomous',
    index: '04',
    title: 'Robotics & Autonomous Systems',
    shortTitle: 'Robotics',
    summary:
      'Trying to connect perception, state estimation, and control so software can interact with the physical world.',
    schematicType: 'robotics',
    plateCode: 'Kinematic & control loop',
    subfields: [
      'Robotics',
      'Computer Vision for Robotics',
      'Robot Perception',
      'Motion Planning',
      'Control Systems',
      'Vision-Language-Action Models',
      'Physics-Based AI',
      'Embodied Intelligence',
    ],
    categories: ['Robotics & Embodied AI', 'Vision-Language-Action Models', 'Computer Vision'],
  },
  {
    id: 'astronomy-space',
    index: '05',
    title: 'Astronomy & Space Engineering',
    shortTitle: 'Space & Cosmos',
    summary:
      'Studying orbital mechanics, astrophysics, and the engineering behind spacecraft trajectories and propulsion.',
    schematicType: 'orbital',
    plateCode: 'Keplerian & propulsion conic',
    subfields: [
      'Astronomy',
      'Astrophysics',
      'Computational Astrophysics',
      'Cosmology',
      'Orbital Mechanics',
      'Rocket Propulsion',
      'Space Technology',
    ],
    categories: [
      'Astronomy & Astrophysics',
      'Computational Astrophysics',
      'Space Technology & Rocketry',
    ],
  },
];

export const JOURNAL_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    domainId: 'intelligence-computation',
    description: 'Search, reasoning, planning, and general foundations of intelligent computation.',
  },
  {
    id: 'machine-learning-deep-learning',
    name: 'Machine Learning & Deep Learning',
    domainId: 'intelligence-computation',
    description:
      'Optimization, generalization theory, neural architectures, and gradient dynamics.',
  },
  {
    id: 'cognitive-computational-neuroscience',
    name: 'Cognitive & Computational Neuroscience',
    domainId: 'intelligence-computation',
    description:
      'Biophysical neuron models, synaptic plasticity, predictive coding, and cortical circuits.',
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision',
    domainId: 'intelligence-computation',
    description:
      'Spatial representation, 3D reconstruction, visual transformers, and scene geometry.',
  },
  {
    id: 'llms-ai-agents',
    name: 'LLMs & AI Agents',
    domainId: 'intelligence-computation',
    description:
      'Autoregressive reasoning, tool synthesis, memory architectures, and verifiable agents.',
  },
  {
    id: 'quantum-computing',
    name: 'Quantum Computing',
    domainId: 'quantum-information',
    description:
      'Qubits, gates, entanglement, density operators, and fault-tolerant architectures.',
  },
  {
    id: 'quantum-algorithms',
    name: 'Quantum Algorithms',
    domainId: 'quantum-information',
    description:
      'Oracle separation, phase estimation, amplitude amplification, and variational circuits.',
  },
  {
    id: 'quantum-cryptography',
    name: 'Quantum Cryptography',
    domainId: 'quantum-information',
    description: 'BB84, entanglement-based key distribution, and post-quantum security models.',
  },
  {
    id: 'quantum-mechanics',
    name: 'Quantum Mechanics',
    domainId: 'quantum-information',
    description: 'Hilbert spaces, Hamiltonian evolution, measurement postulates, and decoherence.',
  },
  {
    id: 'physics',
    name: 'Physics',
    domainId: 'physics-mathematics',
    description:
      'Lagrangian mechanics, electrodynamics, statistical physics, and conservation symmetries.',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    domainId: 'physics-mathematics',
    description:
      'Linear operators, manifolds, information theory, probability, and differential equations.',
  },
  {
    id: 'robotics-embodied-ai',
    name: 'Robotics & Embodied AI',
    domainId: 'robotics-autonomous',
    description:
      'State estimation, trajectory optimization, kinematics, and closed-loop physical control.',
  },
  {
    id: 'vision-language-action-models',
    name: 'Vision-Language-Action Models',
    domainId: 'robotics-autonomous',
    description:
      'Multimodal foundation policies mapping visual perception and language into continuous control.',
  },
  {
    id: 'astronomy-astrophysics',
    name: 'Astronomy & Astrophysics',
    domainId: 'astronomy-space',
    description:
      'Celestial mechanics, stellar structure, radiative transfer, and orbital dynamics.',
  },
  {
    id: 'computational-astrophysics',
    name: 'Computational Astrophysics',
    domainId: 'astronomy-space',
    description: 'N-body integrators, symplectic solvers, and numerical hydrodynamics.',
  },
  {
    id: 'space-technology-rocketry',
    name: 'Space Technology & Rocketry',
    domainId: 'astronomy-space',
    description:
      'Propulsion cycles, delta-v budgeting, guidance navigation, and mission architecture.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'AI & Machine Learning',
  'AI Agents & LLMs',
  'Robotics & Computer Vision',
  'Quantum Computing',
  'Quantum Hardware',
  'Scientific Computing',
  'Physics Simulations',
  'Astronomy & Space Technology',
  'Full-Stack Engineering',
  'Infrastructure & Systems',
];

export function getDomainById(id: DomainId): DomainDefinition {
  return DOMAINS.find(d => d.id === id) ?? DOMAINS[0]!;
}

export function getCategoryByName(name: string): CategoryDefinition | undefined {
  return JOURNAL_CATEGORIES.find(c => c.name.toLowerCase() === name.toLowerCase());
}
