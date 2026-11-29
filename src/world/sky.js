// Procedural sky dome: gradient, sun (or synthwave sun), fbm clouds, stars,
// aurora, nebula and an optional planet. Rendered on a large inverted sphere.
import * as THREE from 'three';

const vert = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w; // push to far plane
}
`;

const frag = /* glsl */`
precision highp float;
varying vec3 vDir;
uniform vec3 uTop, uHorizon, uBottom, uSun, uCloudColor;
uniform vec3 uSunDir;
uniform float uSunSize, uGlow, uClouds, uStars, uAurora, uNebula, uPlanet, uSynthSun, uTime;

float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), u.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) { s += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash(i), n100 = hash(i + vec3(1,0,0)), n010 = hash(i + vec3(0,1,0)), n110 = hash(i + vec3(1,1,0));
  float n001 = hash(i + vec3(0,0,1)), n101 = hash(i + vec3(1,0,1)), n011 = hash(i + vec3(0,1,1)), n111 = hash(i + vec3(1,1,1));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y), mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float fbm3(vec3 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += noise3(p) * a; p *= 2.07; a *= 0.5; }
  return s;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col;
  if (h > 0.0) {
    col = mix(uHorizon, uTop, pow(h, 0.55));
  } else {
    col = mix(uHorizon, uBottom, pow(-h, 0.4));
  }
  // horizon haze band
  col += uHorizon * 0.15 * exp(-abs(h) * 18.0);

  vec3 sd = normalize(uSunDir);
  float sdot = dot(d, sd);

  // nebula
  if (uNebula > 0.0) {
    float n = fbm3(d * 2.2 + vec3(0.0, 0.0, uTime * 0.002));
    float n2 = fbm3(d * 4.5 + vec3(3.1, 1.2, 0.5));
    vec3 neb = mix(vec3(0.35, 0.05, 0.55), vec3(0.05, 0.35, 0.75), n2) * pow(max(n - 0.35, 0.0) * 2.0, 2.0);
    neb += vec3(0.9, 0.3, 0.5) * pow(max(n2 - 0.55, 0.0) * 2.5, 3.0) * 0.6;
    col += neb * uNebula;
  }

  // stars
  if (uStars > 0.0) {
    vec3 sp = d * 420.0;
    vec3 cell = floor(sp);
    float r = hash(cell);
    if (r > 0.985) {
      vec3 center = cell + 0.5 + (vec3(hash(cell + 1.3), hash(cell + 2.1), hash(cell + 3.7)) - 0.5) * 0.6;
      float dist = length(sp - center);
      float tw = 0.6 + 0.4 * sin(uTime * (1.0 + r * 3.0) + r * 50.0);
      float star = smoothstep(0.35, 0.0, dist) * tw;
      vec3 sc = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.85, 0.7), hash(cell + 9.0));
      col += sc * star * uStars * smoothstep(-0.05, 0.25, h) * 1.6;
    }
  }

  // aurora
  if (uAurora > 0.0 && h > 0.0) {
    vec2 ap = d.xz / (h + 0.25);
    float band = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float w = sin(ap.x * (1.2 + fi * 0.4) + uTime * 0.15 + fi * 2.0 + fbm(ap * 0.6 + fi) * 3.0);
      band += smoothstep(0.25, 0.0, abs(ap.y * 0.6 - w * 0.6 - 0.4 + fi * 0.35)) * (0.6 + 0.4 * fbm(ap * 2.0 + uTime * 0.05));
    }
    vec3 ac = mix(vec3(0.1, 1.0, 0.6), vec3(0.6, 0.2, 1.0), clamp(h * 1.5, 0.0, 1.0));
    col += ac * band * 0.35 * uAurora * smoothstep(0.0, 0.3, h);
  }

  // planet
  if (uPlanet > 0.0) {
    vec3 pd = normalize(vec3(-0.6, 0.35, -0.7));
    float pr = 0.22;
    float pdot = dot(d, pd);
    float ang = acos(clamp(pdot, -1.0, 1.0));
    if (ang < pr) {
      vec3 tang = normalize(cross(pd, vec3(0.0, 1.0, 0.0)));
      vec3 bit = cross(tang, pd);
      vec2 uv = vec2(dot(d - pd * pdot, tang), dot(d - pd * pdot, bit)) / pr;
      float z = sqrt(max(0.0, 1.0 - dot(uv, uv)));
      vec3 n = normalize(tang * uv.x + bit * uv.y + pd * z);
      float lam = clamp(dot(n, sd), 0.0, 1.0);
      float bands = fbm(vec2(uv.y * 6.0, uv.x * 0.8 + uTime * 0.003));
      vec3 pc = mix(vec3(0.85, 0.45, 0.25), vec3(0.95, 0.8, 0.55), bands);
      col = pc * (0.04 + lam * 1.1);
      col += vec3(0.3, 0.6, 1.0) * pow(1.0 - z, 3.0) * 0.6 * lam;
    } else {
      col += vec3(0.25, 0.45, 1.0) * exp(-(ang - pr) * 40.0) * 0.35;
    }
  }

  // sun
  if (uSynthSun > 0.0) {
    float ang = acos(clamp(sdot, -1.0, 1.0));
    float R = 0.28;
    if (ang < R) {
      vec3 tang = normalize(cross(sd, vec3(0.0, 1.0, 0.0)));
      vec3 bit = cross(tang, sd);
      float y = dot(d - sd * sdot, bit) / R;
      vec3 sc = mix(vec3(1.0, 0.9, 0.3), vec3(1.0, 0.15, 0.6), clamp(0.5 - y * 0.6, 0.0, 1.0));
      float stripes = step(0.0, sin((y + uTime * 0.03) * 40.0) + (y + 0.2) * 3.5);
      col = mix(col, sc * 1.8, stripes);
    }
    col += uSun * exp(-ang * 4.0) * uGlow * 0.8;
  } else {
    float disk = smoothstep(uSunSize, uSunSize + 0.0004, sdot);
    col += uSun * disk * 8.0;
    col += uSun * pow(max(sdot, 0.0), 64.0) * uGlow;
    col += uSun * pow(max(sdot, 0.0), 6.0) * uGlow * 0.25;
  }

  // clouds
  if (uClouds > 0.0 && h > 0.0) {
    vec2 cp = d.xz / (h + 0.08) * 1.4 + vec2(uTime * 0.008, uTime * 0.003);
    float c = fbm(cp);
    float c2 = fbm(cp * 2.3 + 4.0);
    float density = smoothstep(0.42, 0.78, c * 0.75 + c2 * 0.35) * uClouds;
    float light = 0.75 + 0.35 * pow(max(sdot, 0.0), 4.0);
    vec3 cc = uCloudColor * light + uSun * pow(max(sdot, 0.0), 12.0) * 0.4;
    float fade = smoothstep(0.0, 0.18, h);
    col = mix(col, cc, density * fade * 0.92);
  }
  // cloud sea below horizon (sky temple)
  if (uClouds > 0.8 && h < 0.0) {
    vec2 cp = d.xz / (-h + 0.05) * 1.2 + vec2(uTime * 0.01, 0.0);
    float c = fbm(cp);
    col = mix(col, uCloudColor * (0.85 + c * 0.2), smoothstep(0.3, 0.6, c) * smoothstep(0.0, -0.15, h));
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export class Sky {
  constructor() {
    this.uniforms = {
      uTop: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uBottom: { value: new THREE.Color() },
      uSun: { value: new THREE.Color() },
      uCloudColor: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunSize: { value: 0.9995 },
      uGlow: { value: 0.4 },
      uClouds: { value: 0.5 },
      uStars: { value: 0 },
      uAurora: { value: 0 },
      uNebula: { value: 0 },
      uPlanet: { value: 0 },
      uSynthSun: { value: 0 },
      uTime: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -10;
  }

  apply(theme) {
    const s = theme.sky;
    const u = this.uniforms;
    u.uTop.value.set(s.top);
    u.uHorizon.value.set(s.horizon);
    u.uBottom.value.set(s.bottom);
    u.uSun.value.set(s.sun);
    u.uCloudColor.value.set(s.cloudColor);
    u.uSunDir.value.set(...s.sunDir).normalize();
    u.uSunSize.value = s.sunSize;
    u.uGlow.value = s.glow;
    u.uClouds.value = s.clouds;
    u.uStars.value = s.stars;
    u.uAurora.value = s.aurora;
    u.uNebula.value = s.nebula;
    u.uPlanet.value = s.planet;
    u.uSynthSun.value = s.synthSun || 0;
  }

  update(dt, camera) {
    this.uniforms.uTime.value += dt;
    this.mesh.position.copy(camera.position);
  }
}
