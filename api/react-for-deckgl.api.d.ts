import { DeckGLControllerOptions } from '@mapconductor/js-for-deckgl';
export { DeckGLConfig, DeckGLControllerOptions, DeckGLDesign, DeckGLDesignParams, DeckGLMap, DeckGLMapDesignType, DeckGLMapViewController, DeckGLMapViewHolder, DeckGLProvider, DeckGLViewState } from '@mapconductor/js-for-deckgl';
import * as react from 'react';
import { CSSProperties, ReactNode } from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions } from '@mapconductor/js-sdk-core';
import { DeckGLMapViewStateInterface } from '@mapconductor/js-for-deckgl/state';
export { DeckGLMapViewState, DeckGLMapViewStateInterface, DeckGLMapViewStateParams } from '@mapconductor/js-for-deckgl/state';
export { useDeckGLMapViewState } from './state.js';

interface DeckGLMapViewProps extends MapViewBaseProps<DeckGLMapViewStateInterface> {
    maxZoom?: number;
    minZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    className?: string;
    containerStyle?: CSSProperties;
    options?: Partial<DeckGLControllerOptions>;
    onError?: (error: Error) => void;
    children?: ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
}
declare function DeckGLMapView({ state, mapStyle, onStyleDiagnostics, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, maxZoom, minZoom, restrictBounds, cameraRestriction, className, containerStyle, options, onError, children, markerTilingOptions, polylineTilingOptions, circleTilingOptions, }: DeckGLMapViewProps): react.JSX.Element;

export { DeckGLMapView };
export type { DeckGLMapViewProps };
