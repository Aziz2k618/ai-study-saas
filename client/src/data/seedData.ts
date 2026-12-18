import type {
  ConversationThread,
  Course,
  CourseMaterial,
  NotificationItem,
  NotificationSettings,
  Quiz,
  StudyPreferences,
  UserProfile,
} from '../types/study';

export const INITIAL_USER: UserProfile = {
  fullName: 'Maya Chen',
  initials: 'MC',
  email: 'maya.chen@university.edu',
  major: 'Computer Science',
  yearLabel: 'Junior',
  term: 'Fall 2026',
  avatarColor: '#BEF264',
};

export const INITIAL_PREFERENCES: StudyPreferences = {
  weeklyGoalHours: 20,
  defaultQuizLength: 15,
  strictCitationMode: true,
};

export const INITIAL_NOTIF_SETTINGS: NotificationSettings = {
  quizDueReminders: true,
  pdfProcessingAlerts: true,
  weeklyMasteryDigest: false,
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'cs301',
    code: 'CS 301',
    title: 'Algorithms & Data Structures',
    subject: 'Computer Science',
    description:
      'Dynamic programming, greedy algorithms, graph traversal, and amortized analysis grounded in your uploaded lecture PDFs.',
    accent: 'cobalt',
    mastery: 78,
    hoursStudied: 14.5,
    completedModules: 3,
    totalModules: 4,
    nextMilestone: 'Dynamic Programming Practice due tomorrow',
  },
  {
    id: 'neur204',
    code: 'NEUR 204',
    title: 'Cognitive Neuroscience',
    subject: 'Neuroscience',
    description:
      'Synaptic plasticity, long-term potentiation, sensory pathways, and neural memory consolidation.',
    accent: 'teal',
    mastery: 64,
    hoursStudied: 11.2,
    completedModules: 2,
    totalModules: 4,
    nextMilestone: 'Synaptic Plasticity & LTP Mechanisms quiz due in 3 days',
  },
  {
    id: 'stat310',
    code: 'STAT 310',
    title: 'Probability & Inference',
    subject: 'Mathematics',
    description:
      'Bayesian posterior estimation, conjugate priors, conditional distributions, and maximum likelihood estimation.',
    accent: 'navy',
    mastery: 91,
    hoursStudied: 16.0,
    completedModules: 4,
    totalModules: 4,
    nextMilestone: 'Final exam review packet ready',
  },
  {
    id: 'cs342',
    code: 'CS 342',
    title: 'Machine Learning Systems',
    subject: 'Computer Science',
    description:
      'Gradient descent optimization, L1/L2 regularization, backpropagation, and distributed training architectures.',
    accent: 'violet',
    mastery: 72,
    hoursStudied: 9.8,
    completedModules: 3,
    totalModules: 5,
    nextMilestone: 'Review Regularization slides before Friday lab',
  },
  {
    id: 'econ215',
    code: 'ECON 215',
    title: 'Macroeconomic Policy & Data',
    subject: 'Economics',
    description:
      'Monetary transmission, Taylor rules, Phillips curve dynamics, and fiscal multiplier estimation.',
    accent: 'light',
    mastery: 54,
    hoursStudied: 5.4,
    completedModules: 1,
    totalModules: 4,
    nextMilestone: 'Upload Week 6 Monetary Policy slides',
  },
];

export const INITIAL_MATERIALS: CourseMaterial[] = [
  {
    id: 'mat-cs301-lec08',
    courseId: 'cs301',
    fileName: 'Lecture 08: Shortest Paths & Dijkstra.pdf',
    shortLabel: 'Lecture 08',
    sizeLabel: '4.8 MB',
    sizeMb: 4.8,
    uploadedAt: 'Dec 17, 2026',
    totalPages: 36,
    currentPage: 12,
    lastStudiedLabel: 'Just now',
    status: 'indexing',
    indexProgress: 68,
    ringColor: 'cobalt',
    excerpts: [
      {
        page: 6,
        heading: 'Relaxation & Shortest Path Invariants',
        keywords: ['dijkstra', 'shortest path', 'relaxation', 'priority queue', 'graph'],
        text: "Dijkstra's algorithm maintains a priority queue of vertices keyed by tentative distance d[v]. Whenever vertex u is extracted, every outgoing edge (u, v) is relaxed: if d[u] + w(u, v) < d[v], update d[v].",
      },
      {
        page: 14,
        heading: 'Why Non-Negative Weights Matter',
        keywords: ['negative weights', 'bellman-ford', 'dijkstra', 'greedy'],
        text: 'Non-negative edge weights guarantee that once a vertex is popped from the min-heap, its shortest path estimate is final. Graphs with negative weights require Bellman-Ford.',
      },
    ],
  },
  {
    id: 'mat-cs301-lec07',
    courseId: 'cs301',
    fileName: 'Lecture 07: Dynamic Programming & Memoization.pdf',
    shortLabel: 'Lecture 07',
    sizeLabel: '6.2 MB',
    sizeMb: 6.2,
    uploadedAt: 'Dec 15, 2026',
    totalPages: 32,
    currentPage: 14,
    lastStudiedLabel: '2h ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'cobalt',
    excerpts: [
      {
        page: 4,
        heading: '0/1 Knapsack Recurrence & Complexity',
        keywords: ['knapsack', '0/1', 'recurrence', 'complexity', 'capacity', 'dp'],
        text: 'For 0/1 Knapsack with n items and capacity W, the state dp[i][w] stores the maximum value using the first i items within weight w: dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]). Time complexity is O(n · W).',
      },
      {
        page: 11,
        heading: 'Longest Common Subsequence (LCS)',
        keywords: ['lcs', 'subsequence', 'recurrence', 'dp', 'table'],
        text: 'When X[i] == Y[j], both characters extend the prefix LCS so dp[i][j] = 1 + dp[i-1][j-1]. Otherwise dp[i][j] = max(dp[i-1][j], dp[i][j-1]).',
      },
      {
        page: 14,
        heading: 'Top-Down Memoization vs. Bottom-Up Tabulation',
        keywords: [
          'memoization',
          'tabulation',
          'top-down',
          'bottom-up',
          'subproblems',
          'optimal',
          'recursion',
        ],
        text: 'Memoization caches overlapping subproblems top-down via recursion, evaluating only reachable states. Tabulation fills the DP table iteratively from base cases upward, avoiding call-stack overhead.',
      },
      {
        page: 16,
        heading: 'When to Prefer Tabulation vs. Memoization',
        keywords: ['memoization', 'tabulation', 'prefer', 'space', 'stack'],
        text: 'Prefer memoization when the reachable state space is sparse; prefer tabulation when all subproblems are needed or when compressing space to a 1D rolling array.',
      },
      {
        page: 18,
        heading: 'Rolling Array Space Optimization',
        keywords: ['space', '1d', 'compression', 'fibonacci', 'knapsack'],
        text: 'Because transitions in Fibonacci and 0/1 Knapsack only depend on the immediately preceding row dp[i-1], memory can be compressed from O(n · W) to O(W).',
      },
    ],
  },
  {
    id: 'mat-cs301-lec06',
    courseId: 'cs301',
    fileName: 'Lecture 06: Greedy Algorithms & Matroids.pdf',
    shortLabel: 'Lecture 06',
    sizeLabel: '5.1 MB',
    sizeMb: 5.1,
    uploadedAt: 'Dec 12, 2026',
    totalPages: 28,
    currentPage: 22,
    lastStudiedLabel: '3d ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'cobalt',
    excerpts: [
      {
        page: 7,
        heading: 'Greedy Choice Property & Exchange Argument',
        keywords: [
          'greedy',
          'choice',
          'exchange',
          'matroid',
          'activity selection',
          'fail',
        ],
        text: 'A greedy algorithm succeeds when a problem exhibits both the greedy-choice property (a locally optimal choice can be extended to a global optimum via an exchange argument) and optimal substructure. Greedy fails when local choices foreclose better combinations, as in 0/1 Knapsack.',
      },
      {
        page: 14,
        heading: 'Optimal Substructure in DP vs. Greedy',
        keywords: ['optimal substructure', 'overlapping subproblems', 'dp', 'greedy'],
        text: 'Dynamic Programming requires optimal substructure AND overlapping subproblems, whereas Greedy commits irrevocably to a single subproblem without revisiting alternatives.',
      },
    ],
  },
  {
    id: 'mat-cs301-guide',
    courseId: 'cs301',
    fileName: 'Midterm_Study_Guide_2026.pdf',
    shortLabel: 'Study Guide',
    sizeLabel: '2.4 MB',
    sizeMb: 2.4,
    uploadedAt: 'Dec 10, 2026',
    totalPages: 14,
    currentPage: 10,
    lastStudiedLabel: '4d ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'teal',
    excerpts: [
      {
        page: 5,
        heading: 'Algorithm Selection Checklist',
        keywords: [
          'memoization',
          'tabulation',
          'dp',
          'greedy',
          'checklist',
          'substructure',
        ],
        text: 'Summary: Use Greedy if an exchange argument proves safe local commitment; use DP (memoization or tabulation) when subproblems overlap and optimal choices depend on subproblem outcomes.',
      },
    ],
  },
  {
    id: 'mat-neur204-ch5',
    courseId: 'neur204',
    fileName: 'Chapter 5: Synaptic Plasticity & Long-Term Potentiation.pdf',
    shortLabel: 'Chapter 5',
    sizeLabel: '7.4 MB',
    sizeMb: 7.4,
    uploadedAt: 'Dec 14, 2026',
    totalPages: 28,
    currentPage: 21,
    lastStudiedLabel: 'Yesterday',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'teal',
    excerpts: [
      {
        page: 9,
        heading: 'NMDA Coincidence Detection & LTP',
        keywords: [
          'ltp',
          'nmda',
          'ampa',
          'calcium',
          'potentiation',
          'synaptic',
          'plasticity',
        ],
        text: 'Long-Term Potentiation (LTP) in hippocampal CA1 requires simultaneous presynaptic glutamate release and postsynaptic depolarization to expel the Mg2+ block from NMDA receptors, allowing Ca2+ influx and AMPA receptor insertion.',
      },
      {
        page: 17,
        heading: 'Comparing LTP and LTD Mechanisms',
        keywords: ['ltp', 'ltd', 'compare', 'depression', 'calcineurin', 'camkii'],
        text: 'High-frequency stimulation produces large Ca2+ transients that activate CaMKII and drive LTP (synapse strengthening). Low-frequency stimulation causes modest Ca2+ elevation, activating protein phosphatases (calcineurin/PP1) to internalize AMPA receptors in LTD.',
      },
    ],
  },
  {
    id: 'mat-neur204-ch4',
    courseId: 'neur204',
    fileName: 'Chapter 4: Hippocampal Memory Consolidation.pdf',
    shortLabel: 'Chapter 4',
    sizeLabel: '4.9 MB',
    sizeMb: 4.9,
    uploadedAt: 'Dec 11, 2026',
    totalPages: 24,
    currentPage: 24,
    lastStudiedLabel: '5d ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'teal',
    excerpts: [
      {
        page: 12,
        heading: 'Systems Consolidation & Neocortical Transfer',
        keywords: ['hippocampus', 'consolidation', 'memory', 'neocortex', 'sleep'],
        text: 'During slow-wave sleep, hippocampal sharp-wave ripples replay recent episodic traces to gradually reorganize and strengthen neocortical connections.',
      },
    ],
  },
  {
    id: 'mat-stat310-w9',
    courseId: 'stat310',
    fileName: 'Week 09: Bayesian Posterior Estimation.pdf',
    shortLabel: 'Week 09',
    sizeLabel: '3.9 MB',
    sizeMb: 3.9,
    uploadedAt: 'Dec 13, 2026',
    totalPages: 19,
    currentPage: 8,
    lastStudiedLabel: '2d ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'violet',
    excerpts: [
      {
        page: 5,
        heading: 'Conjugate Priors: Beta-Binomial Derivation',
        keywords: ['bayes', 'conjugate', 'prior', 'posterior', 'beta', 'binomial'],
        text: 'With a Beta(alpha, beta) prior and Binomial(n, theta) likelihood of k successes, the posterior is Beta(alpha + k, beta + n - k) — remaining in the same Beta family.',
      },
      {
        page: 12,
        heading: 'MAP vs. Posterior Mean Estimation',
        keywords: ['map', 'posterior', 'mean', 'estimation', 'bayesian'],
        text: 'The posterior mean minimizes squared-error Bayes risk, while the Maximum A Posteriori (MAP) estimate corresponds to the mode of the posterior distribution.',
      },
    ],
  },
  {
    id: 'mat-cs342-lec05',
    courseId: 'cs342',
    fileName: 'Lecture 05: Optimization & Regularization.pdf',
    shortLabel: 'Lecture 05',
    sizeLabel: '5.5 MB',
    sizeMb: 5.5,
    uploadedAt: 'Dec 8, 2026',
    totalPages: 30,
    currentPage: 26,
    lastStudiedLabel: '4d ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'violet',
    excerpts: [
      {
        page: 8,
        heading: 'SGD with Momentum & Adam',
        keywords: ['gradient descent', 'sgd', 'momentum', 'adam', 'learning rate'],
        text: 'Adam combines exponentially decaying moving averages of first moments (momentum) and second moments (adaptive per-parameter scaling) for faster convergence on ill-conditioned loss surfaces.',
      },
      {
        page: 19,
        heading: 'L1 vs. L2 Regularization Geometry',
        keywords: ['regularization', 'l1', 'l2', 'lasso', 'ridge', 'sparsity'],
        text: 'L1 regularization imposes a diamond constraint region that encourages sparse weights, whereas L2 weight decay shrinks large weights proportionally along circular contours.',
      },
    ],
  },
  {
    id: 'mat-econ215-w4',
    courseId: 'econ215',
    fileName: 'Week 04: Monetary Policy & Taylor Rules.pdf',
    shortLabel: 'Week 04',
    sizeLabel: '3.1 MB',
    sizeMb: 3.1,
    uploadedAt: 'Dec 7, 2026',
    totalPages: 22,
    currentPage: 11,
    lastStudiedLabel: '6d ago',
    status: 'indexed',
    indexProgress: 100,
    ringColor: 'cobalt',
    excerpts: [
      {
        page: 10,
        heading: 'Taylor Principle & Inflation Stabilization',
        keywords: ['taylor rule', 'inflation', 'monetary', 'interest rate', 'output gap'],
        text: 'The Taylor Principle states that nominal policy rates must rise more than one-for-one with inflation shocks (coefficient > 1) so real interest rates increase to cool aggregate demand.',
      },
    ],
  },
];

export const INITIAL_CONVERSATIONS: ConversationThread[] = [
  {
    id: 'conv-cs301-dp',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseColor: 'primary',
    title: 'Memoization vs. tabulation',
    dateLabel: 'Today',
    materialFilter: 'all',
    messages: [
      {
        id: 'm1',
        role: 'user',
        text: 'How does memoization differ from tabulation in Lecture 07, and when should I prefer one over the other?',
        timestamp: '10:14 AM',
      },
      {
        id: 'm2',
        role: 'assistant',
        title: 'Top-Down Memoization vs. Bottom-Up Tabulation',
        text: 'Both approaches solve problems with overlapping subproblems and optimal substructure in polynomial time, but they traverse the dependency graph in opposite directions:',
        bullets: [
          {
            label: 'Memoization (Top-Down)',
            detail:
              'Starts from the original problem and recurses, caching results on demand. Prefer it when many subproblems in the state space are never reached.',
          },
          {
            label: 'Tabulation (Bottom-Up)',
            detail:
              'Fills an iterative table from base cases upward. Prefer it when all subproblems are needed or when you want to avoid recursion stack overhead.',
          },
        ],
        citations: [
          {
            materialId: 'mat-cs301-lec07',
            label: 'Lecture 07 · p. 14',
            page: 14,
            color: 'cobalt',
            excerpt:
              'Memoization caches overlapping subproblems top-down via recursion, evaluating only reachable states. Tabulation fills the DP table iteratively from base cases upward.',
          },
          {
            materialId: 'mat-cs301-lec07',
            label: 'Lecture 07 · p. 16',
            page: 16,
            color: 'cobalt',
            excerpt:
              'Prefer memoization when the reachable state space is sparse; prefer tabulation when all subproblems are needed or when compressing space to a 1D rolling array.',
          },
          {
            materialId: 'mat-cs301-guide',
            label: 'Study Guide · p. 5',
            page: 5,
            color: 'teal',
            excerpt:
              'Summary: Use DP (memoization or tabulation) when subproblems overlap and optimal choices depend on subproblem outcomes.',
          },
        ],
        timestamp: '10:14 AM',
      },
      {
        id: 'm3',
        role: 'user',
        text: 'Does Lecture 07 cover quantum annealing for NP-hard problems?',
        timestamp: '10:16 AM',
      },
      {
        id: 'm4',
        role: 'assistant',
        unsupported: true,
        checkedSummary: 'CS 301 · 3 PDFs checked',
        text: 'Your uploaded CS 301 materials (Lectures 06–07 and Midterm_Study_Guide_2026.pdf) do not contain information about quantum annealing. Lecture 07 covers classical dynamic programming, memoization, and tabulation. Upload a relevant PDF in My Courses if you want grounded answers on this topic.',
        timestamp: '10:16 AM',
      },
    ],
  },
  {
    id: 'conv-neur204-ltp',
    courseId: 'neur204',
    courseCode: 'NEUR 204',
    courseColor: 'teal',
    title: 'LTP vs. LTD synaptic mechanisms',
    dateLabel: 'Yesterday',
    materialFilter: 'all',
    messages: [
      {
        id: 'm-neur-1',
        role: 'user',
        text: 'Compare LTP and LTD in Chapter 5.',
        timestamp: 'Yesterday',
      },
      {
        id: 'm-neur-2',
        role: 'assistant',
        title: 'Long-Term Potentiation (LTP) vs. Long-Term Depression (LTD)',
        text: 'Both forms of synaptic plasticity depend on postsynaptic calcium signaling through NMDA receptors, but differ in stimulation frequency and downstream enzymes:',
        bullets: [
          {
            label: 'LTP (Strengthening)',
            detail:
              'Triggered by high-frequency stimulation producing large Ca2+ influx, activating CaMKII and driving AMPA receptor insertion into the postsynaptic membrane.',
          },
          {
            label: 'LTD (Weakening)',
            detail:
              'Triggered by sustained low-frequency stimulation producing modest Ca2+ elevation, activating calcineurin/PP1 phosphatases and internalizing AMPA receptors.',
          },
        ],
        citations: [
          {
            materialId: 'mat-neur204-ch5',
            label: 'Chapter 5 · p. 9',
            page: 9,
            color: 'teal',
            excerpt:
              'Long-Term Potentiation (LTP) in hippocampal CA1 requires simultaneous presynaptic glutamate release and postsynaptic depolarization to expel the Mg2+ block from NMDA receptors.',
          },
          {
            materialId: 'mat-neur204-ch5',
            label: 'Chapter 5 · p. 17',
            page: 17,
            color: 'teal',
            excerpt:
              'High-frequency stimulation activates CaMKII and drives LTP. Low-frequency stimulation activates protein phosphatases (calcineurin/PP1) to internalize AMPA receptors in LTD.',
          },
        ],
        timestamp: 'Yesterday',
      },
    ],
  },
  {
    id: 'conv-stat310-bayes',
    courseId: 'stat310',
    courseCode: 'STAT 310',
    courseColor: 'violet',
    title: 'Bayes conjugate prior derivations',
    dateLabel: 'Dec 14',
    materialFilter: 'all',
    messages: [
      {
        id: 'm-stat-1',
        role: 'user',
        text: 'Walk through the Beta-Binomial conjugate prior derivation from Week 09.',
        timestamp: 'Dec 14',
      },
      {
        id: 'm-stat-2',
        role: 'assistant',
        title: 'Beta-Binomial Conjugate Posterior Update',
        text: 'When the prior and likelihood share a conjugate algebraic form, the posterior remains in the same distribution family without numerical integration:',
        bullets: [
          {
            label: 'Prior & Likelihood',
            detail:
              'Start with theta ~ Beta(alpha, beta) and k successes in n independent Bernoulli trials (Binomial likelihood).',
          },
          {
            label: 'Posterior Result',
            detail:
              'Multiplying theta^(alpha-1)(1-theta)^(beta-1) by theta^k(1-theta)^(n-k) yields Beta(alpha + k, beta + n - k).',
          },
        ],
        citations: [
          {
            materialId: 'mat-stat310-w9',
            label: 'Week 09 · p. 5',
            page: 5,
            color: 'violet',
            excerpt:
              'With a Beta(alpha, beta) prior and Binomial(n, theta) likelihood of k successes, the posterior is Beta(alpha + k, beta + n - k).',
          },
        ],
        timestamp: 'Dec 14',
      },
    ],
  },
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-cs301-dp',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseTitle: 'Algorithms & Data Structures',
    title: 'Dynamic Programming & Memoization',
    sourceLabel: 'Lecture 06–07 PDFs',
    status: 'upcoming',
    dueLabel: 'Due tomorrow',
    durationMinutes: 12,
    userAnswers: [0, 1, null, null, null],
    questions: [
      {
        id: 'dp-q1',
        topic: 'Memoization vs. Tabulation',
        source: 'Lecture 06 PDF · p. 9',
        prompt:
          'How does top-down memoization differ from bottom-up tabulation in Dynamic Programming?',
        options: [
          'Memoization uses recursion with caching, whereas tabulation fills an iterative table from base cases upward.',
          'Tabulation always requires more stack frames than memoization on large inputs.',
          'Memoization only works on greedy problems, while tabulation works on all graph algorithms.',
          'Tabulation cannot reconstruct the optimal solution path without re-running the recursion.',
        ],
        correctIndex: 0,
        explanation:
          'Top-down memoization starts from the original problem and caches recursive subproblem results, while bottom-up tabulation solves smaller subproblems first iteratively.',
      },
      {
        id: 'dp-q2',
        topic: 'Optimal Substructure',
        source: 'Lecture 06 PDF · p. 14',
        prompt:
          'Which two properties must a problem satisfy for Dynamic Programming to yield an optimal and efficient solution?',
        options: [
          'Bipartite graph structure and strictly positive edge weights',
          'Optimal substructure and overlapping subproblems',
          'Constant-time hashing and monotonic prefix sums',
          'Independent subproblems and greedy choice property',
        ],
        correctIndex: 1,
        explanation:
          'Dynamic Programming relies on optimal substructure (building optimal solutions from optimal sub-solutions) and overlapping subproblems (reusing cached results instead of recomputing).',
      },
      {
        id: 'dp-q3',
        topic: 'Time Complexity',
        source: 'Lecture 07 PDF · p. 4',
        prompt:
          'What is the time complexity of the standard 0/1 Knapsack Dynamic Programming algorithm with n items and capacity W?',
        options: ['O(n log W)', 'O(2^n)', 'O(n · W)', 'O(n^2 + W)'],
        correctIndex: 2,
        explanation:
          'The DP table has n × W states, and each state transitions in O(1) time by comparing including or excluding the current item, giving O(n · W) pseudo-polynomial time.',
      },
      {
        id: 'dp-q4',
        topic: 'State Transition',
        source: 'Lecture 07 PDF · p. 11',
        prompt:
          'In Longest Common Subsequence (LCS), when characters X[i] and Y[j] match, what is the recurrence for dp[i][j]?',
        options: [
          'dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])',
          'dp[i][j] = 1 + dp[i - 1][j - 1]',
          'dp[i][j] = dp[i - 1][j] + dp[i][j - 1]',
          'dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1])',
        ],
        correctIndex: 1,
        explanation:
          'When X[i] == Y[j], both characters extend the LCS of the prefixes X[1..i-1] and Y[1..j-1], so dp[i][j] = 1 + dp[i - 1][j - 1].',
      },
      {
        id: 'dp-q5',
        topic: 'Space Optimization',
        source: 'Lecture 07 PDF · p. 18',
        prompt:
          'Why can the 2D table for Fibonacci or 0/1 Knapsack often be compressed to a 1D array?',
        options: [
          'Because each row only depends on the current and immediately preceding row',
          'Because Dynamic Programming ignores base cases once the first row is computed',
          'Because sorting the input eliminates all overlapping subproblems',
          'Because recursion automatically garbage-collects unused DP states',
        ],
        correctIndex: 0,
        explanation:
          'When transitions only reference dp[i-1][...], you only need the previous row in memory, reducing space from O(n · W) to O(W).',
      },
    ],
  },
  {
    id: 'quiz-neur204-ltp',
    courseId: 'neur204',
    courseCode: 'NEUR 204',
    courseTitle: 'Cognitive Neuroscience',
    title: 'Synaptic Plasticity & LTP Mechanisms',
    sourceLabel: 'Chapter 5 PDF',
    status: 'upcoming',
    dueLabel: 'Due in 3 days',
    durationMinutes: 10,
    userAnswers: [null, null, null, null],
    questions: [
      {
        id: 'ltp-q1',
        topic: 'NMDA Receptor Gating',
        source: 'Chapter 5 PDF · p. 9',
        prompt:
          'What dual requirement must be met for NMDA receptors to open and initiate hippocampal LTP?',
        options: [
          'GABA binding and hyperpolarization below -80 mV',
          'Presynaptic glutamate binding and postsynaptic depolarization to expel Mg2+',
          'Dopamine reuptake and potassium channel closure',
          'Only postsynaptic depolarization without neurotransmitter binding',
        ],
        correctIndex: 1,
        explanation:
          'NMDA receptors act as molecular coincidence detectors requiring both glutamate binding and postsynaptic depolarization to relieve the voltage-dependent Mg2+ block.',
      },
      {
        id: 'ltp-q2',
        topic: 'LTP vs. LTD Signaling',
        source: 'Chapter 5 PDF · p. 17',
        prompt:
          'Which intracellular enzyme cascade is primarily triggered by modest, prolonged Ca2+ influx during Long-Term Depression (LTD)?',
        options: [
          'Protein phosphatases such as calcineurin and PP1',
          'Adenylyl cyclase hyperactivation of voltage-gated sodium channels',
          'Rapid transcription of myelin basic protein',
          'Direct phosphorylation of AMPA receptors by CaMKII',
        ],
        correctIndex: 0,
        explanation:
          'Modest Ca2+ elevation selectively activates calcineurin and PP1 phosphatases, leading to AMPA receptor endocytosis and synaptic weakening (LTD).',
      },
      {
        id: 'ltp-q3',
        topic: 'Expression of Early LTP',
        source: 'Chapter 5 PDF · p. 11',
        prompt:
          'How is synaptic strength rapidly increased in the postsynaptic spine during early-phase LTP?',
        options: [
          'Complete elimination of dendritic spines',
          'Insertion of additional AMPA receptors into the postsynaptic density',
          'Conversion of excitatory synapses into electrical gap junctions',
          'Decreased vesicular release probability in the axon terminal',
        ],
        correctIndex: 1,
        explanation:
          'CaMKII activation drives trafficking and insertion of extra AMPA receptors into the postsynaptic membrane, increasing sensitivity to future glutamate release.',
      },
      {
        id: 'ltp-q4',
        topic: 'Memory Consolidation',
        source: 'Chapter 4 PDF · p. 12',
        prompt:
          'During which physiological state do hippocampal sharp-wave ripples replay episodic traces to support neocortical consolidation?',
        options: [
          'Slow-wave (non-REM) sleep',
          'Active high-intensity sprinting',
          'Acute auditory startle reflex',
          'Complete synaptic blockade',
        ],
        correctIndex: 0,
        explanation:
          'Hippocampal sharp-wave ripples during slow-wave sleep coordinate replay with neocortical spindles to transfer and stabilize long-term memories.',
      },
    ],
  },
  {
    id: 'quiz-neur204-cp3',
    courseId: 'neur204',
    courseCode: 'NEUR 204',
    courseTitle: 'Cognitive Neuroscience',
    title: 'Neuroanatomy Checkpoint 3',
    sourceLabel: 'Chapters 3–4 PDFs',
    status: 'completed',
    completedDate: 'Dec 15',
    durationMinutes: 15,
    scorePercent: 85,
    correctCount: 17,
    reviewNote: 'Reviewed 3 missed items',
    userAnswers: [0, 1, 2, 0],
    questions: [
      {
        id: 'cp3-q1',
        topic: 'Medial Temporal Lobe',
        source: 'Chapter 4 PDF · p. 3',
        prompt:
          'Damage restricted bilaterally to the hippocampus primarily impairs which type of memory?',
        options: [
          'Formation of new declarative episodic memories',
          'Procedural motor skill acquisition like mirror drawing',
          'Short-term digit span working memory',
          'Classical eyeblink conditioning in the cerebellum',
        ],
        correctIndex: 0,
        explanation:
          'The hippocampus is essential for encoding and consolidating new declarative episodic memories while sparing procedural and cerebellar conditioning.',
      },
      {
        id: 'cp3-q2',
        topic: 'Prefrontal Executive Control',
        source: 'Chapter 3 PDF · p. 18',
        prompt:
          'Which cortical region maintains task goals and manipulates information in working memory?',
        options: [
          'Primary visual cortex (V1)',
          'Dorsolateral prefrontal cortex (dlPFC)',
          'Medullary pyramids',
          'Substantia nigra pars reticulata',
        ],
        correctIndex: 1,
        explanation:
          'The dorsolateral prefrontal cortex sustains persistent delay-period firing to hold and update working memory representations.',
      },
      {
        id: 'cp3-q3',
        topic: 'Basal Ganglia',
        source: 'Chapter 3 PDF · p. 22',
        prompt:
          'In the direct pathway of the basal ganglia, striatal activation ultimately has what net effect on thalamocortical motor neurons?',
        options: [
          'Strong inhibition of the motor cortex',
          'Complete silence of the globus pallidus externus',
          'Disinhibition (facilitation) of planned movement',
          'Direct depolarization of spinal alpha motor neurons',
        ],
        correctIndex: 2,
        explanation:
          'The direct pathway inhibits GPi/SNr, releasing the thalamus from tonic inhibition and facilitating selected motor programs.',
      },
      {
        id: 'cp3-q4',
        topic: 'Visual Streams',
        source: 'Chapter 3 PDF · p. 9',
        prompt:
          'The ventral visual stream projecting to the inferotemporal cortex specializes in which function?',
        options: [
          'Object recognition and form identification ("what" pathway)',
          'Visuomotor reaching guidance ("how/where" pathway)',
          'Auditory frequency tonotopy',
          'Vestibular balance reflexes',
        ],
        correctIndex: 0,
        explanation:
          'The ventral stream processes object identity, color, and complex form in inferotemporal cortex.',
      },
    ],
  },
  {
    id: 'quiz-stat310-cond',
    courseId: 'stat310',
    courseCode: 'STAT 310',
    courseTitle: 'Probability & Inference',
    title: 'Conditional Probability Drill',
    sourceLabel: 'Week 09 PDF',
    status: 'completed',
    completedDate: 'Dec 12',
    durationMinutes: 10,
    scorePercent: 92,
    correctCount: 11,
    reviewNote: '100% grounded citations',
    userAnswers: [1, 0, 2, 1],
    questions: [
      {
        id: 'stat-q1',
        topic: 'Conjugate Priors',
        source: 'Week 09 PDF · p. 5',
        prompt:
          'If a Binomial likelihood with k successes in n trials is paired with a Beta(α, β) prior, what is the posterior distribution?',
        options: [
          'Gamma(α + k, β + n)',
          'Beta(α + k, β + n - k)',
          'Normal(k/n, α/β)',
          'Beta(α · k, β · (n - k))',
        ],
        correctIndex: 1,
        explanation:
          'The Beta family is conjugate to the Binomial likelihood; pseudo-counts simply add k successes and (n - k) failures.',
      },
      {
        id: 'stat-q2',
        topic: 'Bayes Risk',
        source: 'Week 09 PDF · p. 12',
        prompt:
          'Under squared-error loss L(θ, a) = (θ - a)^2, which point estimator minimizes posterior expected loss?',
        options: [
          'Posterior mean E[θ | X]',
          'Posterior mode (MAP)',
          'Prior median',
          'Maximum likelihood estimate regardless of prior',
        ],
        correctIndex: 0,
        explanation:
          'Minimizing E[(θ - a)^2 | X] with respect to a sets the derivative to zero at a = E[θ | X], the posterior mean.',
      },
      {
        id: 'stat-q3',
        topic: 'Total Probability',
        source: 'Week 08 PDF · p. 6',
        prompt:
          'When events B1, B2, ..., Bk partition the sample space, P(A) equals which sum?',
        options: ['Σ P(Bi | A)', 'Π P(A | Bi) P(Bi)', 'Σ P(A | Bi) P(Bi)', 'Σ P(A ∪ Bi)'],
        correctIndex: 2,
        explanation:
          'By the Law of Total Probability, P(A) = Σ P(A ∩ Bi) = Σ P(A | Bi) P(Bi) over any partition {Bi}.',
      },
      {
        id: 'stat-q4',
        topic: 'Conditional Independence',
        source: 'Week 08 PDF · p. 14',
        prompt:
          'Events A and B are conditionally independent given C when which identity holds?',
        options: [
          'P(A ∩ B) = P(A) P(B) unconditionally',
          'P(A ∩ B | C) = P(A | C) P(B | C)',
          'P(A | B) = P(C)',
          'P(A ∪ B | C) = 1',
        ],
        correctIndex: 1,
        explanation:
          'Conditional independence given C means knowing B provides no additional information about A once C is known: P(A ∩ B | C) = P(A | C) P(B | C).',
      },
    ],
  },
  {
    id: 'quiz-cs301-greedy',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseTitle: 'Algorithms & Data Structures',
    title: 'Greedy Algorithms & Matroids',
    sourceLabel: 'Lecture 06 PDF',
    status: 'completed',
    completedDate: 'Dec 9',
    durationMinutes: 12,
    scorePercent: 73,
    correctCount: 11,
    reviewNote: '11/15 correct',
    userAnswers: [0, 2, 1],
    questions: [
      {
        id: 'gr-q1',
        topic: 'Exchange Argument',
        source: 'Lecture 06 PDF · p. 7',
        prompt:
          'What is the purpose of an exchange argument in proving a greedy algorithm correct?',
        options: [
          'Showing any optimal solution can be transformed into the greedy solution without worsening its objective',
          'Measuring cache locality across nested recursion trees',
          'Proving a problem is NP-complete via polynomial reduction',
          'Replacing a priority queue with a hash table',
        ],
        correctIndex: 0,
        explanation:
          'An exchange argument swaps an element of an arbitrary optimal solution for the greedy choice while preserving feasibility and optimality.',
      },
      {
        id: 'gr-q2',
        topic: 'Dijkstra Preconditions',
        source: 'Lecture 08 PDF · p. 14',
        prompt: 'Why can Dijkstra’s algorithm fail when edges have negative weights?',
        options: [
          'Priority queues cannot store negative integers',
          'Adjacency lists require undirected graphs',
          'A vertex popped from the heap may later find a shorter path through a negative-weight edge',
          'Relaxation takes O(V^3) time on negative edges',
        ],
        correctIndex: 2,
        explanation:
          'Once a vertex is settled in Dijkstra, its distance is never updated again; a negative edge later in the graph could make a cheaper path.',
      },
      {
        id: 'gr-q3',
        topic: 'Greedy vs. DP',
        source: 'Lecture 06 PDF · p. 7',
        prompt:
          'For which classic optimization problem does the greedy value-to-weight ratio fail, requiring Dynamic Programming?',
        options: [
          'Fractional Knapsack',
          '0/1 Knapsack',
          'Huffman Coding',
          'Minimum Spanning Tree (Kruskal)',
        ],
        correctIndex: 1,
        explanation:
          'In 0/1 Knapsack, items cannot be split, so taking the highest value-to-weight item can leave unusable capacity and yield a suboptimal total.',
      },
    ],
  },
  {
    id: 'quiz-cs342-gd',
    courseId: 'cs342',
    courseCode: 'CS 342',
    courseTitle: 'Machine Learning Systems',
    title: 'Gradient Descent & Regularization',
    sourceLabel: 'Lecture 05 PDF',
    status: 'completed',
    completedDate: 'Dec 6',
    durationMinutes: 9,
    scorePercent: 90,
    correctCount: 9,
    reviewNote: '9/10 correct',
    userAnswers: [0, 1, 0],
    questions: [
      {
        id: 'gd-q1',
        topic: 'Adam Optimizer',
        source: 'Lecture 05 PDF · p. 8',
        prompt: 'Which two statistics does the Adam optimizer track for each parameter?',
        options: [
          'Exponentially decaying averages of the first moment (gradient) and second moment (squared gradient)',
          'Exact Hessian eigenvalues and third-order Taylor remainders',
          'Validation accuracy and batch size ratios',
          'Weight norm L0 and learning rate warmups only',
        ],
        correctIndex: 0,
        explanation:
          'Adam combines momentum (first moment) with RMSProp-style adaptive scaling (second moment) plus bias correction.',
      },
      {
        id: 'gd-q2',
        topic: 'L1 Sparsity',
        source: 'Lecture 05 PDF · p. 19',
        prompt:
          'Why does L1 regularization tend to produce sparser weight vectors than L2 regularization?',
        options: [
          'L1 has a spherical constraint ball centered at the origin',
          'L1 imposes a diamond-shaped constraint region whose corners lie on the coordinate axes',
          'L1 increases the learning rate whenever weights approach zero',
          'L2 sets all gradients equal to zero after epoch 1',
        ],
        correctIndex: 1,
        explanation:
          'Level sets of the loss are likely to intersect the sharp corners of the L1 diamond lying on axes where some weights are exactly zero.',
      },
      {
        id: 'gd-q3',
        topic: 'Weight Decay',
        source: 'Lecture 05 PDF · p. 19',
        prompt:
          'What effect does L2 regularization have on large model weights during gradient updates?',
        options: [
          'It shrinks weights proportionally toward zero at each step',
          'It forces weights to take discrete integer values',
          'It prevents bias terms from ever changing',
          'It removes the need for a validation split',
        ],
        correctIndex: 0,
        explanation:
          'Adding (lambda/2)||w||^2 subtracts lambda*w from the gradient step, shrinking large weights proportionally.',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'CS 301 quiz due tomorrow',
    detail: 'Dynamic Programming & Memoization (15 questions · ~12 min)',
    timeLabel: '2h ago',
    read: false,
    route: 'active-quiz',
    quizId: 'quiz-cs301-dp',
  },
  {
    id: 'n2',
    title: 'Lecture 08 PDF indexing at 68%',
    detail: 'CS 301 · Shortest Paths & Dijkstra.pdf is extracting citations',
    timeLabel: 'Just now',
    read: false,
    route: 'course-workspace',
    courseId: 'cs301',
  },
  {
    id: 'n3',
    title: '12-day study streak achieved',
    detail: '6 of 7 daily goals completed this week across 5 courses',
    timeLabel: 'Yesterday',
    read: false,
    route: 'progress',
  },
];
