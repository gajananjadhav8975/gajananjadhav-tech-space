import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "AI Chatbot Case Study",
      description: "A comprehensive case study on automated customer service using AI chatbots, exploring implementation strategies and benefits.",
      tools: ["MS Word", "Research"],
      type: "Case Study",
      status: "Completed"
    },
    {
      title: "Franchise Analysis Project",
      description: "Analyzed growth patterns, revenue trends, and location strategies of Indian franchise businesses using data analysis.",
      tools: ["Excel", "Google Maps", "Data Analysis"],
      type: "Research Project",
      status: "Completed"
    },
    {
      title: "Python Mini Application",
      description: "Created a basic calculator and quiz application using Python, implementing fundamental programming concepts.",
      tools: ["Python"],
      type: "Mini Project",
      status: "Completed"
    },
    {
      title: "Portfolio Website & PWA",
      description: "Built a personal portfolio website using HTML, CSS, and converted it into a Progressive Web App (PWA).",
      tools: ["HTML", "CSS", "GitHub", "PWA"],
      type: "Web Project",
      status: "In Progress",
      isCurrentProject: true
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Projects & Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some projects I've worked on during my academic journey and personal learning
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className={`glass-card smooth-transition hover:scale-105 ${project.isCurrentProject ? 'ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={project.status === "Completed" ? "secondary" : "default"}>
                    {project.status}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {project.type}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="font-medium mb-2 text-sm">Tools Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, toolIndex) => (
                      <Badge key={toolIndex} variant="outline" className="text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {project.isCurrentProject && (
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      View Code
                    </Button>
                    <Button size="sm" variant="outline" className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            More projects coming soon as I continue my learning journey!
          </p>
          <Button variant="outline">
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;