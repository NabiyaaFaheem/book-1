import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility functions for the AI-Native Book Website

/**
 * Combines multiple class names into a single string using tailwind-merge
 * @param inputs ClassValue inputs to be combined
 * @returns String of merged class names
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Checks if the current environment is a browser
 * @returns Boolean indicating if running in browser
 */
export function isBrowser() {
  return typeof window !== 'undefined';
}

/**
 * Gets the current theme preference from localStorage or system preference
 * @returns Current theme ('light' or 'dark')
 */
export function getTheme(): 'light' | 'dark' {
  if (!isBrowser()) return 'light';
  
  const storedTheme = localStorage.getItem('theme-preference');
  if (storedTheme) {
    return storedTheme as 'light' | 'dark';
  }
  
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return systemPrefersDark ? 'dark' : 'light';
}

/**
 * Sets the theme preference in localStorage
 * @param theme Theme to set ('light' or 'dark')
 */
export function setTheme(theme: 'light' | 'dark') {
  if (!isBrowser()) return;
  
  localStorage.setItem('theme-preference', theme);
  document.documentElement.classList.remove('light', 'dark');
  document.documentElement.classList.add(theme);
}

/**
 * Validates an email address
 * @param email Email address to validate
 * @returns Boolean indicating if email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generates a random ID
 * @param prefix Optional prefix for the ID
 * @returns Randomly generated ID string
 */
export function generateId(prefix: string = ''): string {
  const randomPart = Math.random().toString(36).substring(2, 10);
  return prefix ? `${prefix}-${randomPart}` : randomPart;
}