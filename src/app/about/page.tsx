import { siteConfig } from '@/src/config/site';

export default function AboutPage() {
  return (
    <div className="container py-8 max-w-3xl">
      <h1 className="text-4xl font-bold mb-8 text-center">About the Author</h1>
      
      <div className="glass rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">{siteConfig.author.name}</h2>
        <p className="text-lg mb-4">{siteConfig.author.bio}</p>
        <p>{siteConfig.author.vision}</p>
      </div>
      
      <div className="glass rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
        <p>{siteConfig.author.vision}</p>
      </div>
    </div>
  );
}