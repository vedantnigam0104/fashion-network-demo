import { useGetRecommendations } from '@shared/query';
import { SuggestionCard } from './SuggestionsCard';
import { type UserProfile } from '../types';

export const SuggestionsList = () => {
  const { data: suggestions } = useGetRecommendations(1, 4);

  return (
    <div className="p-4">
      <h2 className="mb-12 text-lg font-semibold">Suggestions for you</h2>
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {suggestions?.result?.userProfileDTOList?.map(
          (suggestion: UserProfile, index: number) => (
            <SuggestionCard key={index} suggestion={suggestion} />
          ),
        )}
      </div>
    </div>
  );
};
