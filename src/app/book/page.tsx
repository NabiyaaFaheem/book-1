import { promises as fs } from 'fs';
import path from 'path';
import { MDXRemote } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';
import components from '@/src/components/ui/mdx-components';
import { siteConfig } from '@/src/config/site';

// Define the path to the content directory
const CONTENT_PATH = path.join(process.cwd(), 'content', 'chapters');

export default async function BookPage() {
  // Read all MDX files from the content directory
  const files = await fs.readdir(CONTENT_PATH);
  const mdxFiles = files.filter(file => file.endsWith('.mdx'));

  // Sort files by chapter number (assuming they're named chapter-{number}.mdx)
  const sortedFiles = mdxFiles.sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || '0');
    const numB = parseInt(b.match(/\d+/)?.[0] || '0');
    return numA - numB;
  });

  // Process each MDX file
  const chapters = await Promise.all(
    sortedFiles.map(async (filename) => {
      const filePath = path.join(CONTENT_PATH, filename);
      const fileContent = await fs.readFile(filePath, 'utf8');
      
      // Serialize MDX content
      const mdxSource = await serialize(fileContent, {
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      });

      return {
        id: filename.replace('.mdx', ''),
        title: filename.replace('.mdx', '').replace('chapter-', 'Chapter '),
        content: mdxSource,
      };
    })
  );

  return (
    <div className="container py-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold">{siteConfig.name}</h1>
        
        <div className="space-y-12">
          {chapters.map((chapter) => (
            <section key={chapter.id} className="scroll-mt-24" id={chapter.id}>
              <h2 className="text-2xl font-semibold mb-4">{chapter.title}</h2>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <MDXRemote {...chapter.content} components={components} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}