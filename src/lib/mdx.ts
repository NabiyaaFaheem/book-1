// MDX utility functions for the AI-Native Book Website

/**
 * Sanitizes MDX content to prevent XSS attacks
 * @param content Raw MDX content to sanitize
 * @returns Sanitized MDX content
 */
export function sanitizeMdxContent(content: string): string {
  // Basic sanitization to prevent common XSS vectors
  // In a real application, you'd want to use a more robust sanitizer like DOMPurify
  return content
    .replace(/javascript:/gi, 'javascript-script:') // Prevent javascript: URLs
    .replace(/data:/gi, 'data-uri:') // Prevent data: URLs
    .replace(/vbscript:/gi, 'vbscript-script:') // Prevent vbscript: URLs
    .replace(/onload=/gi, 'onload-disabled=') // Disable onload events
    .replace(/onerror=/gi, 'onerror-disabled='); // Disable onerror events
}

/**
 * Processes MDX content before rendering
 * @param content Raw MDX content to process
 * @returns Processed MDX content ready for rendering
 */
export function processMdxContent(content: string): string {
  // Add any preprocessing steps for MDX content
  return sanitizeMdxContent(content);
}