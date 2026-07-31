// SERVER COMPONENT
import type { Metadata } from 'next';
import BusinessProfilePageClient from './businessProfile.client';

interface PageProps {
  params: Promise<{ userId: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { userId } = await params;
  return { title: `${userId} • THREADWIRE` };
}

export default async function UserBusinessPage({ params }: PageProps) {
  const { userId } = await params;
  // pass username to a client component that uses hooks
  return (
    <div className="bg-[#F0F2F5] dark:bg-[#18191A]">
      <BusinessProfilePageClient userName={userId} />
    </div>
  );
}
