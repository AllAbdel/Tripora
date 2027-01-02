import { ChoixDesDates } from '@/components/ChoixDesDates';
import { useTripDraft } from '@/stores/tripDraft';

export function StepDates() {
  const draft = useTripDraft();
  return (
    <ChoixDesDates
      valeur={draft}
      onChange={draft.patch}
      origin={draft.origin}
      familles={draft.groupType === 'family'}
    />
  );
}
