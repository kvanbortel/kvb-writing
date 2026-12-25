// Types for importing .md files; TypeScript 6+ does not load them automatically
/// <reference types="mdx" />

interface Window {
  Tumblr?: {
    createIframe: () => void;
  }
} 
