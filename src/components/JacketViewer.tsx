"use client";

import { useEffect, useRef, useState } from "react";
import type * as TH from "three";

const CLOTHS = [
  { name: "Charcoal", color: "#383b3f" },
  { name: "Navy", color: "#25345a" },
  { name: "Olive", color: "#515a45" },
  { name: "Camel", color: "#ab9068" },
] as const;

// Torso cross-sections, hem to neck: [height, half-width, half-depth].
const PROFILE: ReadonlyArray<readonly [number, number, number]> = [
  [-0.56, 0.305, 0.195], [-0.4, 0.3, 0.19], [-0.22, 0.275, 0.172], [-0.08, 0.262, 0.165], [0.08, 0.285, 0.172],
  [0.22, 0.31, 0.178], [0.34, 0.318, 0.16], [0.4, 0.285, 0.13], [0.44, 0.19, 0.1], [0.465, 0.105, 0.085], [0.475, 0.088, 0.078],
];

/** A tailored jacket built from geometry: drag to turn it, pick the cloth. */
export function JacketViewer() {
  const mount = useRef<HTMLDivElement>(null);
  const recolour = useRef<((hex: string) => void) | null>(null);
  const [cloth, setCloth] = useState(0);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      scene.environmentIntensity = 0.5;
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(2, 3, 3);
      const rim = new THREE.DirectionalLight(0xcfd8c4, 1.6);
      rim.position.set(-3, 2, -2.5);
      scene.add(key, rim);

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      camera.position.set(0, 0.12, 3.1);

      // ---- cloth: a fine diagonal twill, tinted by the chosen colour ----
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 128;
      const g = canvas.getContext("2d");
      if (g) {
        g.fillStyle = "#e4e4e4";
        g.fillRect(0, 0, 128, 128);
        g.strokeStyle = "#a9a9a9";
        g.lineWidth = 1.2;
        for (let i = -128; i < 256; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); }
      }
      const twill = new THREE.CanvasTexture(canvas);
      twill.wrapS = twill.wrapT = THREE.RepeatWrapping;
      twill.colorSpace = THREE.SRGBColorSpace;
      twill.anisotropy = 4;
      const wool = new THREE.MeshStandardMaterial({ color: CLOTHS[0].color, roughness: 0.88, metalness: 0, map: twill, bumpMap: twill, bumpScale: 0.5, side: THREE.DoubleSide });
      const shirtMat = new THREE.MeshStandardMaterial({ color: "#f2f0ea", roughness: 0.6, side: THREE.DoubleSide });
      const tieMat = new THREE.MeshStandardMaterial({ color: "#6e2f3b", roughness: 0.45, side: THREE.DoubleSide });
      const seamMat = new THREE.MeshStandardMaterial({ color: "#000000", roughness: 1, transparent: true, opacity: 0.35 });
      const buttonMat = new THREE.MeshStandardMaterial({ color: "#14120f", roughness: 0.35, metalness: 0.2 });

      // ---- torso: a loft of ellipses ----
      const spine = new THREE.CatmullRomCurve3(PROFILE.map(([y, rx, rz]) => new THREE.Vector3(rx, y, rz)), false, "centripetal");
      const rows = spine.getSpacedPoints(64);
      const at = (y: number) => {
        let i = 0;
        while (i < rows.length - 2 && rows[i + 1].y < y) i++;
        const a = rows[i], b = rows[i + 1];
        const t = Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y || 1)));
        return { rx: a.x + (b.x - a.x) * t, rz: a.z + (b.z - a.z) * t };
      };
      const surfaceZ = (x: number, y: number) => {
        const { rx, rz } = at(y);
        return rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2));
      };

      const geometries: TH.BufferGeometry[] = [];
      const track = <T extends TH.BufferGeometry>(geo: T) => { geometries.push(geo); return geo; };

      const M = 72;
      const torsoPos: number[] = [], torsoUv: number[] = [], torsoIdx: number[] = [];
      rows.forEach((p, i) => {
        for (let j = 0; j <= M; j++) {
          const th = -Math.PI + (j / M) * Math.PI * 2;
          torsoPos.push(p.x * Math.sin(th), p.y, p.z * Math.cos(th));
          torsoUv.push((j / M) * 3, p.y * 3);
        }
        if (i < rows.length - 1) {
          for (let j = 0; j < M; j++) {
            const a = i * (M + 1) + j, b = a + (M + 1), c = a + 1, d = b + 1;
            torsoIdx.push(a, c, b, b, c, d);
          }
        }
      });
      const torsoGeo = track(new THREE.BufferGeometry());
      torsoGeo.setAttribute("position", new THREE.Float32BufferAttribute(torsoPos, 3));
      torsoGeo.setAttribute("uv", new THREE.Float32BufferAttribute(torsoUv, 2));
      torsoGeo.setIndex(torsoIdx);
      torsoGeo.computeVertexNormals();

      // ---- helpers ----
      const resample = (pts: Array<[number, number]>, n: number) =>
        new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))).getSpacedPoints(n);

      /** A patch lying on the torso between two edge lines, `lift` above the surface. */
      const patch = (edgeA: TH.Vector3[], edgeB: TH.Vector3[], lift: (t: number) => number, cols = 8) => {
        const pos: number[] = [], uv: number[] = [], idx: number[] = [];
        edgeA.forEach((a, r) => {
          const b = edgeB[r];
          for (let c = 0; c <= cols; c++) {
            const t = c / cols;
            const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
            pos.push(x, y, surfaceZ(x, y) + lift(t));
            uv.push(x * 3, y * 3);
          }
          if (r < edgeA.length - 1) {
            for (let c = 0; c < cols; c++) {
              const i0 = r * (cols + 1) + c, i1 = i0 + cols + 1;
              idx.push(i0, i0 + 1, i1, i1, i0 + 1, i1 + 1);
            }
          }
        });
        const geo = track(new THREE.BufferGeometry());
        geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        geo.setIndex(idx);
        geo.computeVertexNormals();
        if (geo.getAttribute("normal").getZ(0) < 0) { // keep the face looking outward
          geo.setIndex(idx.slice().reverse());
          geo.computeVertexNormals();
        }
        return geo;
      };

      const jacket = new THREE.Group();
      jacket.add(new THREE.Mesh(torsoGeo, wool));

      // shirt V and tie
      const vEdge: Array<[number, number]> = [[0.068, 0.462], [0.05, 0.34], [0.03, 0.2], [0.012, 0.09], [0.002, 0.03]];
      const mirror = (pts: Array<[number, number]>): Array<[number, number]> => pts.map(([x, y]) => [-x, y]);
      const R = 28;
      const vRight = resample(vEdge, R), vLeft = resample(mirror(vEdge), R);
      jacket.add(new THREE.Mesh(patch(vLeft.map((p) => p.clone().setX(p.x - 0.012)), vRight.map((p) => p.clone().setX(p.x + 0.012)), () => 0.004, 10), shirtMat));
      const tieTop = resample([[0.02, 0.445], [0.017, 0.3], [0.02, 0.12], [0.012, 0.0]], R);
      const tieTopL = tieTop.map((p) => p.clone().setX(-p.x));
      jacket.add(new THREE.Mesh(patch(tieTopL, tieTop, () => 0.009, 3), tieMat));

      // lapels
      const lapelOuter: Array<[number, number]> = [[0.128, 0.438], [0.172, 0.32], [0.17, 0.2], [0.12, 0.105], [0.022, 0.04]];
      const lapelInner = resample(vEdge, R), lapelOuterR = resample(lapelOuter, R);
      const lift = (t: number) => 0.008 + 0.014 * Math.sin(Math.PI * t);
      jacket.add(new THREE.Mesh(patch(lapelInner, lapelOuterR, lift, 10), wool));
      jacket.add(new THREE.Mesh(patch(resample(mirror(vEdge), R), resample(mirror(lapelOuter), R), lift, 10), wool));

      // centre-front line below the button
      const frontLine = resample([[0, 0.03], [0, -0.2], [0, -0.55]], 20);
      jacket.add(new THREE.Mesh(patch(frontLine.map((p) => p.clone().setX(-0.0015)), frontLine.map((p) => p.clone().setX(0.0015)), () => 0.003, 1), seamMat));

      // collar, jacket and shirt
      const arc = (a0: number, a1: number, rx: number, rz: number, y: number) => {
        const pts: TH.Vector3[] = [];
        for (let k = 0; k <= 36; k++) {
          const a = a0 + ((a1 - a0) * k) / 36;
          pts.push(new THREE.Vector3(rx * Math.sin(a), y, rz * Math.cos(a)));
        }
        return new THREE.CatmullRomCurve3(pts);
      };
      const collar = track(new THREE.TubeGeometry(arc(0.75, Math.PI * 2 - 0.75, 0.104, 0.094, 0.472), 60, 0.02, 12, false));
      const collarMesh = new THREE.Mesh(collar, wool);
      collarMesh.scale.y = 0.8;
      collarMesh.position.y = 0.472 * 0.2;
      jacket.add(collarMesh);
      const shirtCollar = track(new THREE.TubeGeometry(arc(0.5, Math.PI * 2 - 0.5, 0.086, 0.078, 0.492), 60, 0.012, 10, false));
      jacket.add(new THREE.Mesh(shirtCollar, shirtMat));

      // dark lining seen through the empty neckline
      const lining = track(new THREE.CircleGeometry(0.09, 32));
      lining.rotateX(-Math.PI / 2);
      const liningMesh = new THREE.Mesh(lining, seamMat);
      liningMesh.scale.set(1.05, 1, 0.95);
      liningMesh.position.y = 0.43;
      jacket.add(liningMesh);

      // sleeves
      const sleeve = (side: 1 | -1) => {
        const path = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.285, 0.335, 0), new THREE.Vector3(side * 0.358, 0.12, 0.02),
          new THREE.Vector3(side * 0.4, -0.1, 0.06), new THREE.Vector3(side * 0.418, -0.3, 0.1),
        ]);
        const segs = 28, radial = 22;
        const geo = track(new THREE.TubeGeometry(path, segs, 1, radial, false));
        const pos = geo.getAttribute("position");
        for (let i = 0; i <= segs; i++) {
          const t = i / segs, c = path.getPointAt(t);
          const r = 0.082 - 0.032 * t - 0.012 * Math.sin(Math.PI * t) * 0;
          for (let j = 0; j <= radial; j++) {
            const n = i * (radial + 1) + j;
            pos.setXYZ(n, c.x + (pos.getX(n) - c.x) * r, c.y + (pos.getY(n) - c.y) * r, c.z + (pos.getZ(n) - c.z) * r);
          }
        }
        geo.computeVertexNormals();
        const group = new THREE.Group();
        group.add(new THREE.Mesh(geo, wool));
        const cap = track(new THREE.SphereGeometry(0.086, 28, 18));
        const capMesh = new THREE.Mesh(cap, wool);
        capMesh.position.set(side * 0.282, 0.328, 0);
        capMesh.scale.set(1, 1.05, 1.02);
        group.add(capMesh);
        const cuff = track(new THREE.TorusGeometry(0.052, 0.006, 8, 32));
        const cuffMesh = new THREE.Mesh(cuff, shirtMat);
        const end = path.getPointAt(1), tan = path.getTangentAt(1);
        cuffMesh.position.copy(end);
        cuffMesh.lookAt(end.clone().add(tan));
        group.add(cuffMesh);
        return group;
      };
      jacket.add(sleeve(1), sleeve(-1));

      // buttons and pocket flaps
      const buttonGeo = track(new THREE.CylinderGeometry(0.02, 0.02, 0.01, 24));
      buttonGeo.rotateX(Math.PI / 2);
      [0.0, -0.13].forEach((y) => {
        const b = new THREE.Mesh(buttonGeo, buttonMat);
        b.position.set(0, y, surfaceZ(0, y) + 0.012);
        jacket.add(b);
      });
      const flapGeo = track(new THREE.BoxGeometry(0.14, 0.036, 0.014));
      const flap = (x: number, y: number, tiltZ: number) => {
        const m = new THREE.Mesh(flapGeo, wool);
        const eps = 0.01;
        const slope = (surfaceZ(x + eps, y) - surfaceZ(x - eps, y)) / (2 * eps);
        m.position.set(x, y, surfaceZ(x, y) + 0.008);
        m.rotation.set(0, Math.atan(-slope), tiltZ);
        return m;
      };
      jacket.add(flap(0.14, -0.3, 0.05), flap(-0.14, -0.3, -0.05));
      const welt = track(new THREE.BoxGeometry(0.075, 0.012, 0.01));
      const breast = new THREE.Mesh(welt, wool);
      breast.position.set(0.17, 0.2, surfaceZ(0.17, 0.2) + 0.006);
      breast.rotation.set(0, Math.atan(-(surfaceZ(0.18, 0.2) - surfaceZ(0.16, 0.2)) / 0.02), -0.08);
      jacket.add(breast);

      jacket.position.y = -0.02;
      jacket.rotation.y = -0.55;
      scene.add(jacket);

      // ---- controls and loop ----
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.enableDamping = true;
      controls.minPolarAngle = 1.25;
      controls.maxPolarAngle = 1.75;
      controls.autoRotate = !reduced;
      controls.autoRotateSpeed = 1.6;
      controls.target.set(0, 0.02, 0);
      renderer.domElement.style.touchAction = "pan-y"; // vertical swipes still scroll the page
      let resume = 0;
      controls.addEventListener("start", () => { controls.autoRotate = false; window.clearTimeout(resume); });
      controls.addEventListener("end", () => { if (!reduced) resume = window.setTimeout(() => { controls.autoRotate = true; }, 3500); });

      const size = () => {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.position.z = camera.aspect < 0.9 ? 3.7 : 3.1;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(size);
      ro.observe(host);
      size();

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(host);
      renderer.setAnimationLoop(() => {
        if (!visible || document.hidden) return;
        controls.update();
        renderer.render(scene, camera);
      });

      recolour.current = (hex: string) => wool.color.set(hex);
      recolour.current(CLOTHS[cloth].color);

      cleanup = () => {
        window.clearTimeout(resume);
        renderer.setAnimationLoop(null);
        ro.disconnect();
        io.disconnect();
        controls.dispose();
        geometries.forEach((geo) => geo.dispose());
        [wool, shirtMat, tieMat, seamMat, buttonMat].forEach((m) => m.dispose());
        twill.dispose();
        envTexture.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        recolour.current = null;
      };
    })().catch(() => { /* no WebGL: the hero text still stands on its own */ });

    return () => { disposed = true; cleanup(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { recolour.current?.(CLOTHS[cloth].color); }, [cloth]);

  return (
    <div className="stage">
      <div className="stage__canvas" ref={mount} role="img" aria-label="A 3D tailored jacket. Drag to turn it." />
      <div className="stage__ui">
        <div className="stage__swatches" role="radiogroup" aria-label="Cloth colour">
          {CLOTHS.map((c, i) => (
            <button key={c.name} type="button" role="radio" aria-checked={i === cloth} aria-label={c.name} className="stage__swatch" style={{ "--c": c.color } as React.CSSProperties} onClick={() => setCloth(i)}>
              <i />
            </button>
          ))}
        </div>
        <span className="stage__label">{CLOTHS[cloth].name} · drag to turn</span>
      </div>
    </div>
  );
}
