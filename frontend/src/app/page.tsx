// frontend/src/app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] text-center">
      <h1 className="text-5xl md:text-7xl font-extrabold text-primary mb-6 animate-fade-in">
        Murimi-Wholesalers
      </h1>
      <p className="text-xl md:text-2xl text-dark-700 mb-8 max-w-3xl animate-slide-up">
        Your premier B2B e-commerce platform for wholesale goods in Kenya.
        Streamline your procurement, discover quality products, and grow your business.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-zoom-in">
        <Link href="/products" passHref>
          <Button className="w-full sm:w-auto px-8 py-4 text-lg bg-primary hover:bg-emerald-600 transition-colors">
            Explore Products
          </Button>
        </Link>
        <Link href="/register" passHref>
          <Button variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg border-primary text-primary hover:bg-primary hover:text-white transition-colors">
            Become a Customer
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mt-12">
        <FeatureCard
          icon="📦"
          title="Wide Product Range"
          description="Access a vast catalog of products, from fresh produce to electronics, tailored for wholesale."
        />
        <FeatureCard
          icon="🚚"
          title="County-Wide Delivery"
          description="Reliable and efficient delivery services to all counties across Kenya."
        />
        <FeatureCard
          icon="📱"
          title="Seamless M-Pesa Payments"
          description="Secure and instant payments with Kenya's most popular mobile money service."
        />
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 animate-fade-in-up">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-dark-600">{description}</p>
    </div>
  );
};
