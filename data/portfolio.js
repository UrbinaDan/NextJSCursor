export const caseStudies = [
  {
    title: 'Paper Theater AI',
    subtitle: 'AI Scene Understanding Pipeline',
    modelPath: '/NextJSCursor/models/RenderAnimationTest_1.glb',
    modelScale: 2,
    modelPosition: [0, 0, 0],
    summary:
      'A computer vision pipeline that transforms flat images into structured layered scenes for physical paper theater design.',
    metrics: ['Computer Vision', 'Depth Estimation', 'Physical Output'],
    problem:
      'A single image does not naturally contain clean physical layers. To create paper theater designs, the system needs to understand objects, depth, foreground, background, and scene structure.',
    solution:
      'I built a pipeline that combines segmentation, depth estimation, and layered scene reconstruction. The goal was to separate image elements into structured layers that could be used for physical design and fabrication planning.',
    technologies: ['Python', 'Computer Vision', 'Segmentation', 'Depth Estimation', 'AI Models'],
    result:
      'The system generated structured scene representations that support physical modeling and paper theater production.',
  },
  {
    title: 'AI Assistant System',
    subtitle: 'Real-Time LLM Assistant',
    summary:
      'A real-time assistant system using FastAPI, WebSockets, LLM responses, and retrieval-based context handling.',
    metrics: ['FastAPI', 'WebSockets', 'RAG'],
    problem:
      'Many AI assistants respond to prompts but do not keep useful context across different workflows like notes, tasks, and conversations.',
    solution:
      'I built a backend system with FastAPI and WebSockets for real-time communication, then added LLM-based response generation and retrieval-based context handling.',
    technologies: ['Python', 'FastAPI', 'WebSockets', 'LangChain', 'OpenAI API', 'RAG'],
    result:
      'The system became a foundation for a multi-mode assistant that can support conversation, notes, and task-based workflows.',
  },
  {
    title: 'Canvas QA Automation Tool',
    subtitle: 'AI-Assisted Course Quality Review',
    summary:
      'An automation tool for analyzing course content quality using APIs, rules, and AI-generated feedback.',
    metrics: ['Automation', 'APIs', 'EdTech'],
    problem:
      'Manual course quality review can be repetitive and inconsistent, especially when checking many pages, assignments, and instructional components.',
    solution:
      'I built an API-driven validation system that checks course content against quality rules and generates feedback for improvement.',
    technologies: ['Python', 'APIs', 'Automation', 'LLM Feedback', 'Rule-Based Validation'],
    result:
      'The tool reduced repetitive review work and created a more consistent way to identify course quality issues.',
  },
  {
    title: 'AI-Powered Stock Analysis Tool',
    subtitle: 'Financial Data Automation System',
    summary:
      'A backend system that automates financial data extraction and analysis using Python and FastAPI.',
    metrics: ['Python', 'FastAPI', 'Finance'],
    problem:
      'Stock evaluation requires gathering data from multiple sources, calculating financial metrics, and organizing information for decision-making.',
    solution:
      'I built a backend workflow that integrates financial data sources, extracts key metrics, and structures the data for analysis.',
    technologies: ['Python', 'FastAPI', 'Yahoo Finance', 'Morningstar', 'APIs', 'Financial Analysis'],
    result:
      'The system helped automate repetitive financial research steps and made stock analysis more structured and scalable.',
  },
  {
    title: 'Autonomous Feeding Robot',
    subtitle: 'Mechanical Engineering System Design',
    modelPath: '/NextJSCursor/models/EnsambleGeneral.glb',
    modelScale: 0.003,
    modelPosition: [0, -1.5, 0],
    modelRotation: [0, Math.PI / 2, 0],
    showModelDebug: true,
    summary:
      'A mobile robotic feeding system designed for automated livestock feeding across multiple locations.',
    metrics: ['Robotics', 'CAD Design', 'Automation'],
    problem:
      'Manual livestock feeding is repetitive, time-consuming, and difficult to optimize when feeding happens across multiple locations.',
    solution:
      'I designed a mobile robot with a mobility system, vertical lift mechanism, route-based operation, and controlled food distribution.',
    technologies: ['Fusion 360', 'Inventor', 'AutoCAD', 'Mechanical Design', 'Robotics', 'Automation'],
    result:
      'The project produced a complete engineering concept combining mobility, mechanical lifting, and controlled distribution.',
  },
];
