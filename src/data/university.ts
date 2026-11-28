// Academic projects (DTU MSc, HKUST, courses). Moved verbatim from the old ProjectsSection.

export interface UniversityProject {
  id: string;
  title: string;
  categories: string[];
  description: string;
  image: string;
  tags: string[];
  github?: string;
  paper?: string;
  featured: boolean;
  type: string;
  course: string;
  role: string;
  paperAvailable: boolean;
  snippet: string;
  motivation: string;
  scope: string;
  keyContributions: string[];
  technologies: string;
  outcome: string;
  futureWork: string;
  whatILearned: string[];
  paperUrl?: string;
  posterUrl?: string;
  posterUrls?: string[];
  projectGithub?: string;
  projectWebsite?: string;
  additionalGithub?: string[];
  prototypeVideo?: string;
  subProjects?: {
    id: string;
    title: string;
    description: string;
    motivation: string;
    keyFeatures: string[];
    outcome: string;
    paperUrl: string;
  }[];
  secondaryProjects?: {
    title: string;
    description: string;
    website: string;
    github: string;
    keyInsights: string[];
  }[];
  courseExercises?: string;
  canvaPresentation?: string;
}

export const universityProjects: UniversityProject[] = [
  {
    id: "fiqa-biometric-systems",
    title:
      "Facial Image Quality Assessment for Improved Face Recognition Systems",
    categories: ["computer-vision", "research"],
    description:
      "Surveyed modern FIQA techniques and proposed research directions to boost robustness, interpretability and bias mitigation in face-recognition pipelines.",
    image: "/my-website/assets/images/fiqa.jpg",
    tags: [
      "FIQA",
      "Face Recognition",
      "PyTorch",
      "OpenCV",
      "SHAP",
      "Research",
    ],
    github: "",
    paper: "/my-website/assets/papers/fiqa-biometric-systems.pdf",
    featured: true,
    type: "research",
    course: "Biometric Systems (MSc)",
    role: "Lead researcher & sole author",
    paperAvailable: true,
    snippet:
      "Surveyed modern FIQA techniques and proposed research directions to boost robustness, interpretability and bias mitigation in face-recognition pipelines.",
    motivation:
      "Low-quality face images sharply degrade recognition accuracy. Pre-screening with FIQA allows systems to discard or down-weight problematic samples.",
    scope:
      "Reviewed 40+ papers; categorised methods into analytical, regression-based and quality-aware (see taxonomy on page 3, Fig. 1) and contrasted FIQA with the newer Interpretable FQA paradigm (table on page 8). 02238-s240095-EFS",
    keyContributions: [
      "Comprehensive comparison of seven SOTA FIQA models (MagFace, FaceQNet, SER-FIQ, DifFIQA,...) on five public benchmarks (LFW, CPLFW, etc.).",
      "Highlighted alignment and demographic-bias pitfalls; showcased AI-KD knowledge-distillation strategy that boosts pAUC by ≈ 5 % (table on page 9–10).",
      "Summarised emerging pixel-level explainability techniques (SHAP-based heat-maps, deletion/insertion curves) for actionable feedback in capture pipelines.",
    ],
    technologies:
      "Python 3, PyTorch, OpenCV, SHAP, StyleGAN2 latent-space analysis, Zotero (refs), Elicit & Litmaps (literature mapping), Jenni AI (draft optimisation).",
    outcome:
      "Accepted in Lecture Notes in Informatics (GI); serves as reading material for the Biometric Systems course lab.",
    futureWork:
      "Build a multimodal FIQA module (face + iris) and integrate bias-mitigation frameworks (EQBM, L2RT-FIQA) into a demo access-control system.",
    whatILearned: [
      "Crafting evaluation protocols (EDC & pAUC curves) that remain model-agnostic.",
      "Translating dense research into actionable design guidelines for practitioners.",
      "Leveraging knowledge-distillation to transfer robustness against mis-alignment.",
    ],
  },
  {
    id: "image-analysis-dtu",
    title: "Image Analysis: From Medical Imaging to Computer Vision",
    categories: ["computer-vision"],
    description:
      "Comprehensive exploration of digital image analysis including medical imaging, statistical methods, and performance evaluation across multiple practical exercises.",
    image: "/my-website/assets/images/image-analysis.jpg",
    tags: [
      "Image Processing",
      "Medical Imaging",
      "PCA",
      "Classification",
      "Segmentation",
      "Python",
    ],
    github: "https://github.com/LeoItaly/Image-analysis",
    featured: false,
    type: "project",
    course: "Image Analysis (MSc)",
    role: "Student & Implementer",
    paperAvailable: false,
    snippet:
      "Gained solid understanding of digital images, implementation of image analysis algorithms, and evaluation of performance across medical and computer vision applications.",
    motivation:
      "With the explosion of image analysis in self-driving cars, medical diagnostics, and treatment planning, understanding fundamental image processing techniques became essential for modern AI applications.",
    scope:
      "Comprehensive coursework covering digital image fundamentals, medical imaging modalities (X-ray, CT, MRI), algorithm implementation, and performance evaluation through hands-on exercises and practical implementations.",
    keyContributions: [
      "Implemented core image analysis algorithms including point processing, filtering, morphology, and BLOB analysis from scratch.",
      "Developed medical image processing pipelines for X-ray, CT, and MRI data with proper acquisition understanding.",
      "Built classification systems using extracted image features with statistical methods like PCA for dimensionality reduction.",
      "Created segmentation and registration algorithms with performance evaluation using confusion matrices and clinical endpoints.",
      "Designed custom image analysis solutions for specific objectives using appropriate training data and feature selection.",
    ],
    technologies:
      "Python, NumPy, OpenCV, scikit-learn, matplotlib, medical imaging libraries, statistical analysis tools, performance evaluation frameworks.",
    outcome:
      "Successfully completed all course exercises demonstrating proficiency in image analysis fundamentals, medical imaging principles, and algorithm performance optimization.",
    futureWork:
      "Apply learned techniques to develop advanced medical image analysis systems, integrate deep learning approaches with traditional methods, and explore real-time image processing for clinical applications.",
    whatILearned: [
      "Fundamental properties of digital images and medical imaging modalities.",
      "Implementation and optimization of image analysis algorithms for various applications.",
      "Statistical methods for feature extraction and classification in image-based systems.",
      "Performance evaluation techniques using ground-truth datasets and clinical endpoints.",
      "Design principles for selecting appropriate algorithms based on specific image analysis objectives.",
    ],
  },
  {
    id: "computer-vision-dtu",
    title: "Computer Vision: 3D Geometry and Surface Reconstruction",
    categories: ["computer-vision"],
    description:
      "Comprehensive exploration of computer vision fundamentals including 3D geometry, camera calibration, feature matching, and RANSAC algorithm implementation.",
    image: "/my-website/assets/images/computer-vision.jpg",
    tags: [
      "Computer Vision",
      "3D Geometry",
      "Camera Calibration",
      "RANSAC",
      "Feature Matching",
      "Python",
    ],
    github: "https://github.com/LeoItaly/computer-vision",
    featured: false,
    type: "project",
    course: "Computer Vision (MSc)",
    role: "Student & Implementer",
    paperAvailable: false,
    snippet:
      "Developed theoretical and practical understanding of computer vision problems through implementation of core algorithms for 3D reconstruction and camera geometry.",
    motivation:
      "Computer vision methods are essential for digital entertainment, mapping, industrial sensors, and robot navigation. Understanding the mathematical foundations enables solving complex visual perception problems.",
    scope:
      "Comprehensive coursework covering perspective camera geometry, 3D surface reconstruction, camera calibration, feature detection, and correspondence matching with practical implementations in Python.",
    keyContributions: [
      "Implemented linear methods for camera estimation and calibration from multiple viewpoints.",
      "Developed RANSAC algorithm for robust estimation in presence of outliers and noise.",
      "Created correspondence matching systems between 2D image points to estimate 3D scene structure.",
      "Built one and two view geometry algorithms for estimating camera positions and 3D points.",
      "Implemented feature detection and matching pipelines using common computer vision libraries.",
      "Performed systematic performance analysis and optimization of computer vision algorithms.",
    ],
    technologies:
      "Python, OpenCV, NumPy, matplotlib, camera calibration tools, 3D geometry libraries, RANSAC implementations, feature detection frameworks.",
    outcome:
      "Successfully completed all exercises demonstrating proficiency in 3D computer vision, camera geometry, and robust algorithm implementation with performance evaluation.",
    futureWork:
      "Integrate deep learning approaches with classical computer vision methods, develop real-time 3D reconstruction systems, and apply techniques to robotics and autonomous navigation.",
    whatILearned: [
      "Mathematical foundations of perspective camera geometry and 3D reconstruction.",
      "Implementation and optimization of robust algorithms like RANSAC for real-world applications.",
      "Camera calibration techniques and their impact on 3D estimation accuracy.",
      "Feature detection and matching strategies for establishing correspondences across views.",
      "Systematic performance analysis methodologies for computer vision algorithms.",
    ],
  },
  {
    id: "machine-learning-life-expectancy",
    title: "Life-Expectancy Prediction & Development Classification",
    categories: ["data-science", "research"],
    description:
      "Cleaned and modelled 2,860 health & economy observations to explain life-span disparities and classify developed vs developing states using rigorous ML pipeline.",
    image: "/my-website/assets/images/machine-learning.jpg",
    tags: [
      "Machine Learning",
      "Regression",
      "Classification",
      "PCA",
      "Cross-Validation",
      "Python",
    ],
    github: "https://github.com/LeoItaly/machine-learning",
    paper: "/my-website/assets/papers/machine-learning.pdf",
    featured: true,
    type: "research",
    course: "Introduction to Machine Learning and Data Mining (MSc)",
    role: "Data lead & primary author",
    paperAvailable: true,
    snippet:
      "Cleaned and modelled 2,860 health & economy observations to explain life-span disparities and to separate developed vs developing states.",
    motivation:
      "Understanding factors that influence life expectancy and economic development status is crucial for public health policy and international aid allocation. Machine learning provides powerful tools to identify key predictive features and build robust models.",
    scope:
      "Comprehensive ML project using WHO dataset with 21 attributes × 2,864 rows covering 179 countries (2000-2015). Implemented dual objectives: regression for life expectancy prediction and classification for development status.",
    keyContributions: [
      "Rigorous data preprocessing pipeline including sanity checks, standardization, and outlier detection using z-scores (|z| > 3).",
      "Comprehensive EDA with correlation analysis revealing strong negative links between mortality metrics and life span.",
      "PCA implementation showing developed nations form tight clusters in first 2 principal components space.",
      "Regularized Linear Regression achieving MAE ≈ 1.8 years with optimal λ≈0.01 through hyperparameter tuning.",
      "Neural network implementation (1 hidden unit) providing comparable accuracy with non-linearity capabilities.",
      "Statistical validation using nested 10-fold CV and paired t-tests confirming model significance (p < 0.05).",
      "McNemar test analysis showing ANN outperforms logistic regression by ~4pp accuracy for classification.",
    ],
    technologies:
      "Python 3.11, scikit-learn, pandas, matplotlib, NumPy, statistical testing frameworks, GitHub CI for automated testing and linting.",
    outcome:
      "Delivered 10-page comprehensive report with reproducible Jupyter notebook. Methodology adopted as template for course cohorts 2024-25, demonstrating real-world impact.",
    futureWork:
      "Integrate Gradient-Boosted Trees for improved performance, implement SHAP for feature attribution analysis, and publish cleaned dataset on Kaggle for community use.",
    whatILearned: [
      "Rigorous preprocessing can improve model accuracy more than sophisticated algorithms.",
      "Nested cross-validation prevents optimistic bias during hyperparameter tuning.",
      "Even simple neural networks can rival linear models with proper feature engineering.",
      "Statistical validation is essential for confirming model performance beyond baseline.",
      "Feature importance analysis reveals actionable insights for policy recommendations.",
    ],
  },
  {
    id: "geometric-data-analysis-dtu",
    title: "Geometric Data Analysis and Processing",
    categories: ["computer-vision"],
    description:
      "Comprehensive exploration of geometric data processing including point clouds, triangle meshes, surface representations, and differential geometry algorithms.",
    image: "/my-website/assets/images/geometric-data.jpg",
    tags: [
      "Geometric Processing",
      "Point Clouds",
      "Triangle Meshes",
      "Surface Analysis",
      "3D Graphics",
      "Python",
    ],
    github:
      "https://github.com/LeoItaly/Geometric-Data-Analysis-and-Processing",
    featured: false,
    type: "project",
    course: "Geometric Data Analysis and Processing (MSc)",
    role: "Student & Algorithm Implementer",
    paperAvailable: false,
    snippet:
      "Implemented algorithms for processing geometric data including point clouds, triangle meshes, and implicit surfaces with applications in 3D modeling and FEM simulation.",
    motivation:
      "Modern applications in 3D scanning, modeling, and simulation require sophisticated geometric processing techniques. Understanding surface representations and differential geometry is essential for computer graphics, CAD, and scientific computing.",
    scope:
      "Weekly programming assignments covering surface representations, spectral analysis, differential geometry, mesh operations, point cloud registration, and geometric visualization using Python implementations.",
    keyContributions: [
      "Implemented multiple surface representations including triangle meshes, distance fields, and point clouds with conversion algorithms.",
      "Developed spectral analysis methods for triangle meshes using Laplace-Beltrami operator analogous to Fourier analysis.",
      "Created mesh simplification and optimization algorithms for reducing geometric complexity while preserving features.",
      "Built point cloud registration system using ICP (Iterative Closest Point) method for aligning 3D datasets.",
      "Implemented Delaunay triangulation algorithms for 2D point sets and 3D surface parameterization.",
      "Developed noise removal and smoothing techniques for polygonal meshes using differential geometry principles.",
      "Created volume-based processing methods and implicit surface polygonization algorithms.",
    ],
    technologies:
      "Python, NumPy, SciPy, matplotlib, OpenGL/computer graphics libraries, geometric processing frameworks, mesh manipulation tools, 3D visualization systems.",
    outcome:
      "Successfully completed all weekly assignments demonstrating proficiency in geometric algorithm implementation, surface analysis, and 3D data processing with effective visualization.",
    futureWork:
      "Apply geometric processing to real-world 3D scanning applications, integrate machine learning with geometric analysis, and develop real-time mesh processing for interactive applications.",
    whatILearned: [
      "Multiple surface representation paradigms and their trade-offs for different applications.",
      "Differential geometry principles applied to discrete surface analysis and processing.",
      "Spectral methods for geometric analysis providing frequency-domain insights into mesh properties.",
      "Registration and alignment techniques essential for combining multiple 3D datasets.",
      "Effective visualization strategies for making complex geometric data accessible and interpretable.",
    ],
    subProjects: [
      {
        id: "gymbuddy",
        title: "GymBuddy",
        description:
          "Mobile social-robot that follows beginners around the gym, uses computer-vision to correct form and keeps them motivated through real-time pose analysis and personalized feedback.",
        motivation:
          "Beginners lack affordable coaching; wrong form leads to injuries and demotivation. GymBuddy robot bridges that gap with real-time pose analysis, personalised plans and upbeat feedback.",
        keyFeatures: [
          "Focus-group iterations uncovered key pain-points including placement and accessibility issues",
          "Think-aloud testing led to rep-count progress bar and eye animations that follow users",
          "Lean Canvas defined sharp value proposition: real-time feedback, personalised plan, empathetic support",
          "Ethical design avoiding nagging behavior with user-tunable voice/volume and privacy-protected camera data",
        ],
        outcome:
          "Usability score increased after color, font and navigation fixes; validated concept for gym-beginner segment with clear roadmap for wristband integration.",
        paperUrl: "/my-website/assets/papers/gymbuddy-ux.pdf",
      },
      {
        id: "instanttranslate",
        title: "InstantTranslate",
        description:
          "AR glasses that live-translate written signs and dialogue in 50+ languages for travellers using eye-gaze interaction and hand-gesture controls.",
        motivation:
          "Travellers struggle with menus, signs and live conversations; phone apps demand hands and attention. AR solution provides hands-free, context-aware translation.",
        keyFeatures: [
          "Real-time text and speech translation overlaid directly in field of view",
          "Eye-gaze acts as mouse pointer for intuitive selection without hand interaction",
          "Left-hand radial menu designed specifically for non-verbal users",
          "Stare-to-translate functionality reduces input burden and cognitive load",
        ],
        outcome:
          "Peer-voted winning concept with validated two-way dialogue illustration, comprehensive wireframes addressing usability issues through color-coding and speaker labels.",
        paperUrl: "/my-website/assets/papers/instanttranslate-ux.pdf",
      },
      {
        id: "safedrive",
        title: "SafeDrive",
        description:
          "In-cab AI system that detects truck-driver fatigue using IR camera analysis of head-pose, eyelid movement, and yawns, triggering adaptive alerts.",
        motivation:
          "US truckers may drive 8 hours before breaks; 91,000 fatigue-related crashes occur yearly. AI-powered early detection can prevent accidents through progressive intervention.",
        keyFeatures: [
          "Dashboard plug-in with IR camera for non-intrusive fatigue detection",
          "Progressive alarm system: light alerts, audio warnings, rest area recommendations",
          "Focus group validation reshaped tone, palette, and AI camera communication",
          "Voice controls prioritized over touch interaction for safety during driving",
        ],
        outcome:
          "Validated facial-recognition flow through high-fidelity think-aloud testing with 5 users in simulated cab environment, with ethical dark-pattern audit ensuring driver agency.",
        paperUrl: "/my-website/assets/papers/safedrive-ux.pdf",
      },
      {
        id: "gothentic",
        title: "Gothentic",
        description:
          "Community platform where verified travellers share authentic micro-blogs and quick-tips, enabling others to build tailor-made trips from trusted local insights.",
        motivation:
          "Fully-packaged tours lack authenticity; DIY research is time-consuming and often biased by viral hotspots. Platform connects authentic local knowledge with personalized trip planning.",
        keyFeatures: [
          "Verified traveller system ensuring authentic, unbiased content quality",
          "Micro-blog format optimized for quick consumption and trip planning",
          "Filter system by country/city with seamless external booking integration",
          "Community moderation system designed to deter sponsored posts and maintain authenticity",
        ],
        outcome:
          "Iterative testing led to simplified interface removing confusing map view and AI cost-estimator, focusing on blog credibility and reading experience optimization.",
        paperUrl: "/my-website/assets/papers/gothentic-ux.pdf",
      },
    ],
  },
  {
    id: "user-experience-engineering-dtu",
    title: "User Experience Engineering: Next-Generation Interface Design",
    categories: ["research"],
    description:
      "Comprehensive UX design course developing four innovative interface prototypes using lean methodology, biometric integration, and cognitive computing principles.",
    image: "/my-website/assets/images/ux-engineering.jpg",
    tags: [
      "UX Design",
      "Prototyping",
      "User Research",
      "Biometric Interfaces",
      "Design Thinking",
      "MVP",
    ],
    featured: true,
    type: "research",
    course: "User Experience Engineering (MSc)",
    role: "UX Designer & Researcher",
    paperAvailable: true,
    snippet:
      "Developed four innovative UX prototypes for next-generation interfaces incorporating biometric data, cognitive computing, and systematic user validation through iterative design processes.",
    motivation:
      "Next-generation interfaces require new UX paradigms that incorporate biometric data, cognitive computing, and adaptive user experiences. Traditional design methods need evolution to handle emerging technologies and unfamiliar interaction challenges.",
    scope:
      "Project-driven application of lean UX methods to design cognitive computing interfaces, combining business canvas modeling with hierarchical user story mapping for agile development and MVP validation.",
    keyContributions: [
      "Developed systematic iterative design process using focus groups, think-aloud protocols, and usability testing across four distinct projects.",
      "Applied lean methodology and business canvas modeling to validate user needs and market segments for emerging interface paradigms.",
      "Integrated biometric measurements (heart rate, eye tracking, facial recognition) into UX prototypes for adaptive user experiences.",
      "Conducted comprehensive user research including focus groups, workshops, and external user testing to validate design decisions.",
      "Created data-driven design processes using verifiable hypotheses and rapid measurement techniques for UX decision making.",
      "Addressed ethical design considerations including privacy, dark patterns, and accessibility across all prototype developments.",
    ],
    technologies:
      "Design Thinking methodology, Lean UX, Agile development, biometric sensors, AR/VR prototyping tools, user testing frameworks, business canvas modeling, story mapping techniques.",
    outcome:
      "Successfully delivered four comprehensive UX prototypes with validated user research, demonstrating proficiency in next-generation interface design and systematic UX engineering processes.",
    futureWork:
      "Scale validated prototypes to production environments, integrate advanced AI and machine learning for enhanced cognitive computing interfaces, and develop comprehensive design systems for biometric UX.",
    whatILearned: [
      "Systematic application of lean methodology to UX design for emerging technology interfaces.",
      "Integration of biometric data into user experience design while maintaining ethical and privacy standards.",
      "Data-driven UX decision making through hypothesis formulation and rapid validation techniques.",
      "Stakeholder communication through UX prototyping across diverse technical and business audiences.",
      "Scalability considerations when transitioning digital products from development to production phases.",
    ],
    subProjects: [
      {
        id: "gymbuddy",
        title: "GymBuddy",
        description:
          "Mobile social-robot that follows beginners around the gym, uses computer-vision to correct form and keeps them motivated through real-time pose analysis and personalized feedback.",
        motivation:
          "Beginners lack affordable coaching; wrong form leads to injuries and demotivation. GymBuddy robot bridges that gap with real-time pose analysis, personalised plans and upbeat feedback.",
        keyFeatures: [
          "Focus-group iterations uncovered key pain-points including placement and accessibility issues",
          "Think-aloud testing led to rep-count progress bar and eye animations that follow users",
          "Lean Canvas defined sharp value proposition: real-time feedback, personalised plan, empathetic support",
          "Ethical design avoiding nagging behavior with user-tunable voice/volume and privacy-protected camera data",
        ],
        outcome:
          "Usability score increased after color, font and navigation fixes; validated concept for gym-beginner segment with clear roadmap for wristband integration.",
        paperUrl: "/my-website/assets/papers/gymbuddy-ux.pdf",
      },
      {
        id: "instanttranslate",
        title: "InstantTranslate",
        description:
          "AR glasses that live-translate written signs and dialogue in 50+ languages for travellers using eye-gaze interaction and hand-gesture controls.",
        motivation:
          "Travellers struggle with menus, signs and live conversations; phone apps demand hands and attention. AR solution provides hands-free, context-aware translation.",
        keyFeatures: [
          "Real-time text and speech translation overlaid directly in field of view",
          "Eye-gaze acts as mouse pointer for intuitive selection without hand interaction",
          "Left-hand radial menu designed specifically for non-verbal users",
          "Stare-to-translate functionality reduces input burden and cognitive load",
        ],
        outcome:
          "Peer-voted winning concept with validated two-way dialogue illustration, comprehensive wireframes addressing usability issues through color-coding and speaker labels.",
        paperUrl: "/my-website/assets/papers/instanttranslate-ux.pdf",
      },
      {
        id: "safedrive",
        title: "SafeDrive",
        description:
          "In-cab AI system that detects truck-driver fatigue using IR camera analysis of head-pose, eyelid movement, and yawns, triggering adaptive alerts.",
        motivation:
          "US truckers may drive 8 hours before breaks; 91,000 fatigue-related crashes occur yearly. AI-powered early detection can prevent accidents through progressive intervention.",
        keyFeatures: [
          "Dashboard plug-in with IR camera for non-intrusive fatigue detection",
          "Progressive alarm system: light alerts, audio warnings, rest area recommendations",
          "Focus group validation reshaped tone, palette, and AI camera communication",
          "Voice controls prioritized over touch interaction for safety during driving",
        ],
        outcome:
          "Validated facial-recognition flow through high-fidelity think-aloud testing with 5 users in simulated cab environment, with ethical dark-pattern audit ensuring driver agency.",
        paperUrl: "/my-website/assets/papers/safedrive-ux.pdf",
      },
      {
        id: "gothentic",
        title: "Gothentic",
        description:
          "Community platform where verified travellers share authentic micro-blogs and quick-tips, enabling others to build tailor-made trips from trusted local insights.",
        motivation:
          "Fully-packaged tours lack authenticity; DIY research is time-consuming and often biased by viral hotspots. Platform connects authentic local knowledge with personalized trip planning.",
        keyFeatures: [
          "Verified traveller system ensuring authentic, unbiased content quality",
          "Micro-blog format optimized for quick consumption and trip planning",
          "Filter system by country/city with seamless external booking integration",
          "Community moderation system designed to deter sponsored posts and maintain authenticity",
        ],
        outcome:
          "Iterative testing led to simplified interface removing confusing map view and AI cost-estimator, focusing on blog credibility and reading experience optimization.",
        paperUrl: "/my-website/assets/papers/gothentic-ux.pdf",
      },
    ],
  },
  {
    id: "computer-graphics-webgl",
    title: "Real-Time Planar Reflections in WebGL",
    categories: ["research"],
    description:
      "Built a four-stage rasterisation pipeline that mirrors geometry, blends translucency, clips correctly and runs at 60 fps in the browser using WebGL and custom GLSL shaders.",
    image: "/my-website/assets/images/computer-graphics.jpg",
    tags: [
      "WebGL",
      "GLSL",
      "Computer Graphics",
      "Real-Time Rendering",
      "JavaScript",
      "Shaders",
    ],
    github: "https://github.com/LeoItaly/computer-graphics",
    paper: "/my-website/assets/papers/planar-reflections-webgl.pdf",
    featured: true,
    type: "research",
    course: "Computer Graphics (MSc)",
    role: "Lead Developer & Co-Researcher",
    paperAvailable: true,
    snippet:
      "Built a four-stage rasterisation pipeline that mirrors geometry, blends translucency, clips correctly and runs at 60 fps in the browser.",
    motivation:
      "Mirrors, calm water and polished floors all need convincing reflections, yet classic WebGL lacks built-in support. The goal was to craft a lightweight technique that looks physically plausible but still fits a real-time budget.",
    scope:
      "Comprehensive implementation of planar reflection system in WebGL 1.0 with custom GLSL shaders, focusing on real-time performance while maintaining visual quality through advanced graphics programming techniques.",
    keyContributions: [
      "Geometry mirroring using 4×4 reflection matrix R about chosen plane with mathematical derivation and implementation.",
      "Translucent reflector rendering with α < 1 and SRC_ALPHA/ONE_MINUS_SRC_ALPHA blending for realistic surface appearance.",
      "Stencil buffer gating system preventing reflection leakage beyond reflector surface boundaries.",
      "Oblique near-plane clipping through projection matrix modification for efficient GPU-based geometry culling.",
      "Single-pass Phong shading implementation for both original objects and mirrored twins.",
      "Performance optimization achieving ≤2ms per frame rendering on mid-range hardware.",
    ],
    technologies:
      "WebGL 1.0, GLSL shaders, JavaScript, gl-matrix.js for matrix operations, Chrome DevTools for performance profiling, custom rasterization pipeline, stencil buffer techniques.",
    outcome:
      "Successfully implemented real-time planar reflection system running at 60fps with clean architecture supporting easy WebGPU migration. Demonstrated with teapot example showing crisp reflections with proper transparency and clipping.",
    futureWork:
      "Implement curved or multi-bounce reflections via screen-space ray marching, WebGPU rewrite with WGSL and depth-prepass for larger scenes, and integration with educational demos for reflection vs refraction teaching.",
    whatILearned: [
      "Advanced WebGL programming techniques including stencil buffer manipulation and custom projection matrices.",
      "Real-time graphics optimization strategies balancing visual quality with performance constraints.",
      "Mathematical foundations of 3D reflection transformations and their efficient GPU implementation.",
      "Graphics pipeline architecture design for modular and maintainable rendering systems.",
      "Performance profiling and optimization techniques for browser-based graphics applications.",
    ],
  },
  {
    id: "deep-learning-ddpm",
    title: "Denoising Diffusion Probabilistic Models on MNIST",
    categories: ["data-science", "research"],
    description:
      "Compared linear, cosine & sigmoid noise schedules plus Classifier-Free Guidance, pushing FID down to 0.46 on MNIST through comprehensive DDPM implementation from scratch.",
    image: "/my-website/assets/images/deep-learning.jpg",
    tags: [
      "Deep Learning",
      "DDPMs",
      "PyTorch",
      "Generative AI",
      "U-Net",
      "Diffusion Models",
    ],
    github: "https://github.com/LeoItaly/deep-learning",
    paper: "/my-website/assets/papers/ddpm-mnist-report.pdf",
    featured: true,
    type: "research",
    course: "Deep Learning (MSc)",
    role: "Lead Researcher & Developer",
    paperAvailable: true,
    posterUrl: "/my-website/assets/papers/ddpm-poster.pdf",
    projectGithub: "https://github.com/LeoItaly/DDPM-DL",
    snippet:
      "Compared linear, cosine & sigmoid noise schedules plus Classifier-Free Guidance, pushing FID down to 0.46 on MNIST.",
    motivation:
      "Diffusion models have overtaken GANs for crisp image synthesis. Re-implemented DDPMs from scratch to understand forward (noise) and reverse (denoise) Markov chains and test how noise schedules, timestep count and class guidance affect quality.",
    scope:
      "Comprehensive implementation and evaluation of Denoising Diffusion Probabilistic Models with systematic comparison of noise scheduling strategies, timestep optimization, and Classifier-Free Guidance integration on MNIST dataset.",
    keyContributions: [
      "Complete DDPM implementation from scratch with U-Net architecture featuring residual blocks, self-attention, and sinusoidal timestep embeddings.",
      "Systematic comparison of three noise schedulers: Linear (FID: 7.82), Cosine (FID: 5.74), and Sigmoid (FID: 5.04) showing 35% improvement.",
      "Classifier-Free Guidance implementation achieving FID of 0.464 with guidance weight w=1, demonstrating quality-diversity trade-off control.",
      "Comprehensive experimental validation with 60k/10k MNIST split, 20 epochs training, and MSE loss optimization.",
      "Mathematical derivation and implementation of forward and reverse diffusion processes with detailed scheduler formulations.",
      "Performance analysis across different timestep counts (1000 steps optimal) and guidance weights with diversity collapse detection.",
    ],
    technologies:
      "PyTorch, Python, U-Net architecture, MNIST dataset, Adam optimizer, MSE loss, sinusoidal embeddings, attention mechanisms, mathematical modeling of stochastic processes.",
    outcome:
      "Successfully achieved state-of-the-art FID score of 0.464 on MNIST with comprehensive analysis presented in academic poster format. Methodology demonstrates deep understanding of generative modeling principles.",
    futureWork:
      "Scale to larger 64×64 datasets (Fashion-MNIST, CIFAR-10), migrate to PyTorch 2.2 Diffusion API, implement advanced scheduling techniques, and explore multi-modal conditioning approaches.",
    whatILearned: [
      "Mathematical foundations of stochastic diffusion processes and their discrete approximations.",
      "Advanced PyTorch implementation techniques for complex generative architectures.",
      "Systematic experimental design for comparing generative model variants.",
      "Classifier-Free Guidance principles for controllable generation without sacrificing diversity.",
      "Academic presentation and visualization techniques for complex technical concepts.",
      "Performance optimization strategies for training large generative models.",
    ],
  },
  {
    id: "deep-learning-computer-vision",
    title: "Deep Learning in Computer Vision: Multi-Domain Applications",
    categories: ["computer-vision", "research"],
    description:
      "Comprehensive exploration of CNN architectures across classification, segmentation, and object detection with three distinct projects showcasing modern deep learning techniques.",
    image: "/my-website/assets/images/deep-learning-cv.jpg",
    tags: [
      "Deep Learning",
      "Computer Vision",
      "CNNs",
      "Object Detection",
      "Segmentation",
      "PyTorch",
    ],
    featured: false,
    type: "research",
    course: "Deep Learning in Computer Vision (MSc)",
    role: "Lead Developer & Researcher",
    paperAvailable: false,
    posterUrls: [
      "/my-website/assets/papers/hotdog-classification-poster.pdf",
      "/my-website/assets/papers/medical-segmentation-poster.pdf",
      "/my-website/assets/papers/pothole-detection-poster.pdf",
    ],
    projectGithub: "https://github.com/rjarvi/IDLCV_23_HotDog",
    additionalGithub: ["https://github.com/Ealbagp/Object-Detection"],
    snippet:
      "Developed three comprehensive computer vision projects: binary CNN classification, medical image segmentation, and real-time object detection with state-of-the-art architectures.",
    motivation:
      "Computer vision tasks traditionally solved with hand-crafted features now leverage deep learning for superior performance. Understanding how to apply CNNs across different domains - from binary classification to complex segmentation and detection - is essential for modern AI applications.",
    scope:
      "Three distinct projects covering the spectrum of computer vision tasks: HotDog/Not HotDog binary classification with custom CNN architecture, medical image segmentation using U-Net variants, and real-time pothole detection with region-based object detection.",
    keyContributions: [
      "Custom CNN architecture development from 3-conv baseline to 6-conv/3-FC with systematic dropout optimization (p=0.25 conv, p=0.55 FC).",
      "Medical image segmentation across two domains: retinal vessel (565×584px) and dermoscopic lesion (576×767px) using patch-based training.",
      "Comprehensive loss function comparison: BCE, weighted BCE, Focal Loss (α=0.4, γ=2.5), and Dice Loss with U-Net achieving best performance.",
      "Real-time pothole detection system with Selective Search region proposals (k=5, σ=0.6, minSize=200) achieving 86.9% validation accuracy.",
      "Transfer learning benchmarking: custom model (81.1%) vs ResNet-18 (90.4%) with detailed performance analysis.",
      "Weakly-supervised learning experiments using point-level labels via K-means clustering vs random sampling.",
      "Explainable AI implementation with saliency maps revealing dataset diversity issues and model decision patterns.",
    ],
    technologies:
      "PyTorch, CNNs, U-Net, R-CNN, ResNet, DenseNet, Selective Search, data augmentation, transfer learning, medical imaging, computer vision pipelines, explainable AI techniques.",
    outcome:
      "Successfully delivered three comprehensive projects with academic poster presentations. Achieved competitive performance across all domains with detailed ablation studies and performance analysis. Demonstrated mastery of modern deep learning techniques for computer vision.",
    futureWork:
      "Implement Faster R-CNN for improved object detection, explore attention mechanisms for better segmentation performance, develop multi-modal fusion approaches, and integrate real-time deployment optimizations.",
    whatILearned: [
      "Architecture design principles for different computer vision tasks and their specific requirements.",
      "Advanced data augmentation strategies and their impact on model generalization and overfitting.",
      "Loss function selection and optimization for class-imbalanced datasets across different domains.",
      "Transfer learning trade-offs between custom architectures and pre-trained models.",
      "Medical imaging preprocessing techniques including patch-based training for memory efficiency.",
      "Region proposal methods and their impact on object detection performance.",
      "Explainable AI techniques for understanding model behavior and identifying dataset biases.",
    ],
  },
  {
    id: "social-data-analysis-nyc",
    title: "NYC Noise Story: The Sounds of the City That Never Sleeps",
    categories: ["data-science", "web-development"],
    description:
      "Interactive narrative visualization analyzing 1M+ NYC noise complaints during COVID-19, revealing dramatic urban acoustic changes through pandemic phases.",
    image: "/my-website/assets/images/social-data.jpg",
    tags: [
      "Data Visualization",
      "D3.js",
      "Interactive Dashboards",
      "Social Data",
      "Svelte Kit",
      "NYC Open Data",
    ],
    projectWebsite: "https://leoitaly.github.io/nycity-noise-story/",
    projectGithub: "https://github.com/LeoItaly/nycity-noise-story",
    featured: true,
    type: "project",
    course: "Social Data Analysis and Visualization (MSc)",
    role: "Data Analyst & Visualization Developer",
    paperAvailable: false,
    snippet:
      "Mining 1,037,904 NYC 311 noise complaints (2019-2020) to reveal a dramatic three-act pandemic story through interactive visualization.",
    motivation:
      "COVID-19 fundamentally changed urban soundscapes worldwide. New York City's comprehensive 311 complaint data provides a unique window into how pandemic policies and social changes affected urban acoustics and community noise experiences.",
    scope:
      "Comprehensive analysis and visualization of over 1 million NYC noise complaints, creating an interactive narrative website that reveals pandemic-era urban acoustic changes through advanced data storytelling techniques.",
    keyContributions: [
      "Processed and analyzed 1,037,904 NYC 311 noise complaints spanning 2019-2020 with automated data pipeline using NYC Open Data API.",
      "Identified three distinct pandemic phases: Pre-Pandemic Normal (~663 daily), Great Quieting (~540, -18.6%), and Noise Awakening (~1,135, +71.2%).",
      "Created interactive animated timeline map with month-by-month playback of complaint hotspots using D3.js and TopoJSON.",
      "Developed phase slider interface for instant navigation between pandemic periods with hover tooltips showing exact counts and category shares.",
      "Implemented borough-level filtering revealing inequities: Manhattan -35% lockdown dip vs Bronx -5%, and Bronx +187% reopening surge vs Staten Island +54%.",
      "Discovered significant noise mix changes: residential complaints grew from 35% to 62% during lockdown peak.",
      "Built automated CI/CD pipeline with GitHub Actions for continuous data updates and deployment.",
    ],
    technologies:
      "D3.js v7, TopoJSON, Svelte Kit, JavaScript, NYC Open Data API, GitHub Actions, automated data processing, responsive web design, interactive visualization frameworks.",
    outcome:
      "Successfully deployed interactive website revealing unprecedented insights into pandemic urban acoustics. June 20, 2020 set all-time record with 2,434 complaints (152% above 2019). Demonstrated mastery of narrative data visualization and large-scale data processing.",
    futureWork:
      "Extend analysis to post-pandemic recovery patterns, integrate additional cities for comparative analysis, develop predictive models for noise complaint patterns, and create real-time monitoring dashboard.",
    whatILearned: [
      "Advanced D3.js techniques for creating animated, interactive geographic visualizations.",
      "Large-scale data processing and API integration for continuous data updates.",
      "Narrative visualization principles for effective data storytelling to diverse audiences.",
      "Geographic data processing with TopoJSON and efficient rendering techniques.",
      "CI/CD pipeline development for automated data visualization updates.",
      "Statistical analysis techniques for identifying temporal patterns and inequities in urban data.",
    ],
    secondaryProjects: [
      {
        title: "SF Drug-Crime Dashboard: A Decade of Narcotics Incidents",
        description:
          "Interactive dashboard analyzing SFPD Incident Reports (2003-2024) tracing how policy shifts and fentanyl wave reshaped drug-related crime patterns in San Francisco.",
        website: "https://leoitaly.github.io/social-data-website/",
        github: "https://github.com/LeoItaly/social-data-website",
        keyInsights: [
          "Prop 47 (2014) felony→misdemeanor downgrade led to declining proportion of narcotic incidents",
          "Fentanyl arrival (2017) caused sharp spike in incidents and overdose deaths outpacing enforcement",
          "Tenderloin accounts for >50% of all drug calls by 2020, highlighting spatial inequity",
          "Drug enforcement drop ≠ addiction drop, revealed through overdose data overlays",
          "Post-2022 enforcement raises local incident counts but doesn't shift city-wide totals",
        ],
      },
    ],
    courseExercises:
      "https://github.com/LeoItaly/social-data-visualization-2025",
  },
  {
    id: "personal-data-moodwise",
    title: "MoodWise: Tracking Mood, Weather & Activity",
    categories: ["web-development", "research"],
    description:
      "Logs morning/evening mood, activities and daily weather, then turns them into calendar heat-maps & insight cards to fight seasonal low mood through personal informatics.",
    image: "/my-website/assets/images/personal-data.jpg",
    tags: [
      "React Native",
      "Personal Informatics",
      "Mobile App",
      "Data Visualization",
      "UX Research",
      "HCI",
    ],
    github: "https://github.com/LeoItaly/moodwise",
    projectGithub: "https://github.com/LeoItaly/moodwise",
    paper: "/my-website/assets/papers/moodwise-personal-data.pdf",
    paperUrl: "/my-website/assets/papers/moodwise-personal-data.pdf",
    prototypeVideo: "https://youtube.com/shorts/tXqZixevwns?feature=share",
    featured: true,
    type: "research",
    course: "Personal Data Interaction for Mobile and Wearables (MSc)",
    role: "UX Researcher & Mobile Developer",
    paperAvailable: true,
    snippet:
      "Logs morning/evening mood, activities and daily weather, then turns them into calendar heat-maps & insight cards to fight seasonal low mood.",
    motivation:
      "People living in northern climates often feel their mood dip when daylight hours shrink. MoodWise gives them a simple way to record how weather and physical activity interact with mood, then surfaces patterns they can act on.",
    scope:
      "Complete personal informatics system development including React Native mobile prototype, comprehensive UX evaluation with multiple user studies, and HCI experiment comparing visualization approaches for personal data interaction.",
    keyContributions: [
      "Designed and developed React Native mobile app with one-tap emoji mood logging, activity tracking, and weather integration.",
      "Created comprehensive data visualization suite: 14-day mini-calendar with color-coded mood history, monthly calendar view with filtering, and statistical dashboard.",
      "Implemented personal informatics lifecycle following Li et al. model: Collect → Reflect → Act with recognition-over-recall design principles.",
      "Conducted systematic UX evaluation: internal heuristics, two usability studies (8 users total), and controlled HCI experiment (8 users) comparing 4 visualization types.",
      "Discovered stacked-bar charts fastest (38s) and easiest to read for personal data insights, leading to final Stats page design.",
      "Built privacy-aware architecture with local data storage and planned CSV export functionality.",
      "Achieved <10s mood retrieval time after calendar filter revamp, with insight cards helping users articulate patterns twice as effectively.",
    ],
    technologies:
      "React Native, JavaScript, mobile prototyping, data visualization, SQLite local storage, emoji interface design, calendar heat-maps, statistical charting, user testing frameworks.",
    outcome:
      "Successfully delivered high-fidelity mobile prototype with comprehensive paper documentation and video demonstration. Validated design through multiple user studies showing effective personal data interaction and pattern recognition.",
    futureWork:
      "Auto-fetch weather & step-count integration, reminder scheduler with user-customizable times, side-by-side comparison views, and lapse-friendly motivation features with optional streak hiding.",
    whatILearned: [
      "Personal informatics system design principles and lifecycle implementation from data collection to actionable insights.",
      "Mobile UX design for sensitive personal data with privacy-first architecture and low-friction interaction patterns.",
      "Systematic user testing methodologies including think-aloud protocols, scenario tasks, and controlled HCI experiments.",
      "Data visualization effectiveness evaluation through comparative user studies and task completion metrics.",
      "React Native development for cross-platform mobile applications with local data persistence.",
      "Recognition-over-recall design principles for creating intuitive personal data interfaces that reduce cognitive load.",
    ],
  },
  {
    id: "isdn-4000s-goodclass",
    title: "GoodClass.ai Redesign & Prototype",
    categories: ["web-development", "web-mobile-dev"],
    description:
      "Redesigned GoodClass.ai, an AI-powered platform helping teachers create engaging lessons for middle-class students using generative AI tools. Developed at HKUST, Hong Kong, with a focus on design thinking and agile project management.",
    image: "/my-website/assets/images/applied-gen-ai.png",
    tags: ["Generative AI", "EduTech", "Design Thinking", "Agile", "Prototype", "HKUST"],
    github: "https://github.com/LeoItaly/teach-ai-teng-menu",
    paper: "https://www.canva.com/design/DAGssEu7gQ8/KglmSJ3fNUzPEPy4KAIpiA/view?utm_content=DAGssEu7gQ8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h97f136d901",
    featured: true,
    type: "project",
    course: "ISDN 4000S – Applied Generative AI for Interdisciplinary Projects (HKUST, Hong Kong)",
    role: "Team Lead & UX Designer",
    paperAvailable: true,
    snippet:
      "AI-powered platform for teachers to create engaging lessons for middle-class students using generative AI tools.",
    motivation:
      "Empower teachers with AI tools for lesson planning, student engagement, and personalized learning. Address the challenge of interdisciplinary collaboration and project management in EduTech.",
    scope:
      "Redesign and prototype of GoodClass.ai, focusing on AI-enhanced design thinking, agile project management, and collaborative learning. Developed personas, generated ideas, and built a working prototype for real-world EduTech challenges.",
    keyContributions: [
      "Led the redesign and prototyping of GoodClass.ai for middle-class education.",
      "Applied generative AI for lesson planning, resource allocation, and risk assessment.",
      "Developed AI-driven personas and prototyped new features for teacher workflows.",
      "Pitched solutions to EduTech experts and iterated based on feedback.",
      "Reflected on interdisciplinary teamwork and personal growth throughout the course.",
    ],
    technologies:
      "React, TypeScript, Generative AI APIs (e.g., ChatGPT), Figma, Agile project management tools, GitHub, PDF documentation.",
    outcome:
      "Delivered a working prototype and final presentation. Validated the platform's potential to enhance teaching for middle-class students using AI. Demonstrated effective interdisciplinary collaboration and project management.",
    futureWork:
      "Integrate more advanced AI features for personalized learning, expand to other educational contexts, and conduct further user testing with teachers and students.",
    whatILearned: [
      "How generative AI can transform lesson planning and student engagement in education.",
      "Best practices for interdisciplinary collaboration and agile project management.",
      "Design thinking applied to real-world EduTech challenges.",
      "Prototyping and pitching solutions in a professional setting.",
      "Critical self-reflection on strengths and areas for growth in team projects.",
    ],
    paperUrl: "/my-website/assets/papers/ISDN 4000S Final Presentation.pdf",
    projectGithub: "https://github.com/LeoItaly/teach-ai-teng-menu",
    projectWebsite: "https://teach-ai-teng-menu-56.lovable.app/dashboard",
    additionalGithub: [],
    prototypeVideo: undefined,
    subProjects: [],
    secondaryProjects: [],
    canvaPresentation: "https://www.canva.com/design/DAGssEu7gQ8/KglmSJ3fNUzPEPy4KAIpiA/view?utm_content=DAGssEu7gQ8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h97f136d901",
  },
  {
    id: "deep-agents-langgraph",
    title: "Deep Agents with LangGraph",
    categories: ["ai-systems", "research"],
    description:
      "Built a multi-step LLM agent with persistent memory, tool use, sub-agent delegation, and human-in-the-loop control using LangGraph — demonstrating reliable, stateful agentic task execution.",
    image: "/my-website/assets/university/deep-agents.webp",
    tags: ["LangGraph", "LangChain", "Python", "Multi-Agent", "LLM", "Tool Use"],
    github: "https://github.com/LeoItaly",
    featured: true,
    type: "project",
    course: "LangChain Academy (Certified Project)",
    role: "Developer & Researcher",
    paperAvailable: false,
    snippet:
      "Multi-step LLM agent with memory, tool use, sub-agent delegation, and human-in-the-loop control for reliable task execution.",
    motivation:
      "Single-call LLMs fail on complex, multi-step tasks. LangGraph enables stateful agent workflows with checkpoints and branching — the foundation for reliable production-grade AI agents.",
    scope:
      "End-to-end implementation of a deep agent system: state graph design, tool binding, persistent memory across turns, sub-agent delegation, and human-in-the-loop interrupts for controlled execution.",
    keyContributions: [
      "Designed a LangGraph state machine with branching logic and checkpoint-based execution recovery.",
      "Implemented persistent agent memory enabling context retention across multi-turn interactions.",
      "Built tool-use capabilities allowing the agent to call external functions and APIs mid-workflow.",
      "Integrated human-in-the-loop control points for safe, supervised task execution.",
      "Demonstrated sub-agent delegation patterns for decomposing complex tasks into specialized agents.",
    ],
    technologies:
      "Python, LangGraph, LangChain, OpenAI API, state machines, tool binding, memory persistence, human-in-the-loop patterns.",
    outcome:
      "Completed LangChain Academy deep agents course and received certification. Built a production-ready agent architecture template for multi-step agentic workflows.",
    futureWork:
      "Extend to a production RAG agent with document retrieval, integrate with external APIs, and build a supervisor-agent orchestration layer.",
    whatILearned: [
      "State graph design for reliable multi-step agent execution.",
      "Memory architecture patterns for stateful LLM applications.",
      "Human-in-the-loop design principles for safe agentic systems.",
      "Sub-agent delegation and task decomposition strategies.",
    ],
  },
  {
    id: "master-thesis-food-waste",
    title: "MSc Thesis: Learning Danish Shopping Habits in Relation to Food Waste",
    categories: ["data-science", "research"],
    description:
      "Modelled ~47 million real grocery baskets from 557 Danish stores as a statistically validated basket–product network, then turned the findings into a scroll-driven 3D data story.",
    image: "/my-website/assets/university/thesis-hero.webp",
    tags: ["Network Science", "BiCM", "Louvain", "Python", "D3", "Three.js"],
    github: "https://github.com/LeoItaly/MScThesis",
    projectGithub: "https://github.com/LeoItaly/MScThesis",
    featured: true,
    type: "research",
    course: "MSc Thesis — DTU, Human-Centered AI (completed June 2026)",
    role: "Sole researcher & developer",
    paperAvailable: false,
    snippet:
      "Network science on ~47M anonymised grocery baskets: validated co-purchase links, meal-occasion communities and regional shopping patterns.",
    motivation:
      "Food waste is partly a shopping-habit problem: people buy products that never meet in the same meal. Understanding which products really go together, and how that differs across the country, is a first step towards smarter recommendations and less waste.",
    scope:
      "Anonymised receipt data shared by Salling Group: ~47 million baskets from 557 stores over 78 days (Feb–Apr 2025). Built a bipartite basket–product network, kept only statistically significant co-purchase links with the Bipartite Configuration Model (BiCM), found communities with Louvain, and compared stores and municipalities.",
    keyContributions: [
      "Built the bipartite basket–product network from raw receipt data at national scale.",
      "Validated co-purchase links against a BiCM null model, so only links stronger than chance remain.",
      "Found meal-occasion product communities and three geographic store communities with Louvain.",
      "Tested how well a municipality's shopping profile can be predicted from the network.",
      "Shipped a scroll-driven data-story website: D3 maps, a 3D network (node2vec + UMAP, Three.js) and a product-guessing game that picks questions by entropy over 8,744 products.",
    ],
    technologies:
      "Python, NetworkX, NumPy, pandas, BiCM null models, Louvain, node2vec, UMAP; website in React, Vite, Tailwind, Framer Motion, D3, Mapbox GL and react-three-fiber.",
    outcome:
      "Thesis completed and defended at DTU in June 2026, with an interactive website that explains the results to a non-technical audience.",
    futureWork:
      "Use the validated product network for in-store recommendations that reduce waste, and extend the analysis to longer time windows.",
    whatILearned: [
      "Separating signal from noise in huge co-occurrence data with null models.",
      "Community detection and how to read it against real-world behaviour.",
      "Explaining complex network results through interactive data storytelling.",
    ],
  },
];
