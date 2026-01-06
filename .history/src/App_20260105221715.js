/* eslint-disable no-unused-vars */
import logo from './logo.svg';
import './App.css';
import Home from './home';
import Experience from './experience';
import Portfolio from './portfolio';
import Contact from './contact';
import About from './about';
import { AiOutlineUser, AiOutlineHome, AiOutlineTwitter, AiOutlineLinkedin, AiOutlineGithub, AiOutlineWhatsApp} from "react-icons/ai";
import {BsBriefcase} from "react-icons/bs";
import {MdComputer} from "react-icons/md";
import {IoMdContacts} from "react-icons/io";
import Sidebar from './components/sidebar';
import { Docker, Ethers, Express, NextJs, NodeJs, ReactIcon, Redis, Solana, Sql } from './components/icons';
import {   Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue, } from './components/select';
import { useMemo, useState, useTransition } from 'react';
import { DiPostgresql } from 'react-icons/di';
import { SiDocker, SiEthers, SiExpress, SiJest, SiJsonwebtokens, SiMysql, SiPostman, SiRailway, SiReact, SiRedis, SiRust, SiSentry, SiSocketdotio, SiSolana, SiVercel, SiWeb3Dotjs, SiWebrtc } from 'react-icons/si';




function App() {
  const [filter, setFilter] = useState("All");
  const [isPending, startTransition] = useTransition();


  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return projects;
    }
    return projects.filter((project) => project.technologies.includes(filter));
  }, [filter]);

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
    <div className='App dark'>
    <div className="flex min-h-screen w-full h-full bg-[#030711]">
      <Sidebar />
      <div className="flex flex-1 flex-col md:ml-20 md:pb-20 text-white w-full items-center h-full">
        <div className='flex flex-col h-[100vh] w-full min-h-full items-center justify-center text-center' id="top">
          <div className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">Backend Developer</div>
          <div className='mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl'>Crafting robust, scalable, and efficient backend systems that power modern applications.</div>
          <div className="mt-8 flex gap-4">
            <div className='inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8'>View My Work <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-down ml-2 h-4 w-4"><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></svg></div>
            <div className='capitalize inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 h-11 rounded-md px-8'>Get in touch</div>
          </div>
        </div>

        {/* Skills */}
        <div className="mx-auto md:py-[80px]">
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
        <div className="container mx-auto md:py-[80px]">
          <div className="text-center"><div className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary">Featured Projects</div><div className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">A selection of projects that showcase my skills in backend development and system architecture.</div></div>
          <div className="my-8 flex flex-col items-center justify-center gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Filter by tech:</span>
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
          <div className='group block' key={index} >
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
          </div>
        ))}
        </div>
        </div>


      </div>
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
  {name : 'Jest', icon: SiJest}
];


const projects = [
  {
    id: 1,
    slug: 'e-commerce-platform',
    title: 'Scalable E-commerce Platform',
    description: 'A microservices-based e-commerce backend with high availability and fault tolerance.',
    longDescription: 'This project involved building a complete e-commerce backend from the ground up. The architecture uses a microservices pattern, with services for products, users, orders, and payments. Communication between services is handled by a message broker to ensure loose coupling and scalability. The entire infrastructure is containerized and managed by Kubernetes for automated deployment, scaling, and operations.',
    technologies: ['Node.js', 'TypeScript', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis', 'Kafka', 'Express.js'],
    image: { id: 'p1' },
    diagram: { id: 'd1' },
  },
  {
    id: 2,
    slug: 'real-time-analytics-dashboard',
    title: 'Real-time Analytics Dashboard',
    description: 'A data pipeline and dashboard for visualizing real-time user engagement metrics.',
    longDescription: 'The goal of this project was to provide real-time insights into user activity. A data pipeline was constructed using Kafka to stream events from multiple sources. A Python-based consumer processes and aggregates this data, storing the results in a time-series database. The frontend, built with Next.js, displays this data in a dynamic, real-time dashboard.',
    technologies: ['Python', 'FastAPI', 'Kafka', 'PostgreSQL', 'Next.js', 'React'],
    image: { id: 'p2' },
    diagram: { id: 'd2' },
  },
  {
    id: 3,
    slug: 'cloud-deployment-automation',
    title: 'Cloud Deployment Automation',
    description: 'CI/CD pipelines for automated testing and deployment to AWS and GCP.',
    longDescription: 'This internal developer tool automates the entire deployment lifecycle. Using infrastructure-as-code principles with Terraform, it provisions required cloud resources on both AWS and GCP. Jenkins pipelines handle continuous integration and deployment, running automated tests before pushing new versions to production environments. This has reduced deployment times by over 80%.',
    technologies: ['Docker', 'Terraform', 'AWS', 'GCP', 'Jenkins', 'Python'],
    image: { id: 'p3' },
    diagram: { id: 'd3' },
  },
  {
    id: 4,
    slug: 'api-gateway-service',
    title: 'API Gateway Service',
    description: 'A centralized API Gateway to manage authentication, rate limiting, and routing for microservices.',
    longDescription: 'To secure and manage a growing number of microservices, a custom API Gateway was developed. Built with Node.js and Express, it acts as a single entry point for all client requests. It integrates JWT-based authentication, implements rate limiting to prevent abuse, and dynamically routes requests to the appropriate downstream service. It also provides centralized logging and monitoring.',
    technologies: ['Node.js', 'Express.js', 'JWT', 'Redis', 'Docker'],
    image: { id: 'p4' },
    diagram: { id: 'd4' },
  },
  {
    id: 5,
    slug: 'blockchain-integration-service',
    title: 'Blockchain Integration Service',
    description: 'A backend service for interacting with Solana and Ethereum blockchains.',
    longDescription: 'This service provides a unified API for interacting with multiple blockchain networks. It uses Ethers.js for Ethereum and Solana Web3.js for Solana, allowing the platform to perform transactions, query smart contracts, and manage digital assets on both chains. This abstracts away the complexity of individual blockchain protocols.',
    technologies: ['Node.js', 'Solana', 'Ethers.js', 'TypeScript'],
    image: { id: 'p1' },
    diagram: { id: 'd1' },
  }
];

const allTechnologies = [...new Set(projects.flatMap(p => p.technologies))];



export default App;
