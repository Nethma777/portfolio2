// Small programs that run on the graphics card. One pair draws the figure,
// the other draws the glass rings in front of and behind it.

// Near parts of the figure move with the mouse and far parts move against it,
// which gives it depth. Each step uses the depth found by the last one, so the
// answer settles on the right spot.
const shared = `
uniform sampler2D picture;  // the artwork without its painted rings
uniform sampler2D cutout;   // white where the figure is, black for the background
uniform sampler2D depth;    // white is near, black is far
uniform vec2 turn;          // the mouse's position, -1 to 1

vec2 turned(vec2 place) {
  vec2 shift = turn * vec2(0.03, 0.018);
  vec2 here = place;
  for (int i = 0; i < 6; i++) {
    here = place - shift * (texture(depth, here).r - 0.45);
  }
  return here;
}`;

// ---------- The figure ----------

// Covers the canvas with one large triangle.
export const figureVertex = `#version 300 es
in vec2 corner;
out vec2 spot;
void main() {
  spot = vec2(corner.x, -corner.y) * 0.5 + 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

export const figureFragment = `#version 300 es
precision highp float;
in vec2 spot;
out vec4 color;
${shared}
void main() {
  color = vec4(texture(picture, turned(spot)).rgb, 1.0);
}`;

// ---------- The rings ----------

export const glassVertex = `#version 300 es
in vec3 centre;       // a point on the middle line of the tube
in vec3 facing;       // which way the glass faces there
in float around;      // the angle around the ring

uniform mat3 matrix;
uniform vec3 place;
uniform float thickness;

out vec3 position;
out vec3 normal;
out float angle;
out vec2 spot;        // the place in the picture, 0 to 1

const vec2 MIDDLE = vec2(0.505, 0.395);  // the centre of the rings in the picture
const float CAMERA = 3.0;                // how far away the visitor is

void main() {
  normal = matrix * facing;
  position = matrix * (centre + facing * thickness) + place;
  angle = around;
  // Things closer to the visitor look bigger.
  vec2 seen = position.xy * CAMERA / (CAMERA - position.z);
  spot = MIDDLE + vec2(seen.x, -seen.y);
  spot.y /= 0.75;
  gl_Position = vec4(spot.x * 2.0 - 1.0, 1.0 - spot.y * 2.0, 0.0, 1.0);
}`;

export const glassFragment = `#version 300 es
precision highp float;
in vec3 position;
in vec3 normal;
in float angle;
in vec2 spot;
out vec4 color;
${shared}
uniform float front;     // 1 while drawing the front halves, 0 for the back halves
uniform int kind;        // 0 is a ring, 1 is a symbol, 2 is the soft glow around a ring
uniform vec2 pointer;    // the mouse's place in the picture
uniform float touched;   // 1 while the mouse is over the picture

const vec3 MINT = vec3(0.42, 1.0, 0.70);

// A soft lamp reflected in the glass
float lamp(vec3 reflected, vec3 direction, float sharpness) {
  return pow(max(dot(reflected, normalize(direction)), 0.0), sharpness);
}

void main() {
  if ((position.z > 0.0) != (front > 0.5)) discard;

  // The figure hides whatever is behind it, down to single hairs.
  // The last bit is gradual, so a ring never comes to the front with a hard cut.
  float hidden = 1.0 - smoothstep(0.0, 0.07, position.z);
  float visible = 1.0 - hidden * texture(cutout, turned(spot)).r;

  vec3 n = normalize(normal);
  vec3 eye = normalize(vec3(0.0, 0.0, 3.0) - position);
  float straight = max(dot(n, eye), 0.0);

  // Bright places fixed to the ring, so they travel with it, and one near the mouse.
  float flare = pow(0.5 + 0.5 * cos(3.0 * angle + 1.0), 60.0) + 0.6 * pow(0.5 + 0.5 * cos(2.0 * angle), 90.0);
  vec2 away = (spot - pointer) * vec2(1.0, 0.75);
  flare += touched * 0.6 * exp(-dot(away, away) * 120.0);
  float near = mix(0.7, 1.15, smoothstep(-0.45, 0.45, position.z));

  if (kind == 2) {
    color = vec4(MINT * flare * pow(straight, 4.0) * 0.26 * near * visible, 0.0);
    return;
  }

  // Glass is clear in the middle and bright at its edges.
  float edge = pow(1.0 - straight, 2.6);
  float rim = smoothstep(0.62, 0.8, 1.0 - straight) * (1.0 - smoothstep(0.86, 1.0, 1.0 - straight));
  vec3 reflected = reflect(-eye, n);
  float shine = 1.1 * lamp(reflected, vec3(-0.35, 0.8, 0.55), 70.0)
              + 0.5 * lamp(reflected, vec3(0.7, 0.35, 0.5), 40.0)
              + 0.45 * lamp(reflected, vec3(0.1, -0.9, 0.35), 24.0);
  float inside = 0.2 * smoothstep(0.1, 0.9, dot(n, normalize(vec3(0.3, -0.7, 0.5))));
  // A trace of rainbow at the edges, like a real prism
  vec3 rainbow = 0.5 + 0.5 * cos(6.28 * (straight * 1.6 + vec3(0.0, 0.33, 0.67)));

  // What is behind the tube looks bent through it.
  vec3 behind = texture(picture, turned(spot - vec2(n.x, -n.y / 0.75) * 0.016)).rgb;

  vec3 white = vec3(0.8, 1.0, 0.9);
  vec3 light = MINT * (0.05 + 0.34 * edge + 0.55 * rim + inside) + white * shine + rainbow * rim * 0.16;
  if (kind == 0) light += (MINT * 0.6 + 0.25) * flare * (0.15 + 0.6 * straight);
  // Symbols are a little more solid than the rings, so they are easy to read.
  if (kind == 1) light += MINT * (0.3 + 0.5 * edge + 0.5 * rim);

  color = vec4((behind * 0.8 + light * near) * visible, 0.8 * visible);
}`;
