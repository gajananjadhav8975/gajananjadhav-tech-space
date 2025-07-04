import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Contact = () => {
  const contactMethods = [
    {
      label: "Email",
      value: "gajanan.jadhav.ai@gmail.com",
      action: "mailto:gajanan.jadhav.ai@gmail.com"
    },
    {
      label: "LinkedIn",
      value: "Connect with me",
      action: "https://linkedin.com/in/gajananjadhav"
    },
    {
      label: "GitHub",
      value: "View my projects",
      action: "https://github.com/gajananjadhav"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always eager to learn, collaborate, and connect with fellow students, professionals, 
            and anyone interested in AI/ML and technology. Let's connect!
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="glass-card p-8 text-center">
            <CardContent className="space-y-8">
              <div>
                <Badge variant="secondary" className="mb-4">
                  Open to Learning Opportunities
                </Badge>
                <h3 className="text-2xl font-semibold mb-4">
                  Let's Connect & Learn Together
                </h3>
                <p className="text-muted-foreground mb-8">
                  Whether it's discussing AI concepts, collaborating on projects, or sharing learning experiences - I'd love to hear from you!
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {contactMethods.map((method, index) => (
                  <Card key={index} className="smooth-transition hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <h4 className="font-medium mb-2 text-primary">{method.label}</h4>
                      <a 
                        href={method.action}
                        className="text-sm text-muted-foreground hover:text-foreground smooth-transition"
                        target={method.action.startsWith('http') ? '_blank' : undefined}
                        rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {method.value}
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Button size="lg" className="animate-pulse-glow">
                Download Resume (PDF)
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;