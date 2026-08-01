'use client';
import { useParams } from 'next/navigation';
import PostJobNew from '@/src/components/jobs-new/PostJobNew';
export default function EditAJobPage() {
  const params = useParams<{ jobId: string }>();
  return <PostJobNew jobId={params?.jobId} />;
}
