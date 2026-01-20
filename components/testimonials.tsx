import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'PalSummit is crucial for connecting Palestinian startups with regional opportunities. The quality of connections and insights provided is unmatched.',
    author: 'Regional Investor',
    role: 'MENA Venture Capital',
    initials: 'RI',
  },
  {
    quote: 'The workshops provided invaluable insights into navigating regional markets. The cultural nuances session alone was worth the entire experience.',
    author: 'Palestinian Startup Founder',
    role: 'Tech Entrepreneur',
    initials: 'PS',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            What People Are Saying
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hear from investors and founders who have experienced PalSummit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border">
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                  <Quote className="h-8 w-8 text-primary/20" />
                  
                  <p className="text-base leading-relaxed text-foreground">
                    {testimonial.quote}
                  </p>
                  
                  <div className="flex items-center gap-3 mt-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground font-medium">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm text-foreground">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
