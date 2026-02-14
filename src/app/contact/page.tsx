'use client';

import { useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { siteConfig } from '@/src/config/site';
import { isValidEmail } from '@/src/lib/utils';
import { useLocalStorage } from '@/src/hooks/use-local-storage';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [waitlistEntries, setWaitlistEntries] = useLocalStorage<string[]>(
    'waitlist-entries',
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset previous messages
    setError('');
    setSuccess(false);
    
    // Validate email
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    
    // Check if email already exists in waitlist
    if (waitlistEntries.includes(email)) {
      setError('This email is already on our waitlist.');
      return;
    }
    
    // Add email to waitlist
    try {
      setWaitlistEntries([...waitlistEntries, email]);
      setSuccess(true);
      setEmail('');
      setMessage(siteConfig.waitlist.successMessage);
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccess(false);
        setMessage('');
      }, 5000);
    } catch (err) {
      setError(siteConfig.waitlist.errorMessage);
    }
  };

  return (
    <div className="container py-8 max-w-2xl">
      <h1 className="text-4xl font-bold mb-8 text-center">Contact & Updates</h1>
      
      <div className="glass rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Join Our Waitlist</h2>
        <p className="mb-6">
          Interested in updates about new content? Join our waitlist to be notified when new chapters are available.
        </p>
        
        {message && (
          <div className={`mb-4 p-3 rounded-md ${success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background"
              placeholder="your@email.com"
              required
            />
          </div>
          
          <Button type="submit" className="w-full">
            Join Waitlist
          </Button>
        </form>
      </div>
      
      <div className="glass rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-4">Connect With Us</h2>
        <p className="mb-4">
          Have questions or feedback? Feel free to reach out to us.
        </p>
        <div className="flex space-x-4">
          <Button variant="outline" asChild>
            <a href={siteConfig.links.twitter} target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}