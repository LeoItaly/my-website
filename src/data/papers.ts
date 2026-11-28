// Papers and posters from DTU / HKUST coursework. Moved verbatim from the old PapersPage.
import fiqaBiometricThumb from "../assets/thumbnails/fiqa-biometric.png";
import lifeExpectancyThumb from "../assets/thumbnails/life-expectancy-ml.png";
import uxEngineeringThumb from "../assets/thumbnails/ux-engineering.png";
import webglReflectionsThumb from "../assets/thumbnails/webgl-reflections.png";
import ddpmMnistThumb from "../assets/thumbnails/ddpm-mnist.png";
import deepLearningCVThumb from "../assets/thumbnails/deep-learning-cv.png";
import moodwisePDIThumb from "../assets/thumbnails/moodwise-pdi.png";
import gothenticThumb from "../assets/thumbnails/gothentic-ux.png";
import gymbuddyThumb from "../assets/thumbnails/gymbuddy-ux.png";
import safedriveThumb from "../assets/thumbnails/safedrive-ux.png";
import ddpmPosterThumb from "../assets/thumbnails/ddpm-poster.png";
import segmentationPosterThumb from "../assets/thumbnails/segmentation-poster.png";
import objectDetectionThumb from "../assets/thumbnails/object-detection.png";

export interface Paper {
  id: string;
  title: string;
  type: "paper" | "poster";
  category: string;
  date: string;
  course: string;
  description: string;
  thumbnail: string;
  pdfUrl: string;
  tags: string[];
  featured: boolean;
  abstract?: string;
  keyContributions?: string[];
  technologies?: string;
  outcome?: string;
}

export const papers: Paper[] = [
  {
    id: "fiqa-biometric",
    title:
      "Facial Image Quality Assessment for Improved Face Recognition Systems",
    type: "paper",
    category: "Computer Vision",
    date: "2024",
    course: "Biometric Systems (MSc)",
    description:
      "Comprehensive analysis of FIQA techniques and bias mitigation in face recognition pipelines.",
    thumbnail: fiqaBiometricThumb,
    pdfUrl: "/my-website/assets/papers/fiqa-biometric-systems.pdf",
    tags: ["Face Recognition", "FIQA", "Bias Mitigation", "Computer Vision"],
    featured: true,
    abstract:
      "Surveyed modern FIQA techniques and proposed research directions to boost robustness, interpretability and bias mitigation in face-recognition pipelines.",
    keyContributions: [
      "Comprehensive comparison of seven SOTA FIQA models on five public benchmarks",
      "Highlighted alignment and demographic-bias pitfalls with AI-KD knowledge-distillation strategy",
      "Summarised emerging pixel-level explainability techniques for actionable feedback",
    ],
    technologies:
      "Python 3, PyTorch, OpenCV, SHAP, StyleGAN2 latent-space analysis",
    outcome:
      "Accepted in Lecture Notes in Informatics (GI); serves as reading material for the Biometric Systems course lab.",
  },
  {
    id: "life-expectancy-ml",
    title: "Life-Expectancy Prediction & Development Classification",
    type: "paper",
    category: "Machine Learning",
    date: "2024",
    course: "Introduction to Machine Learning and Data Mining (MSc)",
    description:
      "Cleaned and modelled 2,860 health & economy observations to explain life-span disparities and classify developed vs developing states.",
    thumbnail: lifeExpectancyThumb,
    pdfUrl: "/my-website/assets/papers/machine-learning.pdf",
    tags: [
      "Machine Learning",
      "Regression",
      "Classification",
      "PCA",
      "Cross-Validation",
    ],
    featured: true,
    abstract:
      "Comprehensive ML project using WHO dataset with 21 attributes × 2,864 rows covering 179 countries (2000-2015). Implemented dual objectives: regression for life expectancy prediction and classification for development status.",
    keyContributions: [
      "Rigorous data preprocessing pipeline with standardization and outlier detection",
      "PCA implementation showing developed nations form tight clusters in principal components space",
      "Regularized Linear Regression achieving MAE ≈ 1.8 years with optimal λ≈0.01",
      "Statistical validation using nested 10-fold CV and paired t-tests",
    ],
    technologies:
      "Python 3.11, scikit-learn, pandas, matplotlib, NumPy, statistical testing frameworks",
    outcome:
      "Delivered 10-page comprehensive report with reproducible Jupyter notebook. Methodology adopted as template for course cohorts 2024-25.",
  },
  {
    id: "ux-engineering",
    title: "User Experience Engineering: Next-Generation Interface Design",
    type: "paper",
    category: "UX Research",
    date: "2024",
    course: "User Experience Engineering (MSc)",
    description:
      "Comprehensive UX design course developing four innovative interface prototypes using lean methodology, biometric integration, and cognitive computing principles.",
    thumbnail: uxEngineeringThumb,
    pdfUrl: "/my-website/assets/papers/ux-engineering.pdf",
    tags: [
      "UX Design",
      "Prototyping",
      "User Research",
      "Biometric Interfaces",
      "Design Thinking",
    ],
    featured: true,
    abstract:
      "Project-driven application of lean UX methods to design cognitive computing interfaces, combining business canvas modeling with hierarchical user story mapping for agile development and MVP validation.",
    keyContributions: [
      "Developed systematic iterative design process using focus groups and usability testing",
      "Applied lean methodology and business canvas modeling for user needs validation",
      "Integrated biometric measurements into UX prototypes for adaptive experiences",
      "Conducted comprehensive user research including focus groups and workshops",
    ],
    technologies:
      "Design Thinking methodology, Lean UX, Agile development, biometric sensors, AR/VR prototyping tools",
    outcome:
      "Successfully delivered four comprehensive UX prototypes with validated user research, demonstrating proficiency in next-generation interface design.",
  },
  {
    id: "webgl-reflections",
    title: "Real-Time Planar Reflections in WebGL",
    type: "paper",
    category: "Computer Graphics",
    date: "2024",
    course: "Computer Graphics (MSc)",
    description:
      "Built a four-stage rasterisation pipeline that mirrors geometry, blends translucency, clips correctly and runs at 60 fps in the browser using WebGL and custom GLSL shaders.",
    thumbnail: webglReflectionsThumb,
    pdfUrl: "/my-website/assets/papers/planar-reflections-webgl.pdf",
    tags: [
      "WebGL",
      "GLSL",
      "Computer Graphics",
      "Real-Time Rendering",
      "JavaScript",
    ],
    featured: true,
    abstract:
      "Comprehensive implementation of planar reflection system in WebGL 1.0 with custom GLSL shaders, focusing on real-time performance while maintaining visual quality through advanced graphics programming techniques.",
    keyContributions: [
      "Geometry mirroring using 4×4 reflection matrix with mathematical derivation",
      "Translucent reflector rendering with proper blending for realistic appearance",
      "Stencil buffer gating system preventing reflection leakage",
      "Oblique near-plane clipping through projection matrix modification",
      "Performance optimization achieving ≤2ms per frame rendering",
    ],
    technologies:
      "WebGL 1.0, GLSL shaders, JavaScript, gl-matrix.js, Chrome DevTools",
    outcome:
      "Successfully implemented real-time planar reflection system running at 60fps with clean architecture supporting easy WebGPU migration.",
  },
  {
    id: "ddpm-mnist",
    title: "Denoising Diffusion Probabilistic Models on MNIST",
    type: "paper",
    category: "Machine Learning",
    date: "2024",
    course: "Deep Learning (MSc)",
    description:
      "Compared linear, cosine & sigmoid noise schedules plus Classifier-Free Guidance, pushing FID down to 0.46 on MNIST through comprehensive DDPM implementation from scratch.",
    thumbnail: ddpmMnistThumb,
    pdfUrl: "/my-website/assets/papers/ddpm-mnist-report.pdf",
    tags: [
      "Deep Learning",
      "DDPMs",
      "PyTorch",
      "Generative AI",
      "U-Net",
      "Diffusion Models",
    ],
    featured: true,
    abstract:
      "Comprehensive implementation and evaluation of Denoising Diffusion Probabilistic Models with systematic comparison of noise scheduling strategies, timestep optimization, and Classifier-Free Guidance integration on MNIST dataset.",
    keyContributions: [
      "Complete DDPM implementation with U-Net architecture featuring residual blocks and attention",
      "Systematic comparison of three noise schedulers showing 35% improvement",
      "Classifier-Free Guidance implementation achieving FID of 0.464",
      "Comprehensive experimental validation with 60k/10k MNIST split",
    ],
    technologies:
      "PyTorch, Python, U-Net architecture, MNIST dataset, Adam optimizer, MSE loss",
    outcome:
      "Successfully achieved state-of-the-art FID score of 0.464 on MNIST with comprehensive analysis presented in academic poster format.",
  },
  {
    id: "hotdog-classification-poster",
    title:
      "Deep Learning in Computer Vision: Multi-Domain Applications (Poster)",
    type: "poster",
    category: "Computer Vision",
    date: "2024",
    course: "Deep Learning in Computer Vision (MSc)",
    description:
      "Poster presenting three deep learning projects: binary CNN classification (HotDog/Not HotDog), medical image segmentation, and real-time pothole detection, with ablation studies and performance analysis.",
    thumbnail: deepLearningCVThumb,
    pdfUrl: "/my-website/assets/papers/hotdog-classification-poster.pdf",
    tags: [
      "Deep Learning",
      "Computer Vision",
      "CNNs",
      "Object Detection",
      "Segmentation",
    ],
    featured: false,
    abstract:
      "Visual summary of three computer vision projects: HotDog/Not HotDog classification, medical image segmentation, and pothole detection, including architectures, metrics, and ablation studies.",
    keyContributions: [
      "Custom CNN architecture development and systematic dropout optimization",
      "Medical image segmentation with U-Net variants and loss function comparison",
      "Real-time pothole detection system with region proposals and validation accuracy",
      "Transfer learning benchmarking and explainable AI analysis",
    ],
    technologies:
      "PyTorch, CNNs, U-Net, R-CNN, ResNet, DenseNet, Selective Search, data augmentation, transfer learning, medical imaging",
    outcome:
      "Delivered three comprehensive projects with academic poster presentations; achieved competitive performance and detailed ablation studies.",
  },
  {
    id: "moodwise-pdi",
    title: "MoodWise: Tracking Mood, Weather & Activity",
    type: "paper",
    category: "UX Research",
    date: "2024",
    course: "Personal Data Interaction for Mobile and Wearables (MSc)",
    description:
      "Logs morning/evening mood, activities and daily weather, then turns them into calendar heat-maps & insight cards to fight seasonal low mood through personal informatics.",
    thumbnail: moodwisePDIThumb,
    pdfUrl: "/my-website/assets/papers/moodwise-personal-data.pdf",
    tags: [
      "React Native",
      "Personal Informatics",
      "Mobile App",
      "Data Visualization",
      "UX Research",
    ],
    featured: true,
    abstract:
      "Complete personal informatics system development including React Native mobile prototype, comprehensive UX evaluation with multiple user studies, and HCI experiment comparing visualization approaches for personal data interaction.",
    keyContributions: [
      "Designed and developed React Native mobile app with one-tap emoji mood logging",
      "Created comprehensive data visualization suite with calendar views and statistical dashboard",
      "Implemented personal informatics lifecycle following Li et al. model",
      "Conducted systematic UX evaluation with usability studies and HCI experiments",
      "Built privacy-aware architecture with local data storage",
    ],
    technologies:
      "React Native, JavaScript, mobile prototyping, data visualization, SQLite local storage",
    outcome:
      "Successfully delivered high-fidelity mobile prototype with comprehensive paper documentation and video demonstration. Validated design through multiple user studies.",
  },
  {
    id: "gothentic",
    title: "Gothentic: Authentic Travel Community Platform",
    type: "paper",
    category: "UX Research",
    date: "2024",
    course: "User Experience Engineering (MSc)",
    description:
      "Community platform where verified travellers share authentic micro-blogs and quick-tips, enabling others to build tailor-made trips from trusted local insights.",
    thumbnail: gothenticThumb,
    pdfUrl: "/my-website/assets/papers/gothentic-ux.pdf",
    tags: [
      "UX Research",
      "Community Platform",
      "Travel",
      "Micro-Blogs",
      "Personalization",
    ],
    featured: false,
    abstract:
      "A platform that leverages collective knowledge for authentic travel planning, offering micro-blogs, quick-tips, and a verified traveller system to ensure content quality and trust.",
    keyContributions: [
      "Verified traveller system ensuring authentic, unbiased content quality",
      "Micro-blog format optimized for quick consumption and trip planning",
      "Filter system by country/city with seamless external booking integration",
      "Community moderation system designed to deter sponsored posts and maintain authenticity",
    ],
    technologies:
      "React, Node.js, MongoDB, UX research methods, community moderation tools",
    outcome:
      "Iterative testing led to simplified interface, focusing on blog credibility and reading experience optimization.",
  },
  {
    id: "gymbuddy",
    title: "GymBuddy: Social Robot for Personalized Fitness Feedback",
    type: "paper",
    category: "UX Research",
    date: "2024",
    course: "User Experience Engineering (MSc)",
    description:
      "Mobile social-robot that follows beginners around the gym, uses computer-vision to correct form and keeps them motivated through real-time pose analysis and personalized feedback.",
    thumbnail: gymbuddyThumb,
    pdfUrl: "/my-website/assets/papers/gymbuddy-ux.pdf",
    tags: [
      "UX Research",
      "Robotics",
      "Computer Vision",
      "Fitness",
      "Personalized Feedback",
    ],
    featured: false,
    abstract:
      "A mobile robot that provides real-time feedback and motivation to gym beginners, leveraging computer vision for form correction and a lean UX process for iterative design.",
    keyContributions: [
      "Focus-group iterations uncovered key pain-points including placement and accessibility issues",
      "Think-aloud testing led to rep-count progress bar and eye animations that follow users",
      "Lean Canvas defined sharp value proposition: real-time feedback, personalised plan, empathetic support",
      "Ethical design avoiding nagging behavior with user-tunable voice/volume and privacy-protected camera data",
    ],
    technologies:
      "Python, OpenCV, React Native, UX research, robotics prototyping",
    outcome:
      "Usability score increased after color, font and navigation fixes; validated concept for gym-beginner segment with clear roadmap for wristband integration.",
  },
  {
    id: "safedrive",
    title: "SafeDrive: In-Cab AI Fatigue Detection for Truck Drivers",
    type: "paper",
    category: "UX Research",
    date: "2024",
    course: "User Experience Engineering (MSc)",
    description:
      "In-cab AI system that detects truck-driver fatigue using IR camera analysis of head-pose, eyelid movement, and yawns, triggering adaptive alerts.",
    thumbnail: safedriveThumb,
    pdfUrl: "/my-website/assets/papers/safedrive-ux.pdf",
    tags: [
      "UX Research",
      "AI",
      "Fatigue Detection",
      "Truck Safety",
      "Computer Vision",
    ],
    featured: false,
    abstract:
      "AI-powered system for early detection of driver fatigue, using IR camera and progressive alarm system, validated through focus groups and think-aloud testing.",
    keyContributions: [
      "Dashboard plug-in with IR camera for non-intrusive fatigue detection",
      "Progressive alarm system: light alerts, audio warnings, rest area recommendations",
      "Focus group validation reshaped tone, palette, and AI camera communication",
      "Voice controls prioritized over touch interaction for safety during driving",
    ],
    technologies:
      "Python, OpenCV, IR camera hardware, UX research, embedded systems",
    outcome:
      "Validated facial-recognition flow through high-fidelity think-aloud testing with 5 users in simulated cab environment, with ethical dark-pattern audit ensuring driver agency.",
  },
  {
    id: "ddpm-poster",
    title: "Denoising Diffusion Probabilistic Models: Generative AI (Poster)",
    type: "poster",
    category: "Machine Learning",
    date: "2024",
    course: "Deep Learning (MSc)",
    description:
      "Poster summarizing a comprehensive DDPM implementation, comparing noise schedules and classifier-free guidance on MNIST.",
    thumbnail: ddpmPosterThumb,
    pdfUrl: "/my-website/assets/papers/ddpm-poster.pdf",
    tags: [
      "Deep Learning",
      "DDPMs",
      "Generative AI",
      "U-Net",
      "Diffusion Models",
    ],
    featured: false,
    abstract:
      "Visual summary of DDPMs, including mathematical background, scheduler comparison, and classifier-free guidance results on MNIST.",
    keyContributions: [
      "Complete DDPM implementation with U-Net architecture",
      "Systematic comparison of three noise schedulers: Linear, Cosine, Sigmoid",
      "Classifier-Free Guidance achieving FID of 0.464",
      "Comprehensive experimental validation and visualizations",
    ],
    technologies:
      "PyTorch, Python, U-Net, MNIST dataset, Adam optimizer, MSE loss",
    outcome:
      "Achieved state-of-the-art FID score of 0.464 on MNIST; presented as academic poster.",
  },
  {
    id: "object-detection-poster",
    title: "Smart Roads: Real-Time Pothole Detection (Poster)",
    type: "poster",
    category: "Computer Vision",
    date: "2024",
    course: "Deep Learning in Computer Vision (MSc)",
    description:
      "Poster presenting a real-time pothole detection system using CNNs and region proposal methods, with performance evaluation and ablation studies.",
    thumbnail: objectDetectionThumb,
    pdfUrl: "/my-website/assets/papers/pothole-detection-poster.pdf",
    tags: [
      "Computer Vision",
      "Object Detection",
      "CNNs",
      "Smart Roads",
      "Deep Learning",
    ],
    featured: false,
    abstract:
      "Overview of a real-time pothole detection pipeline, including CNN architecture, selective search, edge boxes, and classification accuracy.",
    keyContributions: [
      "Developed and evaluated CNN-based pothole detection system",
      "Implemented region proposal methods: Selective Search and Edge Boxes",
      "Ablation studies on data imbalance and parameter tuning",
      "Comprehensive performance metrics and real-world validation",
    ],
    technologies:
      "PyTorch, CNNs, region proposal algorithms, data augmentation",
    outcome:
      "Achieved high validation accuracy and robust detection in real-world scenarios; presented as academic poster.",
  },
  {
    id: "segmentation-poster",
    title:
      "Segmentation Perspectives: From Skin Lesions to Retinal Blood Vessels (Poster)",
    type: "poster",
    category: "Computer Vision",
    date: "2024",
    course: "Deep Learning in Computer Vision (MSc)",
    description:
      "Poster comparing segmentation approaches for medical images, including U-Net architectures, ablation studies, and weakly supervised methods.",
    thumbnail: segmentationPosterThumb,
    pdfUrl: "/my-website/assets/papers/medical-segmentation-poster.pdf",
    tags: [
      "Computer Vision",
      "Segmentation",
      "Medical Imaging",
      "U-Net",
      "Ablation Study",
    ],
    featured: false,
    abstract:
      "Visual summary of segmentation methods for skin lesions and retinal vessels, including datasets, architectures, metrics, and ablation studies.",
    keyContributions: [
      "Compared encoder-decoder and U-Net architectures for segmentation",
      "Ablation studies on retinal and skin lesion datasets",
      "Explored weakly supervised segmentation with clicks and random sampling",
      "Comprehensive performance metrics and visualizations",
    ],
    technologies:
      "PyTorch, U-Net, medical image datasets, ablation study frameworks",
    outcome:
      "Demonstrated effective segmentation across domains; presented as academic poster.",
  },
];
