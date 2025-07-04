import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const stats = [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "50+" },
    { label: "Technologies", value: "20+" },
    { label: "Happy Clients", value: "30+" }
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love creating digital experiences that are not only functional but also beautiful and intuitive.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              My journey in tech started with curiosity and has evolved into a career focused on 
              building scalable applications using React, Node.js, and cloud technologies.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="glass-card smooth-transition hover:scale-105">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-6">What I Do</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Frontend Development</h4>
                    <p className="text-muted-foreground text-sm">
                      Creating responsive, interactive user interfaces with React, TypeScript, and modern CSS
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Backend Development</h4>
                    <p className="text-muted-foreground text-sm">
                      Building robust APIs and server-side applications with Node.js, Python, and databases
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Cloud & DevOps</h4>
                    <p className="text-muted-foreground text-sm">
                      Deploying and scaling applications using AWS, Docker, and CI/CD pipelines
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;