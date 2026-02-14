import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';

interface ChapterCardProps {
  title: string;
  description: string;
  index: number;
}

export function ChapterCard({ title, description, index }: ChapterCardProps) {
  return (
    <Card className="glass hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center">
          <span className="mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {index + 1}
          </span>
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
}