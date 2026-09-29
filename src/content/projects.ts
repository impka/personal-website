import type Project from "@/types/project";

const projects: Project[] = [
  {
    id: "uav-detection",
    featured: true,
    title: "UAV Detection Paper",
    year: 2025,
    description:
      "A research paper on detecting drones from their radar signatures. A ResNet18, fine-tuned from ImageNet weights, classifies micro-Doppler spectrograms from the Open Radar Dataset, which has only 50 UAV tracks out of 350. To make up for the small, unbalanced dataset, the model is pretrained on 5,000 synthetic radar samples generated with RadarSimPy and trained with UAV augmentation and focal loss, raising the F1 score from 40.2% to 52.77%.",
    stack: ["Python", "PyTorch", "ResNet18", "RadarSimPy"],
    image: {
      src: "/project_images/uav-pipeline.webp",
      width: 1030,
      height: 630,
      alt: "Pipeline diagram from the paper: a ResNet18 pretrained on synthetic radar data is trained on the Open Radar Dataset over 5 folds, then tested",
      fit: "contain",
    },
    links: [{ label: "Read the paper", href: "/UAV_paper.pdf" }],
  },
  {
    id: "espresso-compiler",
    featured: true,
    title: "Espresso Compiler",
    year: 2026,
    description:
      "A six-phase compiler for Espresso, a subset of Java, built for UNLV's compilers course. A JFlex scanner and CUP parser build the syntax tree, then separate passes resolve names, check types and enforce access modifiers. The final phase generates JVM assembly (Jasmin) for expressions, control flow and method calls.",
    stack: ["Java", "JFlex", "CUP", "Jasmin", "JVM bytecode"],
    links: [],
    note: "Course project, so the code isn't public.",
  },
  {
    id: "irl-queues",
    featured: true,
    title: "IRL Queues",
    year: 2026,
    description:
      "A REST API for organizing local meetups, in progress. People post meetups with a location, RSVP, and discuss them in threaded comments, and a PostGIS radius query finds meetups nearby. Accounts use JWT auth with Argon2-hashed passwords, only authors can edit their posts and comments, and the whole stack runs in Docker Compose.",
    stack: ["TypeScript", "NestJS", "Prisma", "PostgreSQL", "PostGIS", "Docker"],
    links: [],
    note: "In progress. The repo is private for now.",
  },
  {
    id: "personal-website",
    featured: true,
    title: "Personal Website",
    year: 2025,
    description:
      "The site you're on: a statically exported Next.js site. A 3D light bulb built with React Three Fiber switches the whole site between light and dark. Blog posts are Markdown files rendered at build time, and every push to main deploys to GitHub Pages.",
    stack: ["Next.js", "React Three Fiber", "Tailwind CSS", "Framer Motion"],
    image: {
      src: "/project_images/guy-reading.jpeg",
      width: 1080,
      height: 1080,
      alt: "A person reading a book that is on fire",
    },
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/impka/personal-website",
      },
    ],
  },
  // not featured: Blog API and Waldo are Odin Project course assignments (IRL Queues shows the
  // same skills better), and Mine NN is covered better by the UAV paper
  {
    id: "blog-api",
    featured: false,
    title: "Blog API",
    year: 2025,
    description:
      "Create, read, update and delete blog posts through a RESTful Express API. Posts are stored in a SQL database through Prisma, and writes are protected with JWT auth tokens issued by Passport.js. Next up: a frontend overhaul and a move from JWT to OAuth.",
    stack: ["Express", "TypeScript", "React", "Passport.js", "Prisma"],
    image: {
      src: "/project_images/api_rest.png",
      width: 1155,
      height: 656,
      alt: "Blue cloud logo reading API {REST}",
    },
    links: [
      { label: "View on GitHub", href: "https://github.com/impka/blog-api" },
    ],
  },
  {
    id: "waldo",
    featured: false,
    title: "Where's Waldo Website",
    year: 2025,
    description:
      "Find Waldo in the browser. The React client runs the game and page routing with React Router. An Express server backed by Prisma stores the game data, and Multer handles image uploads.",
    stack: ["React", "React Router", "Express", "Prisma", "Multer"],
    image: {
      src: "/project_images/waldo.png",
      width: 630,
      height: 420,
      alt: "Cartoon of Waldo waving in his red and white striped shirt",
    },
    links: [{ label: "View on GitHub", href: "https://github.com/impka/waldo" }],
  },
  {
    id: "mine-nn",
    featured: false,
    title: "Mine Neural Network",
    year: 2025,
    description:
      "Classifies landmine types from the UCI Land Mines dataset, which pairs sensor voltage and height readings with soil type. The model is evaluated with 10-fold cross-validation, and the repo includes the confusion matrix and training-history plots.",
    stack: ["Python", "PyTorch"],
    image: {
      src: "/project_images/landmine.jpeg",
      width: 277,
      height: 182,
      alt: "A round metal landmine partly buried in dry soil",
    },
    links: [
      { label: "View on GitHub", href: "https://github.com/impka/Mine_NN" },
    ],
  },
];

export default projects;
