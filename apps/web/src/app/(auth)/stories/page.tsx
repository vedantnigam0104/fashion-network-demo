import GetStart from '@/src/components/home/GetStart';
import MediaCoverageHeroSection from '@/src/components/media-coverage/MediaCoverageHeroSection';
import StoryList from '@/src/components/media-coverage/StoryList';

export default function MediaCoveragePage() {
  return (
    <div>
      <MediaCoverageHeroSection />
      <StoryList />
      <GetStart />
    </div>
  );
}
