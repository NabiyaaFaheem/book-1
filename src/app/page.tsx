import Link from 'next/link';
import { Button } from '@/src/components/ui/button';
import { siteConfig } from '@/src/config/site';
import { ChapterCard } from '@/src/components/book/chapter-card';

export default function HomePage() {
  // Generate mock chapter data for the preview
  const chapters = [
    {
      title: "Introduction to AI-Native Development",
      description: "Understanding the fundamentals of AI-Native systems and the paradigm shift in software engineering."
    },
    {
      title: "Architecture Patterns for AI-Native Systems",
      description: "Exploring the foundational and service-oriented architecture patterns for AI-Native applications."
    },
    {
      title: "Data Management in AI-Native Applications",
      description: "Best practices for data pipeline design and quality assurance in AI-Native systems."
    },
    {
      title: "Testing and Validation Strategies",
      description: "Going beyond traditional testing to validate AI-Native applications effectively."
    },
    {
      title: "Future of AI-Native Development",
      description: "Emerging technologies and the road ahead for AI-Native development."
    }
  ];

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{siteConfig.name}</h1>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          {siteConfig.description}
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/book">Start Reading</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8 text-center">Book Chapters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chapters.map((chapter, index) => (
            <ChapterCard 
              key={index} 
              title={chapter.title} 
              description={chapter.description} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}