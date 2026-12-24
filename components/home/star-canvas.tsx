"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * "Mira": a red giant rendered live. A noise-driven plasma sphere with a fresnel rim, a corona sprite,
 * and particles that stream in and fuse with the star (synthesis). Scroll increases the inflow.
 */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){float f=0.0; float a=0.5; for(int i=0;i<5;i++){f+=a*snoise(p); p*=2.02; a*=0.5;} return f;}
`;

const starVert = /* glsl */ `
uniform float uTime;
varying vec3 vNormal; varying vec3 vPos; varying vec3 vView;
${NOISE}
void main(){
  vec3 p = position;
  float n = snoise(normal*1.6 + uTime*0.18);
  p += normal * n * 0.012;
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  vNormal = normalize(normalMatrix*normal);
  vPos = position;
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const starFrag = /* glsl */ `
uniform float uTime; uniform float uPulse;
uniform vec3 uDeep; uniform vec3 uMira; uniform vec3 uFlare;
varying vec3 vNormal; varying vec3 vPos; varying vec3 vView;
${NOISE}
void main(){
  vec3 p = normalize(vPos);
  float t = uTime*0.06;
  float g = fbm(p*2.4 + vec3(t, -t*0.7, t*0.4));      // large convection cells
  float c = fbm(p*7.0 - vec3(t*1.6));                    // granulation
  float heat = clamp(0.66 + g*0.5 + c*0.22, 0.0, 1.0);
  vec3 col = mix(uDeep, uMira, smoothstep(0.15, 0.6, heat));
  col = mix(col, uFlare, smoothstep(0.62, 0.95, heat));
  float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
  col += uFlare * fres * 1.1;
  col *= 0.9 + uPulse*0.25;
  gl_FragColor = vec4(col, 1.0);
}`;

const glowVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

const glowFrag = /* glsl */ `
uniform float uPulse; uniform vec3 uMira; uniform vec3 uFlare;
varying vec2 vUv;
void main(){
  float d = length(vUv-0.5)*2.0;
  float core = smoothstep(1.0, 0.0, d);
  float a = (pow(core, 1.9) * 0.55 + pow(core, 6.0) * 0.5) * (0.8 + uPulse*0.35);
  vec3 col = mix(uMira, uFlare, pow(core, 4.0));
  gl_FragColor = vec4(col*a, a);
}`;

const partVert = /* glsl */ `
uniform float uTime; uniform float uConverge; uniform float uPixel;
attribute vec3 aSeed; // x: angle, y: start radius, z: speed
attribute float aOffset;
varying float vHeat; varying float vAlpha;
void main(){
  float speed = aSeed.z * (0.35 + uConverge*1.6);
  float prog = fract(aOffset + uTime*speed*0.06);
  float r = mix(aSeed.y, 1.32, pow(prog, 1.7));
  float ang = aSeed.x + prog*2.4;
  float tilt = sin(aSeed.x*3.0)*0.55;
  vec3 pos = vec3(cos(ang)*r, sin(ang)*r*0.62 + tilt*(1.0-prog), sin(ang*1.3)*r*0.4);
  vec4 mv = modelViewMatrix * vec4(pos,1.0);
  gl_Position = projectionMatrix * mv;
  vHeat = prog;
  vAlpha = smoothstep(0.0, 0.12, prog) * smoothstep(1.0, 0.82, prog);
  gl_PointSize = uPixel * (1.4 + prog*2.6) * (6.0 / -mv.z);
}`;

const partFrag = /* glsl */ `
uniform vec3 uIce; uniform vec3 uFlare; uniform vec3 uMira;
varying float vHeat; varying float vAlpha;
void main(){
  float d = length(gl_PointCoord-0.5);
  float s = smoothstep(0.5, 0.0, d);
  vec3 col = mix(uIce, uFlare, smoothstep(0.35, 0.9, vHeat));
  col = mix(col, uMira, smoothstep(0.9, 1.0, vHeat));
  gl_FragColor = vec4(col, s*vAlpha*0.85);
}`;

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function StarCanvas({ className, scrollTrigger }: { className?: string; scrollTrigger?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (!supportsWebGL()) {
      setFallback(true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const C = {
      deep: new THREE.Color("#5A0F14"),
      mira: new THREE.Color("#FF4D2E"),
      flare: new THREE.Color("#FFB547"),
      ice: new THREE.Color("#E9ECFF"),
    };
    const uniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uConverge: { value: 0 },
      uPixel: { value: renderer.getPixelRatio() },
      uDeep: { value: C.deep },
      uMira: { value: C.mira },
      uFlare: { value: C.flare },
      uIce: { value: C.ice },
    };

    const group = new THREE.Group();
    scene.add(group);

    const starGeo = new THREE.IcosahedronGeometry(1.25, small ? 24 : 48);
    const starMat = new THREE.ShaderMaterial({ uniforms, vertexShader: starVert, fragmentShader: starFrag });
    const star = new THREE.Mesh(starGeo, starMat);
    group.add(star);

    const glowGeo = new THREE.PlaneGeometry(7.4, 7.4);
    const glowMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: glowVert,
      fragmentShader: glowFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.z = -0.4;
    group.add(glow);

    const count = small ? 1600 : 4200;
    const seeds = new Float32Array(count * 3);
    const offsets = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      seeds[i * 3] = Math.random() * Math.PI * 2;
      seeds[i * 3 + 1] = 2.4 + Math.random() * 3.4;
      seeds[i * 3 + 2] = 0.4 + Math.random() * 0.9;
      offsets[i] = Math.random();
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    partGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3));
    partGeo.setAttribute("aOffset", new THREE.BufferAttribute(offsets, 1));
    const partMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: partVert,
      fragmentShader: partFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(partGeo, partMat);
    particles.frustumCulled = false;
    group.add(particles);

    // sizing
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // pointer tilt
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // scroll: converge particles, shrink and lift the star
    let st: ScrollTrigger | undefined;
    if (scrollTrigger && !reduce) {
      st = ScrollTrigger.create({
        trigger: scrollTrigger,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          uniforms.uConverge.value = self.progress;
          group.scale.setScalar(1 - self.progress * 0.35);
          group.position.y = self.progress * 0.9;
        },
      });
    }

    // render loop, paused when off-screen or tab hidden
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    const clock = new THREE.Clock();
    const frame = () => {
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      uniforms.uPulse.value = 0.5 + 0.5 * Math.sin((t / 2.4) * Math.PI * 2);
      const s = 1 + uniforms.uPulse.value * 0.025;
      star.scale.setScalar(s);
      group.rotation.y += (target.x - group.rotation.y) * 0.04;
      group.rotation.x += (target.y - group.rotation.x) * 0.04;
      star.rotation.y = t * 0.05;
      renderer.render(scene, camera);
    };
    if (reduce) {
      uniforms.uTime.value = 12;
      renderer.render(scene, camera);
    } else {
      renderer.setAnimationLoop(() => {
        if (visible && !document.hidden) frame();
      });
    }

    return () => {
      renderer.setAnimationLoop(null);
      st?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      starGeo.dispose();
      starMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      partGeo.dispose();
      partMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [scrollTrigger]);

  return (
    <div ref={host} className={className}>
      {fallback && <div className="absolute inset-[18%] rounded-full bg-star-glow animate-pulse" aria-hidden="true" />}
    </div>
  );
}
