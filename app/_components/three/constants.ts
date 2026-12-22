// Where the screen sits in the monitor model (metres). Read from the .glb.
export const SCREEN = {
  center: [0, 0.2596, 0.0064] as [number, number, number],
  width: 0.527,
  height: 0.2965,
};

export const BEZEL_MARGIN = 1.06;

// Auto UI scale: the zoom to aim for. Closer to 1 means bigger, easier text.
export const UI_ZOOM_TARGET = 0.9;
// The desktop never gets narrower than this, or the windows would not fit.
export const MIN_DESK_WIDTH = 1280;
// The desktop never gets wider than this: it is the size of the design.
export const MAX_DESK_WIDTH = 1920;
