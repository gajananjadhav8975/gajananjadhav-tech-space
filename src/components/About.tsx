import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const stats = [
    { label: "Current Year", value: "F.Y." },
    { label: "Academic Projects", value: "4+" },
    { label: "Technologies Learning", value: "8+" },
    { label: "Study Hours/Week", value: "25+" }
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
              I'm currently a First Year B.Tech AIML student at Zeal College of Engineering and Research, Pune (SPPU). 
              My passion lies in Artificial Intelligence, Machine Learning, and exploring how technology can solve real-world problems.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Coming from Gandhi Vidyalaya, Parbhani, my journey into tech has been driven by curiosity about AI, 
              Python programming, data analysis, and web development. My goal is to become an AI/ML Engineer or Data Scientist.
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
              <h3 className="text-2xl font-semibold mb-6">What I'm Learning</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">AI & Machine Learning</h4>
                    <p className="text-muted-foreground text-sm">
                      Exploring artificial intelligence concepts, basic algorithms, and understanding how machines learn from data
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Python Programming</h4>
                    <p className="text-muted-foreground text-sm">
                      Building mini applications, data analysis projects, and learning automation with Python
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Web Development</h4>
                    <p className="text-muted-foreground text-sm">
                      Creating responsive websites with HTML, CSS, and exploring Progressive Web Apps (PWA)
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