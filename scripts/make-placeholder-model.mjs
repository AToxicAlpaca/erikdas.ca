// Generates public/models/placeholder.glb, a simple demo model.
// Run: node scripts/make-placeholder-model.mjs
// You won't normally need this; drop your own .glb files into public/models/.
import { writeFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// GLTFExporter uses FileReader, which Node lacks. Minimal shim:
globalThis.FileReader ??= class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      this.onloadend?.();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = `data:${blob.type};base64,${Buffer.from(buf).toString('base64')}`;
      this.onloadend?.();
    });
  }
};

const scene = new THREE.Scene();
const group = new THREE.Group();
group.name = 'Placeholder';

// A small "gear on a base plate" so it reads as an engineering part.
const metal = new THREE.MeshStandardMaterial({ color: 0xb8c0cc, metalness: 0.9, roughness: 0.3 });
const accent = new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.2, roughness: 0.5 });
const dark = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.3, roughness: 0.7 });

const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.15, 2.4), dark);
base.position.y = -0.6;
group.add(base);

const teeth = 16;
const gearShape = new THREE.Shape();
for (let i = 0; i < teeth * 2; i++) {
  const a = (i / (teeth * 2)) * Math.PI * 2;
  const r = i % 2 === 0 ? 0.9 : 0.75;
  const x = Math.cos(a) * r;
  const y = Math.sin(a) * r;
  if (i === 0) gearShape.moveTo(x, y);
  else gearShape.lineTo(x, y);
}
gearShape.closePath();
const hole = new THREE.Path();
hole.absarc(0, 0, 0.25, 0, Math.PI * 2, true);
gearShape.holes.push(hole);
const gearGeo = new THREE.ExtrudeGeometry(gearShape, {
  depth: 0.25,
  bevelEnabled: true,
  bevelSize: 0.02,
  bevelThickness: 0.02,
  bevelSegments: 2,
});
gearGeo.rotateX(-Math.PI / 2);
const gear = new THREE.Mesh(gearGeo, metal);
gear.position.y = -0.1;
group.add(gear);

const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.2, 32), accent);
shaft.position.y = 0;
group.add(shaft);

const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.3, 0.09, 128, 16), accent);
knot.position.y = 0.9;
group.add(knot);

scene.add(group);

const exporter = new GLTFExporter();
const glb = await exporter.parseAsync(scene, { binary: true });
writeFileSync(new URL('../public/models/placeholder.glb', import.meta.url), Buffer.from(glb));
console.log('wrote public/models/placeholder.glb', glb.byteLength, 'bytes');
