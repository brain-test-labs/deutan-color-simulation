// Preview an sRGB color at three levels of deutan vision.
// Matrices: Machado, Oliveira and Fernandes, 2009 (severity 0.3, 0.6, 1.0).
const DEUTAN = {
  mild:     [0.675425, 0.433850, -0.109275, 0.125303, 0.847755, 0.026942, -0.007950, 0.018572, 0.989378],
  moderate: [0.498864, 0.674741, -0.173604, 0.205199, 0.754872, 0.039929, -0.011131, 0.030969, 0.980162],
  strong:   [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.011820, 0.042940, 0.968881],
};
const toLinear = v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const toSrgb = v => {
  v = Math.min(1, Math.max(0, v));
  return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
};
function deutan([r, g, b], level = "strong") {
  const m = DEUTAN[level], [R, G, B] = [r, g, b].map(toLinear);
  return [0, 3, 6].map(i => toSrgb(m[i] * R + m[i + 1] * G + m[i + 2] * B));
}

if (typeof module !== "undefined") module.exports = { deutan };
