// 3D strength. Lengths are in stage units (the portrait is 1206 wide).
export const DEPTH = {
  intensity: 1, // master control: 0 = flat, 1.4 = stronger
  turn: 0.06, // camera perspective (yaw and pitch)
  parallax: 52, // separation between near and far parts of the portrait
  shift: 13, // whole subject following the cursor
  lift: 11, // extra movement of the helmet in front of the face
  helmetDepth: 24, // volume inside the helmet and outline
  shadow: 0.07, // backdrop shadow opacity, 0 to switch off
  idle: 0.07, // floating movement when the cursor is away
  stiffness: 55, // spring: higher follows the cursor faster
};
