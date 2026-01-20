import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, BookOpen, Handshake } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Regional Investor Access',
    description: 'Connect with key investors in the MENA region',
    content: 'Gain access to a curated network of venture capitalists and angel investors actively seeking Palestinian startup opportunities.',
  },
  {
    icon: BookOpen,
    title: 'Market Entry Workshops',
    description: 'Navigate regional market complexities',
    content: 'Participate in intensive workshops covering cultural nuances, regulatory frameworks, and negotiation strategies for successful market entry.',
  },
  {
    icon: Handshake,
    title: 'Strategic Partnerships',
    description: 'Forge partnerships for sustainable growth',
    content: 'Identify and connect with potential partners to expand your reach and accelerate growth in regional markets.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Unlock Regional Opportunities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to successfully enter and thrive in regional markets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
