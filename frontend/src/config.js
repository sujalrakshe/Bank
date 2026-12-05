export const BANK = {
  name: 'Jan Vikas Sahakari Bank',
  tagline: 'Your money, your members, your bank.',
  phone: '0712-2550100',
  email: 'info@janvikasbank.example',
  address: '12 Main Road, Sitabuldi, Nagpur 440012',
};
export const VIDEO_URL = process.env.REACT_APP_AWARENESS_VIDEO_URL;
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;
export const IMAGES = {
  hero: u('photo-1556742049-0cfed4f6a45d'),
  branches: [
    { src: u('photo-1486406146926-c627a92ad1ab'), alt: 'Bank branch building exterior' },
    { src: u('photo-1560472354-b33ff0c44a43'), alt: 'Customer service counter inside a branch' },
    { src: u('photo-1554224155-6726b3ff858f'), alt: 'Bank officer helping a customer with paperwork' },
  ],
};
export const inr = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
