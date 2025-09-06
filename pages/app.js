import dynamic from 'next/dynamic';

const Noospace = dynamic(() => import('../components/Noospace'), { ssr: false });

export default function AppPage() {
  return <Noospace />;
}
