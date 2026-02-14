import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-6 md:px-8 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built for the{' '}
          <Link
            href="https://ai-native-book.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="font-medium underline underline-offset-4"
          >
            AI-Native Driven Development
          </Link>{' '}
          community.
        </div>
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-right">
          © {new Date().getFullYear()} AI-Native Development Team. All rights reserved.
        </p>
      </div>
    </footer>
  );
}