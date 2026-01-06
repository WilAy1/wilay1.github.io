import {
  Briefcase,
  Home,
  User,
  Mail,
  FileText,
  Github,
  Linkedin,
  Link,
} from 'lucide-react';


const navItems = [
  { to: '#', icon: Home, label: 'Home' },
  { to: '#projects', icon: Briefcase, label: 'Projects' },
  { to: '#about', icon: User, label: 'About' },
  { to: '#contact', icon: Mail, label: 'Contact' },
];

const socialLinks = [
  { to: 'https://github.com', icon: Github, label: 'GitHub' },
  { to: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
];


export default function Sidebar() {
    return (
    
        <aside className="fixed left-0 top-0 hidden h-full md:flex md:flex-col md:border-r bg-card w-20 z-10">
        <div className="flex h-16 items-center justify-center border-b">
          <Link to="/">
             <Briefcase className="h-8 w-8 text-primary" />
          </Link>
        </div>
        <nav className="flex flex-col items-center gap-4 px-2 py-4 flex-grow">
          <div>
            {navItems.map(item => (
              <div key={item.label}>
                  <Link to={item.to}>
                    <div variant="ghost" size="icon">
                      <item.icon className="h-6 w-6" />
                      <span className="sr-only">{item.label}</span>
                    </div>
                  </Link>
              </div>
            ))}
          </div>
        </nav>
        <div className="mt-auto flex flex-col items-center gap-4 p-4">
           <div>
              <div>
                    <div asChild variant="ghost" size="icon">
                        <a to="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-6 w-6" />
                        <span className="sr-only">Resume</span>
                        </a>
                    </div>
              </div>
              {socialLinks.map(link => (
                <div key={link.label}>
                  <div asChild>
                    <Link to={link.to} target="_blank" rel="noopener noreferrer">
                      <div variant="ghost" size="icon">
                          <link.icon className="h-6 w-6" />
                          <span className="sr-only">{link.label}</span>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </aside>
    
    );
}