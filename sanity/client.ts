import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: 'q6mqeovz',
  dataset: 'production',
  useCdn: false, // Set to false to see latest content immediately (use true in production for better performance)
  apiVersion: '2024-10-05', // Updated to current date
  token: process.env.NEXT_PUBLIC_SANITY_TOKEN,
});
