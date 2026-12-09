/**
 * Interactive 3D model viewer (React Three Fiber).
 *
 * Use it as an Astro island so the ~three.js bundle only loads when the viewer
 * scrolls into view:
 *
 *   ---
 *   import ModelViewer from '../components/ModelViewer';
 *   ---
 *   <ModelViewer client:visible src="/models/placeholder.glb" alt="..." />
 *
 * In MDX you can do the same thing inline. Project pages also render it
 * automatically from the `model` frontmatter field.
 *
 * Controls: drag to orbit, scroll / pinch to zoom, right-drag to pan.
 */
import { Suspense, useEffect, useMemo, useState } from 'react';
import { Box3, Vector3 } from 'three';
import { Canvas } from '@react-three/fiber';
import { Environment, Html, Lightformer, OrbitControls, useGLTF, useProgress } from '@react-three/drei';

export interface ModelViewerProps {
  /** URL of a .glb or .gltf file, usually under /models/. */
  src: string;
  /** Text description for screen readers. */
  alt: string;
  /** Optional caption shown under the viewer. */
  caption?: string;
  /** Slowly spin the model until the user interacts. Disabled for reduced-motion users. */
  autoRotate?: boolean;
  /** Initial camera position. */
  camera?: [number, number, number];
  /** CSS colour for the canvas background. Omit for transparent. */
  background?: string;
  /** Height of the viewer (any CSS length). */
  height?: string;
}

/** Size (in scene units) the model's largest dimension is scaled to, so any model fits the default camera. */
const FIT_SIZE = 2;

function Model({ src }: { src: string }) {
  const { scene } = useGLTF(src);
  // Normalise: centre the model on the origin and scale it to a predictable size,
  // so models exported in mm, m, or anything else all frame nicely.
  const { scale, offset } = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return { scale: FIT_SIZE / maxDim, offset: center.multiplyScalar(-1) };
  }, [scene]);
  return (
    <group scale={scale}>
      <primitive object={scene} position={offset} />
    </group>
  );
}

/** Loading overlay. Lives outside the <Canvas> as plain DOM. */
function Loader() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return <span className="model-viewer__loading">Loading model… {Math.round(progress)}%</span>;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export default function ModelViewer({
  src,
  alt,
  caption,
  autoRotate = true,
  camera = [3, 2, 3],
  background,
  height = 'min(70vh, 480px)',
}: ModelViewerProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [interacted, setInteracted] = useState(false);
  // The WebGL canvas only exists in the browser. Render it after mount so the
  // server HTML and the first client render match (avoids hydration errors).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <figure className="model-viewer">
      <div className="model-viewer__stage" style={{ height, background }} role="img" aria-label={alt}>
        {mounted && (
          <Canvas
            camera={{ position: camera, fov: 45 }}
            dpr={[1, 2]}
            frameloop={autoRotate && !reducedMotion && !interacted ? 'always' : 'demand'}
            onPointerDown={() => setInteracted(true)}
            onWheel={() => setInteracted(true)}
          >
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <Suspense fallback={null}>
              <Model src={src} />
              {/* Local studio lighting (no external HDR download). */}
              <Environment resolution={256}>
                <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} />
                <Lightformer intensity={1} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
                <Lightformer intensity={1} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
              </Environment>
            </Suspense>
            <OrbitControls
              makeDefault
              enableDamping
              autoRotate={autoRotate && !reducedMotion && !interacted}
              autoRotateSpeed={1}
            />
          </Canvas>
        )}
        {mounted && <Loader />}
        <span className="model-viewer__hint" aria-hidden="true">
          Drag to rotate · Scroll to zoom
        </span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
