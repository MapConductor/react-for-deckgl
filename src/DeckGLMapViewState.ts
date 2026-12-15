import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  DeckGLMapViewState,
  type DeckGLMapViewStateInterface,
  type DeckGLMapViewStateParams,
} from '@mapconductor/js-for-deckgl/state';

// The view state itself lives in @mapconductor/js-for-deckgl, shared with
// vue-for-deckgl. Only the React hook stays here.
export { DeckGLMapViewState };
export type { DeckGLMapViewStateInterface, DeckGLMapViewStateParams };

export function useDeckGLMapViewState(
  params: DeckGLMapViewStateParams = {},
): DeckGLMapViewStateInterface {
  const [state] = useState(() => new DeckGLMapViewState(params));
  useObservedMapViewState(state);
  return state;
}
