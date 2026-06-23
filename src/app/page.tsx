import HeroSection from '@/components/HeroSection';
import ContextSection from '@/components/ContextSection';
import ServiceGrid from '@/components/ServiceGrid';
import ClienteleSummary from '@/components/ClienteleSummary';
import FloatingClienteleCards from '@/components/FloatingClienteleCards';
import ConnectingLine from '@/components/ConnectingLine';

// async function getPortfolioItems() {
//   try {
//     const res = await fetch('http://localhost:5000/api/portfolio', {
//       next: { revalidate: 10 }, // simple revalidation strategy
//     });
    
//     if (!res.ok) {
//       console.error('Failed to fetch data from backend');
//       return [];
//     }
//     const seedData = [
//   {
//     title: 'Velocity Apex',
//     client: 'Apex Racing Team',
//     imageUrl: '/asset/motorsport%20car.jpg',
//     description: 'A full-scale branding and media campaign for the upcoming F1 season.',
//     category: 'Branding',
//   },
//   {
//     title: 'Indy 500 Highlights',
//     client: 'Speedway Motors',
//     imageUrl: '/asset/motorsport%20car%202.jpg',
//     description: 'Dynamic highlight reels and social media assets for the Indy 500.',
//     category: 'Video Production',
//   },
//   {
//     title: 'Trackside Exclusives',
//     client: 'Redline Media',
//     imageUrl: '/asset/motorsport%20driver%20closeup.jpg',
//     description: 'Exclusive behind-the-scenes photography and driver interviews.',
//     category: 'Photography',
//   },
//   {
//     title: 'Aero Dynamics',
//     client: 'Formula X',
//     imageUrl: '/asset/motorsport%20helmet.jpg',
//     description: 'Web portal for real-time telemetry and fan engagement.',
//     category: 'Web Development',
//   },
// ];
//     console.log("HERO: ", res);
//     return res.json();
//   } catch (error) {
//     console.log("HERO: ERROR", error);
//     console.error('Backend not running or unreachable:', error);
//     return [];
//   }
// }

    const seedData = [
  {
    _id: '1',
    title: 'Velocity Apex',
    client: 'Apex Racing Team',
    imageUrl: '/asset/motorsport%20car.jpg',
    description: 'A full-scale branding and media campaign for the upcoming F1 season.',
    category: 'Branding',
  },
  {
    _id: '2',
    title: 'Indy 500 Highlights',
    client: 'Speedway Motors',
    imageUrl: '/asset/motorsport%20car%202.jpg',
    description: 'Dynamic highlight reels and social media assets for the Indy 500.',
    category: 'Video Production',
  },
  {
    _id: '3',
    title: 'Trackside Exclusives',
    client: 'Redline Media',
    imageUrl: '/asset/motorsport%20driver%20closeup.jpg',
    description: 'Exclusive behind-the-scenes photography and driver interviews.',
    category: 'Photography',
  },
  {
    _id: '4',
    title: 'Aero Dynamics',
    client: 'Formula X',
    imageUrl: '/asset/motorsport%20helmet.jpg',
    description: 'Web portal for real-time telemetry and fan engagement.',
    category: 'Web Development',
  },
];

export default async function Home() {
  const portfolioItems = seedData;

  return (
    <main className="relative bg-carbon-black min-h-screen heroAbove">
      <HeroSection />
      
      <ContextSection />
      
      {/* 
        This empty div creates a scroll buffer to allow the connecting line to travel between sections. 
        It also serves as the boundary for the reveal.
      */}
      <div className="h-[20vh] bg-carbon-black"></div>

      <ServiceGrid />
      <ClienteleSummary />
      
      {/* 
        Boundary between dark and cream. We can enhance this with GSAP later for a dynamic reveal.
      */}
      <div className="h-[10vh] bg-gradient-to-b from-carbon-black to-off-white"></div>
      
      <FloatingClienteleCards items={portfolioItems} />
      <ConnectingLine />
    </main>
  );
}
