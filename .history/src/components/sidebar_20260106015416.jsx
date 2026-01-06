import {
  Briefcase,
  Home,
  User,
  Mail,
  FileText,
} from 'lucide-react';
import { RiToolsLine } from 'react-icons/ri';
import { SiGithub, SiX } from 'react-icons/si';
import { Link } from 'react-router';


const navItems = [
  { to: '#top', icon: Home, label: 'Home' },
  { to: '#skills', icon: RiToolsLine, label: 'Skills' },
  { to: '#projects', icon: Briefcase, label: 'Projects' },
  { to: '#about', icon: User, label: 'About' },
  { to: '#contact', icon: Mail, label: 'Contact' },
];

export const socialLinks = [
  { to: 'https://github.com/wilay1', icon: SiGithub, label: 'GitHub' },
  { to: 'https://x.com/akintadeayomik3', icon: SiX, label: 'X' },
];


export default function Sidebar() {
    const scrollToSection = (id) => {
        console.log(id)
    const element = document.getElementById(id); //
    if (element) {
        console.log(element)
      element.scrollIntoView({
        behavior: 'smooth', // Optional: adds smooth scrolling animation
        block: 'start', // Optional: aligns the top of the element to the top of the viewport
      });
    }
  };
    return (
    
        <aside className="fixed left-0 top-0 hidden h-full md:flex md:flex-col md:border-r bg-card w-20 z-10">

        <nav className="flex flex-col items-center gap-4 px-2 py-4 flex-grow">

            {navItems.map(item => (
             <div className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50  hover:bg-accent  h-10 w-10' key={item.label} >
                  <Link onClick={()=>scrollToSection(item.to.substring(1))} to={item.to}> <item.icon className="h-6 w-6 text-white" /></Link>
            </div>
              
            ))}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-4 p-4">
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
      </aside>
    
    );
}