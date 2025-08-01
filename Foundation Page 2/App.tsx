import { useState, useEffect } from "react";
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Progress } from "./components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Separator } from "./components/ui/separator";
import { Lock, CheckCircle, Play, ArrowLeft, ArrowRight, BookOpen, Users, Code, Clock, Target, FileText, HelpCircle, Award, Star, Download, Trophy } from "lucide-react";

type ModuleStatus = 'locked' | 'unlocked' | 'completed';
type CourseStatus = 'locked' | 'unlocked' | 'completed';
type ViewState = 'landing' | 'modules' | 'module-content';

interface LessonContent {
  title: string;
  type: 'reading' | 'quiz' | 'exercise';
  duration: string;
  content: string;
  completed: boolean;
}

interface Module {
  id: string;
  title: string;
  status: ModuleStatus;
  content: {
    description: string;
    lessons: LessonContent[];
    duration: string;
    objectives: string[];
    prerequisites: string[];
    keyTakeaways: string[];
    resources: string[];
  };
}

interface Topic {
  id: string;
  title: string;
  color: string;
  bgColor: string;
  status: CourseStatus;
  modules: Module[];
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [currentModule, setCurrentModule] = useState<{topicId: string, moduleId: string} | null>(null);
  const [moduleProgress, setModuleProgress] = useState<number>(0);
  const [showCompletionOptions, setShowCompletionOptions] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [currentTab, setCurrentTab] = useState<string>('overview');
  const [showCourseCompletionPopup, setShowCourseCompletionPopup] = useState(false);
  
  const [topics, setTopics] = useState<Topic[]>([
    {
      id: 'functional',
      title: 'Functional',
      color: 'bg-blue-500',
      bgColor: 'bg-blue-100',
      status: 'unlocked',
      modules: [
        { 
          id: 'func-1', 
          title: 'Module 1: Core Concepts', 
          status: 'unlocked',
          content: {
            description: 'Master the fundamental principles of functional programming and problem-solving. This module introduces you to the core concepts that form the foundation of functional thinking and practical application.',
            lessons: [
              {
                title: 'Introduction to Functional Programming',
                type: 'reading',
                duration: '12 min',
                content: 'Learn the basic principles of functional programming including immutability, pure functions, and declarative programming. Understand how functional programming differs from imperative programming and its key benefits. This comprehensive reading covers the core concepts that will help you understand how to write more maintainable and predictable code.',
                completed: false
              },
              {
                title: 'Pure Functions and Side Effects',
                type: 'reading',
                duration: '8 min',
                content: 'Dive deep into pure functions - functions that always return the same output for the same input and have no side effects. Learn to identify and eliminate side effects in your code. This reading material provides detailed examples and practical techniques for writing pure functions.',
                completed: false
              },
              {
                title: 'Immutability and Data Structures',
                type: 'reading',
                duration: '15 min',
                content: 'Explore immutable data structures and why they are crucial in functional programming. Learn techniques for working with immutable data and avoiding common pitfalls. This comprehensive guide covers various immutable data structures and their practical applications.',
                completed: false
              },
              {
                title: 'Practical Exercise: Function Composition',
                type: 'exercise',
                duration: '20 min',
                content: 'Practice composing functions to solve complex problems. Work through hands-on exercises that demonstrate the power of function composition.',
                completed: false
              }
            ],
            duration: '55 minutes',
            objectives: [
              'Understand the core principles of functional programming',
              'Write pure functions and avoid side effects',
              'Work effectively with immutable data structures',
              'Compose functions to solve complex problems'
            ],
            prerequisites: [
              'Basic programming knowledge',
              'Understanding of variables and functions'
            ],
            keyTakeaways: [
              'Functional programming emphasizes immutability and pure functions',
              'Side effects should be minimized and controlled',
              'Function composition is a powerful problem-solving technique'
            ],
            resources: [
              'Functional Programming Fundamentals Guide',
              'Pure Functions Cheat Sheet',
              'Immutability Best Practices'
            ]
          }
        },
        { 
          id: 'func-2', 
          title: 'Module 2: Advanced Patterns', 
          status: 'locked',
          content: {
            description: 'Explore advanced functional programming patterns and techniques. Learn about higher-order functions, recursion, and advanced composition patterns.',
            lessons: [
              {
                title: 'Higher-Order Functions',
                type: 'reading',
                duration: '18 min',
                content: 'Master higher-order functions - functions that take other functions as parameters or return functions. Learn about map, filter, reduce, and other essential higher-order functions. This detailed reading covers practical examples and best practices for using higher-order functions effectively.',
                completed: false
              },
              {
                title: 'Recursion and Tail Optimization',
                type: 'reading',
                duration: '12 min',
                content: 'Understand recursion as a fundamental functional programming technique. Learn about tail recursion and optimization strategies.',
                completed: false
              },
              {
                title: 'Currying and Partial Application',
                type: 'reading',
                duration: '14 min',
                content: 'Explore currying and partial application techniques. Learn how to transform functions and create more flexible and reusable code. This comprehensive reading provides step-by-step examples and practical use cases.',
                completed: false
              },
              {
                title: 'Advanced Patterns Quiz',
                type: 'quiz',
                duration: '10 min',
                content: 'Test your understanding of advanced functional programming patterns with this comprehensive quiz.',
                completed: false
              }
            ],
            duration: '54 minutes',
            objectives: [
              'Master higher-order functions and their applications',
              'Implement recursive solutions effectively',
              'Apply currying and partial application techniques',
              'Recognize and implement advanced functional patterns'
            ],
            prerequisites: [
              'Completion of Module 1: Core Concepts',
              'Understanding of basic functional programming principles'
            ],
            keyTakeaways: [
              'Higher-order functions enable powerful abstractions',
              'Recursion is often more elegant than iteration',
              'Currying makes functions more flexible and reusable'
            ],
            resources: [
              'Higher-Order Functions Reference',
              'Recursion Patterns Guide',
              'Currying Examples and Exercises'
            ]
          }
        },
        { 
          id: 'func-3', 
          title: 'Module 3: Real-World Applications', 
          status: 'locked',
          content: {
            description: 'Apply functional programming concepts to real-world scenarios. Learn how to build robust, maintainable applications using functional principles.',
            lessons: [
              {
                title: 'Building Functional Applications',
                type: 'reading',
                duration: '25 min',
                content: 'Learn how to structure and build complete applications using functional programming principles. Explore architectural patterns and best practices. This comprehensive reading covers real-world examples and practical implementation strategies.',
                completed: false
              },
              {
                title: 'Error Handling in Functional Programming',
                type: 'reading',
                duration: '15 min',
                content: 'Master functional approaches to error handling including Maybe, Either, and other monadic patterns for robust error management.',
                completed: false
              },
              {
                title: 'Testing Functional Code',
                type: 'reading',
                duration: '12 min',
                content: 'Learn strategies for testing functional code. Understand how pure functions make testing easier and more reliable. This reading covers testing frameworks and best practices specifically for functional programming.',
                completed: false
              },
              {
                title: 'Final Project: Functional Calculator',
                type: 'exercise',
                duration: '30 min',
                content: 'Build a complete functional calculator application that demonstrates all the concepts learned throughout the course.',
                completed: false
              }
            ],
            duration: '82 minutes',
            objectives: [
              'Build complete functional applications',
              'Implement robust error handling patterns',
              'Write comprehensive tests for functional code',
              'Apply functional principles to real-world problems'
            ],
            prerequisites: [
              'Completion of Module 2: Advanced Patterns',
              'Understanding of advanced functional concepts'
            ],
            keyTakeaways: [
              'Functional programming scales well to large applications',
              'Error handling can be elegant and type-safe',
              'Testing functional code is straightforward and reliable'
            ],
            resources: [
              'Functional Architecture Guide',
              'Error Handling Patterns',
              'Testing Functional Code Best Practices'
            ]
          }
        }
      ]
    },
    {
      id: 'behaviour',
      title: 'Behaviour',
      color: 'bg-green-500',
      bgColor: 'bg-green-100',
      status: 'locked',
      modules: [
        { 
          id: 'behv-1', 
          title: 'Module 1: Communication Mastery', 
          status: 'unlocked',
          content: {
            description: 'Develop exceptional communication skills for professional success. Learn verbal, non-verbal, and written communication techniques that will enhance your career prospects.',
            lessons: [
              {
                title: 'Foundations of Effective Communication',
                type: 'reading',
                duration: '16 min',
                content: 'Understand the communication process, barriers to effective communication, and the importance of clarity, conciseness, and empathy in all interactions. This comprehensive reading explores the fundamentals of professional communication.',
                completed: false
              },
              {
                title: 'Active Listening Techniques',
                type: 'reading',
                duration: '10 min',
                content: 'Master the art of active listening including techniques for showing engagement, asking clarifying questions, and providing meaningful feedback.',
                completed: false
              },
              {
                title: 'Professional Writing Skills',
                type: 'reading',
                duration: '14 min',
                content: 'Learn to write clear, professional emails, reports, and documents. Understand tone, structure, and formatting for different types of business communication. This detailed reading covers practical writing techniques and examples.',
                completed: false
              },
              {
                title: 'Communication Skills Assessment',
                type: 'quiz',
                duration: '15 min',
                content: 'Evaluate your communication skills and identify areas for improvement through interactive scenarios and self-assessment exercises.',
                completed: false
              }
            ],
            duration: '55 minutes',
            objectives: [
              'Communicate clearly and effectively in all situations',
              'Practice active listening and empathetic response',
              'Write professional business communications',
              'Adapt communication style to different audiences'
            ],
            prerequisites: [
              'Basic language proficiency',
              'Willingness to practice and receive feedback'
            ],
            keyTakeaways: [
              'Clear communication prevents misunderstandings',
              'Active listening builds stronger relationships',
              'Written communication requires structure and clarity'
            ],
            resources: [
              'Communication Best Practices Guide',
              'Active Listening Checklist',
              'Professional Writing Templates'
            ]
          }
        },
        { 
          id: 'behv-2', 
          title: 'Module 2: Team Collaboration', 
          status: 'locked',
          content: {
            description: 'Excel in team environments through effective collaboration, conflict resolution, and leadership skills. Learn to work productively with diverse teams.',
            lessons: [
              {
                title: 'Understanding Team Dynamics',
                type: 'reading',
                duration: '20 min',
                content: 'Explore how teams form, develop, and perform. Learn about different team roles, personality types, and how to contribute effectively to team success. This comprehensive reading covers team development theories and practical applications.',
                completed: false
              },
              {
                title: 'Conflict Resolution Strategies',
                type: 'reading',
                duration: '12 min',
                content: 'Master techniques for identifying, addressing, and resolving conflicts constructively. Learn mediation skills and how to turn conflicts into opportunities.',
                completed: false
              },
              {
                title: 'Collaborative Problem Solving',
                type: 'reading',
                duration: '18 min',
                content: 'Learn structured approaches to solving problems as a team. Explore brainstorming techniques, decision-making processes, and consensus building. This reading provides practical frameworks and tools for team collaboration.',
                completed: false
              },
              {
                title: 'Team Collaboration Simulation',
                type: 'exercise',
                duration: '25 min',
                content: 'Practice team collaboration skills through realistic workplace scenarios and role-playing exercises.',
                completed: false
              }
            ],
            duration: '75 minutes',
            objectives: [
              'Understand and navigate team dynamics effectively',
              'Resolve conflicts constructively and professionally',
              'Contribute to collaborative problem-solving processes',
              'Build consensus and support team decisions'
            ],
            prerequisites: [
              'Completion of Module 1: Communication Mastery',
              'Basic interpersonal skills'
            ],
            keyTakeaways: [
              'Diverse teams are more creative and effective',
              'Conflicts can be opportunities for growth',
              'Collaboration requires trust and mutual respect'
            ],
            resources: [
              'Team Dynamics Assessment Tool',
              'Conflict Resolution Flowchart',
              'Collaborative Problem-Solving Framework'
            ]
          }
        },
        { 
          id: 'behv-3', 
          title: 'Module 3: Leadership Excellence', 
          status: 'locked',
          content: {
            description: 'Develop leadership qualities that inspire and motivate others. Learn different leadership styles, decision-making techniques, and how to drive positive change.',
            lessons: [
              {
                title: 'Leadership Styles and Adaptability',
                type: 'reading',
                duration: '22 min',
                content: 'Explore different leadership styles including transformational, transactional, and servant leadership. Learn when and how to adapt your style to different situations. This comprehensive reading covers leadership theories and practical applications.',
                completed: false
              },
              {
                title: 'Decision Making and Problem Solving',
                type: 'reading',
                duration: '15 min',
                content: 'Master systematic approaches to decision-making including data analysis, stakeholder consideration, and risk assessment.',
                completed: false
              },
              {
                title: 'Motivating and Inspiring Others',
                type: 'reading',
                duration: '18 min',
                content: 'Learn techniques for motivating team members, recognizing achievements, and creating an environment where people can thrive. This reading provides practical strategies for inspiring others.',
                completed: false
              },
              {
                title: 'Leadership Challenge Project',
                type: 'exercise',
                duration: '35 min',
                content: 'Apply leadership principles to a complex business scenario. Develop and present a leadership action plan.',
                completed: false
              }
            ],
            duration: '90 minutes',
            objectives: [
              'Develop and adapt leadership style to different situations',
              'Make effective decisions using systematic approaches',
              'Motivate and inspire team members effectively',
              'Lead organizational change and innovation'
            ],
            prerequisites: [
              'Completion of Module 2: Team Collaboration',
              'Understanding of team dynamics and communication'
            ],
            keyTakeaways: [
              'Great leaders adapt their style to the situation',
              'Decision-making is both art and science',
              'Motivation comes from understanding what drives people'
            ],
            resources: [
              'Leadership Style Assessment',
              'Decision-Making Framework',
              'Motivation Strategies Toolkit'
            ]
          }
        }
      ]
    },
    {
      id: 'technical',
      title: 'Technical',
      color: 'bg-purple-500',
      bgColor: 'bg-purple-100',
      status: 'locked',
      modules: [
        { 
          id: 'tech-1', 
          title: 'Module 1: Technical Foundations', 
          status: 'unlocked',
          content: {
            description: 'Build a solid foundation in technical concepts, methodologies, and industry standards. Essential knowledge for any technical professional.',
            lessons: [
              {
                title: 'Technical Fundamentals Overview',
                type: 'reading',
                duration: '18 min',
                content: 'Comprehensive overview of technical concepts including systems thinking, architecture principles, and technical documentation standards. This reading provides a thorough foundation for technical professionals.',
                completed: false
              },
              {
                title: 'Industry Standards and Best Practices',
                type: 'reading',
                duration: '14 min',
                content: 'Learn about industry standards, compliance requirements, and best practices that ensure quality and reliability in technical work.',
                completed: false
              },
              {
                title: 'Technical Documentation and Communication',
                type: 'reading',
                duration: '12 min',
                content: 'Master the art of technical writing including API documentation, system specifications, and user guides. This reading covers effective technical communication strategies.',
                completed: false
              },
              {
                title: 'Foundations Knowledge Check',
                type: 'quiz',
                duration: '10 min',
                content: 'Test your understanding of technical foundations with questions covering key concepts, standards, and practices.',
                completed: false
              }
            ],
            duration: '54 minutes',
            objectives: [
              'Understand core technical concepts and principles',
              'Apply industry standards and best practices',
              'Create clear technical documentation',
              'Communicate technical concepts effectively'
            ],
            prerequisites: [
              'Basic technical background',
              'Familiarity with computer systems'
            ],
            keyTakeaways: [
              'Technical foundations are crucial for career growth',
              'Standards ensure quality and consistency',
              'Good documentation is essential for technical success'
            ],
            resources: [
              'Technical Standards Reference',
              'Documentation Templates',
              'Best Practices Checklist'
            ]
          }
        },
        { 
          id: 'tech-2', 
          title: 'Module 2: Tools and Technologies', 
          status: 'locked',
          content: {
            description: 'Master essential tools and technologies used in modern technical environments. Learn automation, efficiency techniques, and integration strategies.',
            lessons: [
              {
                title: 'Essential Development Tools',
                type: 'reading',
                duration: '24 min',
                content: 'Explore essential development tools including IDEs, version control systems, debugging tools, and productivity enhancers. This comprehensive reading covers modern development toolchains.',
                completed: false
              },
              {
                title: 'Automation and Scripting',
                type: 'reading',
                duration: '16 min',
                content: 'Learn automation techniques and scripting languages that can significantly improve productivity and reduce errors.',
                completed: false
              },
              {
                title: 'Integration and API Development',
                type: 'reading',
                duration: '20 min',
                content: 'Understand how to integrate different systems and services. Learn API design principles and implementation strategies. This reading covers modern integration patterns and best practices.',
                completed: false
              },
              {
                title: 'Tools Mastery Exercise',
                type: 'exercise',
                duration: '30 min',
                content: 'Hands-on practice with real tools and technologies. Build a small project that demonstrates tool proficiency.',
                completed: false
              }
            ],
            duration: '90 minutes',
            objectives: [
              'Master essential development and productivity tools',
              'Implement automation to improve efficiency',
              'Design and build API integrations',
              'Troubleshoot and optimize technical solutions'
            ],
            prerequisites: [
              'Completion of Module 1: Technical Foundations',
              'Basic programming knowledge'
            ],
            keyTakeaways: [
              'The right tools dramatically improve productivity',
              'Automation reduces errors and saves time',
              'API integration is essential in modern systems'
            ],
            resources: [
              'Tools and Technologies Guide',
              'Automation Scripts Library',
              'API Design Best Practices'
            ]
          }
        },
        { 
          id: 'tech-3', 
          title: 'Module 3: Advanced Practices', 
          status: 'locked',
          content: {
            description: 'Apply advanced technical practices including code quality, security, performance optimization, and continuous improvement methodologies.',
            lessons: [
              {
                title: 'Code Quality and Review Practices',
                type: 'reading',
                duration: '28 min',
                content: 'Learn advanced code quality techniques including code reviews, static analysis, testing strategies, and refactoring practices. This comprehensive reading covers industry-standard quality assurance methods.',
                completed: false
              },
              {
                title: 'Security and Performance Optimization',
                type: 'reading',
                duration: '20 min',
                content: 'Master security best practices and performance optimization techniques. Learn to identify and resolve bottlenecks.',
                completed: false
              },
              {
                title: 'Continuous Integration and Deployment',
                type: 'reading',
                duration: '18 min',
                content: 'Implement CI/CD pipelines and automated testing. Learn about deployment strategies and monitoring practices. This reading covers modern DevOps practices and tools.',
                completed: false
              },
              {
                title: 'Capstone Technical Project',
                type: 'exercise',
                duration: '45 min',
                content: 'Complete a comprehensive technical project that demonstrates mastery of all advanced practices covered in the course.',
                completed: false
              }
            ],
            duration: '111 minutes',
            objectives: [
              'Implement advanced code quality practices',
              'Apply security and performance optimization techniques',
              'Set up continuous integration and deployment',
              'Lead technical improvement initiatives'
            ],
            prerequisites: [
              'Completion of Module 2: Tools and Technologies',
              'Experience with development processes'
            ],
            keyTakeaways: [
              'Quality code is maintainable and secure',
              'Performance optimization requires systematic approach',
              'CI/CD enables faster and more reliable releases'
            ],
            resources: [
              'Code Quality Standards',
              'Security Checklist',
              'Performance Optimization Guide'
            ]
          }
        }
      ]
    }
  ]);

  const handleStartCourse = () => {
    setCurrentView('modules');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleBackToModules = () => {
    setCurrentView('modules');
    setCurrentModule(null);
    setModuleProgress(0);
    setShowCompletionOptions(false);
    setCurrentTab('overview');
  };

  const handleStartModule = (topicId: string, moduleId: string) => {
    setCurrentModule({ topicId, moduleId });
    setCurrentView('module-content');
    setModuleProgress(0);
    setShowCompletionOptions(false);
    setCurrentTab('overview');
  };

  const checkOverallCompletion = () => {
    const allCoursesCompleted = topics.every(topic => 
      topic.modules.every(m => m.status === 'completed')
    );
    
    if (allCoursesCompleted) {
      setShowCourseCompletionPopup(true);
    }
  };

  const handleModuleComplete = () => {
    setModuleProgress(100);
    setShowCompletionOptions(true);
    
    if (currentModule) {
      setTopics(prevTopics => {
        const updatedTopics = prevTopics.map(topic => {
          if (topic.id !== currentModule.topicId) return topic;
          
          const updatedModules = topic.modules.map((module, index) => {
            if (module.id === currentModule.moduleId) {
              return { ...module, status: 'completed' as ModuleStatus };
            }
            
            // Unlock next module if current module is completed
            if (index > 0 && topic.modules[index - 1].id === currentModule.moduleId) {
              return { ...module, status: 'unlocked' as ModuleStatus };
            }
            
            return module;
          });
          
          return { ...topic, modules: updatedModules };
        });

        // Check if all modules in current topic are completed
        const currentTopic = updatedTopics.find(t => t.id === currentModule.topicId);
        if (currentTopic && currentTopic.modules.every(m => m.status === 'completed')) {
          // Mark current course as completed and unlock next course
          const finalUpdatedTopics = updatedTopics.map((topic, index) => {
            if (topic.id === currentModule.topicId) {
              return { ...topic, status: 'completed' as CourseStatus };
            }
            // Unlock next course
            const currentIndex = updatedTopics.findIndex(t => t.id === currentModule.topicId);
            if (index === currentIndex + 1 && topic.status === 'locked') {
              return { ...topic, status: 'unlocked' as CourseStatus };
            }
            return topic;
          });

          return finalUpdatedTopics;
        }
        
        return updatedTopics;
      });
    }
  };

  // Effect to handle course completion and redirection
  useEffect(() => {
    if (currentModule && showCompletionOptions) {
      const currentTopic = topics.find(t => t.id === currentModule.topicId);
      if (currentTopic && currentTopic.modules.every(m => m.status === 'completed')) {
        // Check overall completion
        checkOverallCompletion();
        
        // Auto-redirect to next course after 3 seconds if there is one
        const redirectTimeout = setTimeout(() => {
          const currentIndex = topics.findIndex(t => t.id === currentModule.topicId);
          const nextTopic = topics[currentIndex + 1];
          
          if (nextTopic && nextTopic.status === 'unlocked') {
            // Find first unlocked module in next course
            const firstUnlockedModule = nextTopic.modules.find(m => m.status === 'unlocked');
            if (firstUnlockedModule) {
              handleStartModule(nextTopic.id, firstUnlockedModule.id);
            }
          }
        }, 3000);

        return () => clearTimeout(redirectTimeout);
      } else {
        // Auto-redirect to next module after 3 seconds (within same course)
        const redirectTimeout = setTimeout(() => {
          if (currentTopic) {
            const currentModuleIndex = currentTopic.modules.findIndex(m => m.id === currentModule.moduleId);
            const nextModule = currentTopic.modules[currentModuleIndex + 1];
            
            if (nextModule && nextModule.status === 'unlocked') {
              handleStartModule(currentModule.topicId, nextModule.id);
            }
          }
        }, 3000);

        return () => clearTimeout(redirectTimeout);
      }
    }
  }, [topics, currentModule, showCompletionOptions]);

  const handleProgressUpdate = () => {
    const tabs = ['overview', 'lessons', 'resources', 'progress'];
    const currentIndex = tabs.indexOf(currentTab);
    const nextIndex = (currentIndex + 1) % tabs.length;
    const nextTab = tabs[nextIndex];
    
    setCurrentTab(nextTab);
    
    const newProgress = Math.min(moduleProgress + 25, 75);
    setModuleProgress(newProgress);
  };

  const handleNextModule = () => {
    if (!currentModule) return;
    
    const currentTopic = topics.find(t => t.id === currentModule.topicId);
    if (!currentTopic) return;
    
    const currentModuleIndex = currentTopic.modules.findIndex(m => m.id === currentModule.moduleId);
    const nextModule = currentTopic.modules[currentModuleIndex + 1];
    
    if (nextModule && nextModule.status === 'unlocked') {
      handleStartModule(currentModule.topicId, nextModule.id);
    }
  };

  const handleLessonComplete = (lessonTitle: string) => {
    setCompletedLessons(prev => new Set([...prev, lessonTitle]));
    
    if (currentModule) {
      const moduleData = getCurrentModuleData();
      if (moduleData) {
        const completedCount = moduleData.module.content.lessons.filter(lesson => 
          completedLessons.has(lesson.title) || lesson.title === lessonTitle
        ).length;
        const totalLessons = moduleData.module.content.lessons.length;
        const newProgress = Math.round((completedCount / totalLessons) * 75);
        setModuleProgress(newProgress);
      }
    }
  };

  const getCurrentModuleData = () => {
    if (!currentModule) return null;
    const topic = topics.find(t => t.id === currentModule.topicId);
    if (!topic) return null;
    const module = topic.modules.find(m => m.id === currentModule.moduleId);
    return { topic, module };
  };

  const getTopicIcon = (topicId: string) => {
    switch (topicId) {
      case 'functional': return <BookOpen className="w-5 h-5" />;
      case 'behaviour': return <Users className="w-5 h-5" />;
      case 'technical': return <Code className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const getModuleIcon = (status: ModuleStatus) => {
    switch (status) {
      case 'locked':
        return <Lock className="w-4 h-4 text-gray-400" />;
      case 'unlocked':
        return <Play className="w-4 h-4 text-gray-600" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
    }
  };

  const getModuleButtonStyle = (status: ModuleStatus) => {
    switch (status) {
      case 'locked':
        return "bg-gray-100 text-gray-400 cursor-not-allowed";
      case 'unlocked':
        return "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200";
      case 'completed':
        return "bg-green-50 text-green-700 border border-green-200";
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'reading': return <FileText className="w-4 h-4" />;
      case 'quiz': return <HelpCircle className="w-4 h-4" />;
      case 'exercise': return <Code className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getNextModuleInfo = () => {
    if (!currentModule) return null;
    
    const currentTopic = topics.find(t => t.id === currentModule.topicId);
    if (!currentTopic) return null;
    
    const currentModuleIndex = currentTopic.modules.findIndex(m => m.id === currentModule.moduleId);
    const nextModule = currentTopic.modules[currentModuleIndex + 1];
    
    return nextModule;
  };

  // Course Completion Certificate Popup
  const CourseCompletionPopup = () => {
    if (!showCourseCompletionPopup) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-2xl max-w-2xl w-full p-8 text-center border-4 border-orange-300 relative overflow-hidden">
          {/* Certificate Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-repeat opacity-20" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20h2v2H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2z'/%3E%3C/g%3E%3C/svg%3E")`
            }}></div>
          </div>
          
          {/* Certificate Content */}
          <div className="relative z-10">
            <div className="mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Trophy className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl text-gray-800 mb-2">Certificate of Completion</h1>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-4"></div>
              <p className="text-lg text-gray-600">This is to certify that you have successfully completed</p>
            </div>

            <div className="bg-white rounded-lg p-6 mb-6 shadow-inner border border-orange-200">
              <h2 className="text-2xl text-orange-800 mb-4">Foundation Course Program</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                  <CheckCircle className="w-5 h-5 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-orange-800">Functional Programming</h3>
                  <p className="text-orange-600 text-xs">3 Modules Completed</p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                  <CheckCircle className="w-5 h-5 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-orange-800">Behavioral Skills</h3>
                  <p className="text-orange-600 text-xs">3 Modules Completed</p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                  <CheckCircle className="w-5 h-5 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-orange-800">Technical Expertise</h3>
                  <p className="text-orange-600 text-xs">3 Modules Completed</p>
                </div>
              </div>
            </div>

            <div className="text-center mb-6">
              <p className="text-gray-600 mb-2">Completion Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="text-gray-600 text-sm">Certificate ID: FC-{Date.now().toString().slice(-8).toUpperCase()}</p>
            </div>

            <div className="border-t border-orange-300 pt-6">
              <div className="flex justify-center items-center gap-8 mb-6">
                <div className="text-center">
                  <div className="w-16 h-1 bg-orange-600 mb-2"></div>
                  <p className="text-xs text-gray-600">Program Director</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-1 bg-orange-600 mb-2"></div>
                  <p className="text-xs text-gray-600">Academic Coordinator</p>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={() => setShowCourseCompletionPopup(false)}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 shadow-lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Certificate
                </Button>
                <Button 
                  onClick={() => {
                    setShowCourseCompletionPopup(false);
                    setCurrentView('landing');
                  }}
                  variant="outline" 
                  className="w-full py-3 border-orange-300 text-orange-700 hover:bg-orange-50"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Landing Page
  if (currentView === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg border border-gray-200 mb-8">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              <h1 className="text-gray-800 text-xl">Foundation Course</h1>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Master essential skills across functional, behavioral, and technical domains. 
              Build a strong foundation for your professional success.
            </p>
          </div>

          {/* Course Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
            <Card className="p-4 bg-white border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Modules</p>
                  <p className="text-lg text-gray-800">9</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-white border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Duration</p>
                  <p className="text-lg text-gray-800">12+ Hours</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-white border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Skill Level</p>
                  <p className="text-lg text-gray-800">Beginner</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-white border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Certificate</p>
                  <p className="text-lg text-gray-800">Included</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {topics.map((topic) => (
              <Card key={topic.id} className={`p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                topic.status === 'locked' ? 'opacity-60 bg-gray-50' : 'bg-white'
              }`}>
                <div className="text-center">
                  <div className={`w-20 h-20 ${topic.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 shadow-md relative`}>
                    <div className={`w-10 h-10 ${topic.color} rounded-full flex items-center justify-center`}>
                      {topic.status === 'locked' ? (
                        <Lock className="w-6 h-6 text-gray-400" />
                      ) : topic.status === 'completed' ? (
                        <CheckCircle className="w-6 h-6 text-white" />
                      ) : (
                        getTopicIcon(topic.id)
                      )}
                    </div>
                  </div>
                  <h2 className="text-gray-800 text-xl mb-4">{topic.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {topic.id === 'functional' && 'Master functional programming concepts, pure functions, and advanced patterns for robust code architecture.'}
                    {topic.id === 'behaviour' && 'Develop essential soft skills including communication, teamwork, and leadership for career success.'}
                    {topic.id === 'technical' && 'Build technical expertise with modern tools, best practices, and advanced development methodologies.'}
                  </p>
                  <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {topic.modules.length} Modules
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {topic.id === 'functional' ? '3-4 hrs' : topic.id === 'behaviour' ? '3-4 hrs' : '4-5 hrs'}
                    </span>
                  </div>
                  {topic.status === 'locked' && (
                    <Badge variant="outline" className="text-xs text-gray-500">
                      Complete previous course to unlock
                    </Badge>
                  )}
                  {topic.status === 'completed' && (
                    <Badge className="bg-green-100 text-green-700 text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Completed
                    </Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Features Section */}
          <Card className="p-8 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 shadow-lg mb-10">
            <div className="text-center mb-6">
              <h3 className="text-xl text-gray-800 mb-2">What You'll Get</h3>
              <p className="text-gray-600">Comprehensive learning experience with practical applications</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="text-gray-800 mb-2">Reading Materials</h4>
                <p className="text-sm text-gray-600">Comprehensive reading content with expert knowledge</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Code className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="text-gray-800 mb-2">Hands-on Exercises</h4>
                <p className="text-sm text-gray-600">Practical exercises and real-world projects</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="text-gray-800 mb-2">Certification</h4>
                <p className="text-sm text-gray-600">Professional certificate upon completion</p>
              </div>
            </div>
          </Card>

          {/* Action Button */}
          <div className="text-center">
            <Button 
              onClick={handleStartCourse}
              className="bg-orange-500 hover:bg-orange-600 text-white px-16 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Foundation Course
            </Button>
            <p className="text-gray-500 text-sm mt-4">
              Complete all sections to receive your professional certification
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Module Content Page
  if (currentView === 'module-content') {
    const moduleData = getCurrentModuleData();
    if (!moduleData) return null;
    
    const { topic, module } = moduleData;
    const nextModule = getNextModuleInfo();
    const completedLessonsCount = module.content.lessons.filter(lesson => 
      completedLessons.has(lesson.title)
    ).length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <CourseCompletionPopup />
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Button 
              onClick={handleBackToModules}
              className="text-gray-600 hover:text-gray-800 bg-white hover:bg-gray-50 px-6 py-3 rounded-lg border border-gray-200 shadow-sm mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Modules
            </Button>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-4 shadow-lg border border-gray-200 mb-6">
                <div className={`w-12 h-12 ${topic.bgColor} rounded-full flex items-center justify-center shadow-md`}>
                  {getTopicIcon(topic.id)}
                </div>
                <div className="text-left">
                  <h1 className="text-gray-800 text-xl">{module.title}</h1>
                  <p className="text-gray-500 text-sm">{topic.title} Track</p>
                </div>
                <Badge className={`${topic.color} text-white px-3 py-1`}>
                  {completedLessonsCount} / {module.content.lessons.length} Lessons
                </Badge>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-600">Module Progress</span>
              <span className="text-sm text-gray-600">{moduleProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div 
                className={`h-3 ${topic.color} rounded-full transition-all duration-500 shadow-sm`}
                style={{ width: `${moduleProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Content Area */}
            <div className="lg:col-span-3">
              <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
                <TabsList className="grid grid-cols-4 w-full mb-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="lessons">Lessons</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                  <TabsTrigger value="progress">Progress</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-6">
                  <Card className="p-8 bg-white border border-gray-200 shadow-sm">
                    <h2 className="text-gray-800 text-xl mb-4">Module Overview</h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {module.content.description}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>Duration: {module.content.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <BookOpen className="w-4 h-4" />
                        <span>{module.content.lessons.length} Lessons</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <Target className="w-4 h-4" />
                        <span>{module.content.objectives.length} Objectives</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-gray-800 text-lg mb-4">Learning Objectives</h3>
                    <ul className="space-y-3">
                      {module.content.objectives.map((objective, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className={`w-2 h-2 ${topic.color} rounded-full mt-2 flex-shrink-0`}></div>
                          <span className="text-gray-600">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-8 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-gray-800 text-lg mb-4">Prerequisites</h3>
                    <ul className="space-y-2">
                      {module.content.prerequisites.map((prereq, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-gray-600">{prereq}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </TabsContent>

                <TabsContent value="lessons" className="space-y-4">
                  {module.content.lessons.map((lesson, index) => (
                    <Card key={index} className="p-6 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 ${topic.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                          {getLessonIcon(lesson.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-gray-800">{lesson.title}</h4>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {lesson.type}
                              </Badge>
                              <span className="text-xs text-gray-500">{lesson.duration}</span>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mb-4">{lesson.content}</p>
                          <div className="flex items-center justify-between">
                            <div className="text-xs text-gray-500">
                              Lesson {index + 1} of {module.content.lessons.length}
                            </div>
                            {completedLessons.has(lesson.title) ? (
                              <Badge className="bg-green-100 text-green-700 px-3 py-1">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Completed
                              </Badge>
                            ) : (
                              <Button 
                                onClick={() => handleLessonComplete(lesson.title)}
                                size="sm"
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2"
                              >
                                <FileText className="w-3 h-3 mr-1" />
                                {lesson.type === 'reading' ? 'Read Content' : 'Start Lesson'}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="resources" className="space-y-4">
                  <Card className="p-8 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-gray-800 text-lg mb-4">Learning Resources</h3>
                    <div className="space-y-3">
                      {module.content.resources.map((resource, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <Download className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{resource}</span>
                          <Button size="sm" variant="outline" className="ml-auto">
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-8 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-gray-800 text-lg mb-4">Key Takeaways</h3>
                    <ul className="space-y-2">
                      {module.content.keyTakeaways.map((takeaway, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Star className="w-4 h-4 text-yellow-500 mt-0.5" />
                          <span className="text-gray-600">{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </TabsContent>

                <TabsContent value="progress" className="space-y-4">
                  <Card className="p-8 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-gray-800 text-lg mb-4">Your Progress</h3>
                    <div className="space-y-4">
                      {module.content.lessons.map((lesson, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            completedLessons.has(lesson.title) 
                              ? 'bg-green-100 text-green-600' 
                              : 'bg-gray-100 text-gray-400'
                          }`}>
                            {completedLessons.has(lesson.title) ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <span className="text-xs">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-gray-800 text-sm">{lesson.title}</h4>
                            <p className="text-xs text-gray-500">{lesson.duration}</p>
                          </div>
                          <Badge variant={completedLessons.has(lesson.title) ? "default" : "outline"}>
                            {completedLessons.has(lesson.title) ? "Completed" : "Pending"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                <h3 className="text-gray-800 mb-4">Progress Actions</h3>
                <div className="space-y-3">
                  {moduleProgress < 75 && (
                    <Button 
                      onClick={handleProgressUpdate}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Continue Learning
                    </Button>
                  )}
                  
                  {moduleProgress >= 75 && !showCompletionOptions && (
                    <Button 
                      onClick={handleModuleComplete}
                      className="w-full bg-green-500 hover:bg-green-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete Module
                    </Button>
                  )}
                  
                  {showCompletionOptions && (
                    <div className="space-y-4">
                      <div className="text-center py-6 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-3" />
                        <h4 className="text-gray-800 mb-2">Module Completed!</h4>
                        <p className="text-gray-600 text-sm mb-3">Congratulations on completing this module.</p>
                        <p className="text-xs text-gray-500">
                          Redirecting automatically in 3 seconds...
                        </p>
                      </div>
                      
                      {nextModule && (
                        <Button 
                          onClick={handleNextModule}
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                        >
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Next Module
                        </Button>
                      )}
                      
                      <Button 
                        onClick={handleBackToModules}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                      >
                        Back to Modules
                      </Button>
                    </div>
                  )}
                </div>
              </Card>

              {nextModule && (
                <Card className="p-4 bg-white border border-gray-200 shadow-sm">
                  <h4 className="text-gray-800 mb-3">Up Next</h4>
                  <div className="flex items-center gap-3">
                    {getModuleIcon(nextModule.status)}
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{nextModule.title}</p>
                      <p className="text-xs text-gray-500">
                        {nextModule.status === 'locked' ? 'Complete current module to unlock' : 'Available to start'}
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
                <h4 className="text-gray-800 mb-2">Need Help?</h4>
                <p className="text-xs text-gray-600 mb-3">
                  Get support from our learning community and instructors.
                </p>
                <Button size="sm" variant="outline" className="w-full text-orange-600 border-orange-300">
                  Get Support
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Modules Overview Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex-1"></div>
          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg border border-gray-200">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              <h1 className="text-gray-800 text-xl">Foundation Course Modules</h1>
            </div>
          </div>
          <div className="flex-1 flex justify-end">
            <Button 
              onClick={handleBackToLanding}
              className="text-gray-600 hover:text-gray-800 bg-white hover:bg-gray-50 px-6 py-3 rounded-lg border border-gray-200 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Overview
            </Button>
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {topics.map((topic) => (
            <div key={topic.id} className={`space-y-6 ${topic.status === 'locked' ? 'opacity-60' : ''}`}>
              {/* Topic Header */}
              <div className="text-center">
                <div className={`w-16 h-16 ${topic.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative`}>
                  <div className={`w-8 h-8 ${topic.color} rounded-full flex items-center justify-center`}>
                    {topic.status === 'locked' ? (
                      <Lock className="w-5 h-5 text-gray-400" />
                    ) : topic.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-white" />
                    ) : (
                      getTopicIcon(topic.id)
                    )}
                  </div>
                </div>
                <h2 className="text-gray-800 text-xl mb-2">{topic.title}</h2>
                <div className="flex justify-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {topic.modules.filter(m => m.status === 'completed').length} / {topic.modules.length} completed
                  </Badge>
                  <Badge className={`${topic.status === 'completed' ? 'bg-green-500' : topic.color} text-white text-xs`}>
                    {topic.status === 'locked' ? 'Locked' : topic.status === 'completed' ? 'Completed' : 
                     topic.id === 'functional' ? 'Programming' : topic.id === 'behaviour' ? 'Soft Skills' : 'Technical'}
                  </Badge>
                </div>
              </div>

              {/* Modules */}
              <div className="space-y-4">
                {topic.modules.map((module, index) => (
                  <Card 
                    key={module.id} 
                    className={`p-6 transition-all duration-300 ${
                      module.status === 'locked' 
                        ? 'bg-gray-50 border-gray-200 opacity-60' 
                        : 'bg-white border-gray-200 hover:shadow-lg hover:-translate-y-1'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {getModuleIcon(module.status)}
                          <div>
                            <h3 className={`text-sm ${module.status === 'locked' ? 'text-gray-400' : 'text-gray-700'}`}>
                              {module.title}
                            </h3>
                            <p className="text-xs text-gray-500">
                              {module.status === 'locked' && 'Complete previous module to unlock'}
                              {module.status === 'unlocked' && 'Ready to start'}
                              {module.status === 'completed' && 'Completed'}
                            </p>
                          </div>
                        </div>
                        
                        {module.status === 'unlocked' && topic.status !== 'locked' && (
                          <Button
                            onClick={() => handleStartModule(topic.id, module.id)}
                            size="sm"
                            className={`${getModuleButtonStyle(module.status)} px-4 py-2 text-xs`}
                          >
                            <Play className="w-3 h-3 mr-1" />
                            Start
                          </Button>
                        )}
                        
                        {module.status === 'completed' && (
                          <Button
                            onClick={() => handleStartModule(topic.id, module.id)}
                            size="sm"
                            className={`${getModuleButtonStyle(module.status)} px-4 py-2 text-xs`}
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Review
                          </Button>
                        )}
                      </div>
                      
                      {module.status !== 'locked' && topic.status !== 'locked' && (
                        <div className="text-xs text-gray-500 space-y-1">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {module.content.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-3 h-3" />
                              {module.content.lessons.length} lessons
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500">Course Progress</span>
                  <span className="text-xs text-gray-500">
                    {Math.round((topic.modules.filter(m => m.status === 'completed').length / topic.modules.length) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${topic.status === 'completed' ? 'bg-green-500' : topic.color}`}
                    style={{ 
                      width: `${(topic.modules.filter(m => m.status === 'completed').length / topic.modules.length) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 shadow-lg p-8 max-w-md mx-auto">
            <h3 className="text-gray-800 text-lg mb-4">Overall Course Progress</h3>
            <div className="w-full bg-orange-200 rounded-full h-4 mb-4 shadow-inner">
              <div 
                className="h-4 bg-orange-500 rounded-full transition-all duration-500 shadow-sm"
                style={{ 
                  width: `${(topics.reduce((acc, topic) => acc + topic.modules.filter(m => m.status === 'completed').length, 0) / (topics.length * 3)) * 100}%` 
                }}
              ></div>
            </div>
            <p className="text-sm text-orange-700 mb-2">
              {topics.reduce((acc, topic) => acc + topic.modules.filter(m => m.status === 'completed').length, 0)} of {topics.length * 3} modules completed
            </p>
            <p className="text-xs text-gray-600">
              Keep up the great work! You're building solid foundations.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}