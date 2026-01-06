/* eslint-disable no-unused-vars */
import logo from './logo.svg';
import './App.css';

import { Docker, Ethers, Express, NextJs, NodeJs, ReactIcon, Redis, Solana, Sql } from './components/icons';
import {   Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue, } from './components/select';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { DiPostgresql } from 'react-icons/di';
import { SiDocker, SiEthers, SiExpress, SiGit, SiJest, SiJsonwebtokens, SiMysql, SiPostman, SiRailway, SiReact, SiRedis, SiRust, SiSentry, SiSocketdotio, SiSolana, SiVercel, SiWeb3Dotjs, SiWebrtc } from 'react-icons/si';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router';
import Sidebar, { socialLinks } from './components/sidebar';
import { IoArrowBack } from 'react-icons/io5';
import { ExternalLink, FileText, Mail } from 'lucide-react';


import Gateway1 from './images/gateway-1.png';
import Gateway2 from './images/gateway-2.png';
import Gateway3 from './images/gateway-3.png';




function App() {
  // window.onkeyup = (e)=>{
  //   switch (e.code) {
  //     case "ArrowDown":
  //       if(i < pages.length){
  //         i++;
  //       }
  //       try {
  //         window.scrollTo(0, document.getElementById(pages[i]).offsetTop);
  //         window.location.hash = "#"+pages[i];
  //       }
  //       catch (e){
  //         //console.log(e)
  //       }
  //       break;
  //     case "ArrowUp":
  //       if(i < pages.length){
  //         i--;
  //       }
  //       try {
  //         window.scrollTo(0, document.getElementById(pages[i]).offsetTop);
  //         window.location.hash = "#"+pages[i];
  //       }
  //       catch (e){
  //         //console.log(e)
  //       }
  //       break;
  //     default:
  //       break;
  //   }
  // }
  return (
        <div className='App dark font-inter'>
    <div className="flex min-h-screen w-full h-full bg-[#030711] px-4 md:px-0">
      <Sidebar />
    <Routes>
      <Route path="/" element={<Portfolio />}>
      
    </Route>
          <Route path="/project/:id" element={<ViewProject />} />
    </Routes>
    </div>
    </div>
  );
}


function Portfolio(){
    const [filter, setFilter] = useState("All");
  const [isPending, startTransition] = useTransition();


  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return projects;
    }
    return projects.filter((project) => project.technologies.includes(filter));
  }, [filter]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id); //
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth', // Optional: adds smooth scrolling animation
        block: 'start', // Optional: aligns the top of the element to the top of the viewport
      });
    }
  };

  return (

      <div className="flex flex-1 flex-col md:ml-20 md:pb-5 text-white w-full items-center h-full">
        <div  className='flex flex-col h-[100vh] w-full min-h-full items-center justify-center text-center' id="top">
          <div className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">Backend Developer</div>
          <div className='mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl'>Crafting robust, scalable, and efficient backend systems that power modern applications.</div>
          <div className="mt-8 flex gap-4">
            <div className='inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8' onClick={()=>scrollToSection("projects")}>View My Work <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-down ml-2 h-4 w-4"><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></svg></div>
            <div className='capitalize inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 h-11 rounded-md px-8' onClick={()=>scrollToSection("contact")}>Get in touch</div>
          </div>
          <div className="mt-6 md:hidden flex items-center gap-3">
            <div className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50  hover:bg-accent  h-10 w-10'>
                        <a to="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-6 w-6 text-white" />
                </a>
            </div>
              {socialLinks.map(link => (
                <div key={link.label} className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50  hover:bg-accent  h-10 w-10'>
                    <Link to={link.to} target="_blank" rel="noopener noreferrer">
                          <link.icon className="h-6 w-6 text-white" />
                    </Link>
                </div>
              ))}
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="mx-auto md:py-[80px]">
          <div className="text-center"><h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary">My Backend Expertise</h2><p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">I specialize in a variety of backend technologies, enabling me to build high-performance systems for any application.</p></div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {skills.map((skill) => (
            <div key={skill.name} className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:bg-card/80 hover:scale-105 hover:shadow-primary/20 hover:shadow-lg">
              <div className="p-0">
                <skill.icon className="mx-auto h-12 w-12 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="p-0 pt-4">
                <div className="text-base font-medium">{skill.name}</div>
              </div>
            </div>
        ))}
      </div>
        </div>


        {/* Featured Projects */}
        <div id="projects" className="container mx-auto md:py-[80px] py-[60px]">
          <div className="text-center"><div className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary">Featured Projects</div><div className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">A selection of projects that showcase my skills in backend development and system architecture.</div></div>
          <div className="my-8 flex flex-col items-center justify-center gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium w-full">Filter by tech:</span>
          <Select
            value={filter}
            onValueChange={(value) => startTransition(() => setFilter(value))}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Technology" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              {allTechnologies.map((tech) => (
                <SelectItem key={tech} value={tech}>
                  {tech}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <Link to={`project/${project.id}`} className='group block' key={index} >
            <div className='rounded-lg border bg-card text-card-foreground shadow-sm h-full overflow-hidden transition-all duration-300 group-hover:border-primary group-hover:shadow-xl group-hover:shadow-primary/20'>
            <div class="flex flex-col space-y-1.5 p-6"><div class="font-semibold tracking-tight text-xl transition-colors group-hover:text-primary">{project.title}</div><div class="text-sm text-muted-foreground">{project.description}</div></div>
            <div class="p-6 pt-0"><div class="overflow-hidden rounded-lg"><img alt="" src={project.image} /></div></div>
            <div className="flex items-center p-6 pt-0">
              <div className="flex flex-wrap gap-2">
              {project.technologies.map((tag, key)=>{
                return <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80" key={key}>
                  {tag}
                  </div>
              })}
              </div>
            </div>
                        </div>
          </Link>
        ))}
        </div>
        </div>

        {/* Contact */}

        <div id="projects" className="container mx-auto md:py-[80px] py-[60px]">
          <div className="text-center"><div className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary">Get In Touch</div>
          <div className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">Have a project in mind or just want to say hi? I'd love to hear from you.</div></div>
          <div className="my-0 flex flex-col items-center justify-center gap-4 md:flex-row">
            <div class="mt-12 text-center"><a href="mailto:ayomikunakintade@gmail.com" class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8">
            <Mail size={16}/>
            Get In Touch
            </a></div>
          </div>

        </div>

            <div className="h-[1px] bg-border w-full my-3"></div>
            <div className="flex items-center gap-3">
        {socialLinks.map(link => (
        <div key={link.label} className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50  hover:bg-accent  h-10 w-10'>
            <Link to={link.to} target="_blank" rel="noopener noreferrer">
                  <link.icon className="h-6 w-6 text-white" />
            </Link>
        </div>
      ))}
    </div>

      </div>

  );
}

const skills = [
  // Backend & APIs
  { name: 'Node.js', icon: NodeJs },
  { name: 'Express.js', icon: SiExpress },
  { name: 'REST APIs', icon: SiPostman },
  { name: 'WebSocket', icon: SiSocketdotio },

  // Databases & Caching
  { name: 'PostgreSQL', icon: DiPostgresql },
  { name: 'Redis', icon: SiRedis },
  { name: 'MySQL', icon: SiMysql },

  // Blockchain / Web3
  { name: 'Solana', icon: SiSolana },
  { name: 'Solana Web3.js', icon: SiSolana },
  { name: 'Anchor', icon: SiSolana },
  { name: 'Rust', icon: SiRust },
  { name:  'Web3.js', icon: SiWeb3Dotjs},

  // DevOps & Deployment
  { name: 'Docker', icon: SiDocker },
  { name: 'Railway', icon: SiRailway },
  { name: 'Vercel', icon: SiVercel },

  // Frontend / Full-stack
  { name: 'React', icon: SiReact },

  // Real-time & Media
  { name: 'WebRTC', icon: SiWebrtc },
  { name: 'JWT', icon: SiJsonwebtokens },
  { name: 'Sentry', icon: SiSentry },
  {name : 'Jest', icon: SiJest},
  { name: 'Git', icon: SiGit}
];


const projects = [
  {
  id: 6,
  title: 'Crypto Payment Gateway Backend',
  description: 'A secure, multi-chain crypto payment gateway backend for processing and verifying blockchain-based payments.',
  longDescription: 'This project involves building a backend payment gateway that enables applications to accept and verify cryptocurrency payments. The system handles wallet-based payments, transaction verification, and payment status tracking across supported blockchains. It integrates directly with Solana and Ethereum using native SDKs to validate on-chain transactions, manage token transfers, and ensure payment integrity. The backend includes authentication, rate-limiting, secure key handling, and caching for performance. To improve developer experience, a custom internal package was created to abstract blockchain interactions and simplify payment verification workflows.',
  technologies: [
    'Node.js',
    'TypeScript',
    'Express.js',
    'PostgreSQL',
    'Redis',
    'Solana',
    'Solana Web3.js',
    'SPL Tokens',
    'Ethereum',
    'Ethers.js',
    'JWT Authentication',
    'bcrypt',
    'Docker'
  ],
  image: Gateway2,
  images: [Gateway1, Gateway2, Gateway3],
  diagram: null,
  documentation: "https://documenter.getpostman.com/view/29326521/2sBXVcnYou"
}
,
{
  id: 7,
  title: 'Food Delivery Aggregation Backend',
  description: 'A backend platform that connects food vendors with customers, handling orders, payments, and delivery tracking.',
  longDescription: 'This project involves building a backend system that acts as a middleman between food vendors and customers. The platform allows vendors to manage menus and availability while customers place and track orders in real time. The backend coordinates order creation, status updates, and delivery progression, ensuring consistent communication between vendors, riders, and clients. Emphasis was placed on reliable state management, role-based access control, and scalable API design to support multiple vendors and high order volumes.',
  technologies: [
    'Node.js',
    'TypeScript',
    'Express.js',
    'PostgreSQL',
    'Redis',
    'REST APIs',
    'WebSocket',
    'Authentication'
  ],
  image: null,
  diagram: null,
  links: ["https://x.com/foodlr_app", "https://instagram.com/foodlrapp?igshid=YmMyMTA2M2Y=", "linktr.ee/foodlrapp"]
},
  {
    id: 1,
    title: 'On-chain Asset Management System',
    description: 'A Solana-based backend system for managing digital assets, ownership, and purchase workflows.',
    longDescription: 'This project focused on designing and implementing an on-chain asset management system using Solana. The backend logic handles asset initialization, ownership verification, purchase transactions, and state updates using Program Derived Addresses (PDAs). Rust and Anchor were used to enforce strict account validation and access control, while the client interacts with the program via Solana Web3.js.',
    technologies: ['Rust', 'Anchor', 'Solana', 'Solana Web3.js', 'UUID', 'SPL Tokens'],
    image: null,
    diagram: null,
    documentation: "https://github.com/AyomideAkintade/bricks-lib"
  },
  {
    id: 3,
    title: 'Real-time Screen Sharing Backend',
    description: 'A real-time backend for screen sharing using WebRTC signaling and WebSocket communication.',
    longDescription: 'This project involved building the backend signaling layer required for a WebRTC-based screen sharing application. The server manages peer discovery, session negotiation, and real-time message exchange using WebSockets. It ensures stable connections between peers and coordinates stream setup without handling media directly.',
    technologies: ['Node.js', 'WebSocket', 'WebRTC'],
    image: null,
    diagram: null,
  },
  {
    id: 5,
    title: 'Survey Application Backend',
    description: 'A backend system for creating, distributing, and collecting survey responses.',
    longDescription: 'This backend was designed to support a mobile survey application. It manages survey creation, question structures, response submission, and result aggregation. Emphasis was placed on clean API design and efficient data handling to support concurrent users.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL'],
    image: null,
    diagram: null,
    documentation: "https://github.com/WilAy1/swep7"
    },
  
]


const allTechnologies = [...new Set(projects.flatMap(p => p.technologies))];




function ViewProject(){
  const {id} = useParams();
  const [project, setProject] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    setProject(projects.find((project)=>project.id == id))
  }, [id]);
  return (
    <div className='overflow-hidden text-white flex flex-1 flex-col md:ml-20 py-10 px-5 text-white w-full h-full'>
      <div className='mb-3 cursor-pointer'  onClick={()=>navigate(-1)}>
        <IoArrowBack size={20} />
      </div>
      <div className='w-full flex flex-col items-center'>
        <div className='md:max-w-4xl'>
      <div className='flex flex-col gap-2'>
        <div className='mb-4 text-[22px] md:text-3xl font-bold tracking-tight'>{project?.title}</div>  
        <div className='text-lg text-muted-foreground'>{project?.longDescription}</div>
      </div> 
      <div className='my-8'>
        <div className="mb-4 text-2xl font-semibold">Technology Stack</div>
        <div className="flex flex-wrap gap-3">
          {project?.technologies.map((tech)=>{
            const Icon = skills.find((skill)=>skill.name==tech)?.icon;
            return (
              <div className="rounded-full border font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80 flex items-center px-4 py-2 text-base">
                {Icon ? <Icon className='w-[16px] h-[16px] mx-1' /> : <></>}
                <span>{tech}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className='my-4 text-[14px]'>
        {project?.documentation ? <div className='md:flex items-center gap-1 '>
          <span className="flex">Example API documentation:</span>
          <Link to={project.documentation} className='flex flex-wrap items-center gap-1 underline' target='_blank'>
          <span className='whitespace-normal break-all'>{project.documentation}</span> <ExternalLink size={14} /></Link></div> : <></>}
      </div>
      <div className="my-4">
        {project?.image && <div class="overflow-hidden rounded-lg border shadow-md"><img alt="Scalable E-commerce Platform architecture diagram" data-ai-hint="architecture diagram" loading="lazy" width="800" height="600" decoding="async" data-nimg="1" class="h-auto w-full" src={project?.image} /></div> }
        {project?.links && <div><div className="text-xl text-semibold mb-2">Project Links</div><div className='gap-1 flex-col flex'>{
          project.links.map((project=>{
            return <div className="text-sm"><Link to={project} className='underline' target='_blank'>{project}</Link></div>
          }))
        }</div></div>}
      </div>
    </div>
    </div>
    </div>
  );
}


export default App;
