// SERVER COMPONENT
import type { Metadata } from 'next';
import ProfilePageClient from './profile.client';

interface PageProps {
  params: Promise<{ userName: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { userName } = await params;
  return { title: `${userName} • THREADWIRE` };
}

export default async function UserPage({ params }: PageProps) {
  const { userName } = await params;
  // pass username to a client component that uses hooks
  return (
    <div className="bg-[#F0F2F5] dark:bg-[#18191A]">
      <ProfilePageClient userName={userName} />
    </div>
  );
}
