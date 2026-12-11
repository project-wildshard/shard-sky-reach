import { SKY_DAY, SKY_PAINTER_LIGHT } from './skyLook';

/**
 * HOST-AUDIT HA6 and HA7 (switch `look`): the painted look's clock and its painter light leave `look/painted` for the
 * generic rows, as format's `ha6-day-sky` and `ha7-look-style` repairs write them from the old section. The clock is the
 * first `world/days` row, its sun path the same heading (300° is -60°); the light the `look/look` style's `painted`
 * preset, the same four params under the engine's own GLSL names (`painter`, `WS_NO_PAINTER`: no Far Reach material
 * defines the old `FAR_NO_PAINT`).
 */
export const SKY_DAY_ROW = { ...SKY_DAY, id: 'day', sun: { ...SKY_DAY.sun, azimuthOffset: -60 } } as const;

const { prefix: _prefix, optOut: _optOut, ...params } = SKY_PAINTER_LIGHT;
/** The painted lighting preset with the painter light's params. */
export const SKY_LIGHT_STYLE = { lighting: { preset: 'painted', params } } as const;
