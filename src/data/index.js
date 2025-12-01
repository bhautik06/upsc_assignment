// Import the main content file
import contentData from './content.json';

// Export all sections from the single JSON file
export const siteConfig = contentData.siteConfig;
export const heroData = contentData.hero;
export const whyUsData = contentData.whyUs;
export const coursesData = contentData.courses;
export const differentiatorsData = contentData.differentiators;

// Export the entire content object as well
export default contentData;
