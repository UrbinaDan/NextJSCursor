import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bounds, Center, Environment, Html, Lightformer, OrbitControls, useBounds, useGLTF } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

class PreviewBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Model({ path, scale, position, rotation }) {
  const { scene } = useGLTF(path);
  // A cached model can be shown in more than one preview without reparenting it.
  const model = useMemo(() => scene.clone(true), [scene]);

  return (
    <Center>
      <group scale={scale} position={position} rotation={rotation} dispose={null}>
        <primitive object={model} dispose={null} />
      </group>
    </Center>
  );
}

function Recenter({ actionRef }) {
  const bounds = useBounds();
  useEffect(() => {
    actionRef.current = () => bounds.refresh().clip().fit();
    return () => { actionRef.current = null; };
  }, [actionRef, bounds]);
  return null;
}

const controlStyle = {
  border: '1px solid rgba(255,255,255,.2)',
  borderRadius: '999px',
  padding: '8px 14px',
  minHeight: 44,
  color: '#e8eeef',
  background: '#142125',
  fontSize: 14,
  cursor: 'pointer',
};

export default function ModelViewer({
  path,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  label = 'Interactive project model',
}) {
  const reducedMotion = useReducedMotion();
  const controls = useRef();
  const recenter = useRef();
  const [attempt, setAttempt] = useState(0);

  function rotate(direction) {
    const orbit = controls.current;
    if (orbit) orbit.setAzimuthalAngle(orbit.getAzimuthalAngle() + direction * Math.PI / 8);
  }

  function retry() {
    useGLTF.clear(path);
    setAttempt((value) => value + 1);
  }

  const fallback = (
    <div role="status" style={{ display: 'grid', placeContent: 'center', height: '100%', padding: 24, textAlign: 'center', gap: 12 }}>
      <p style={{ color: '#e8eeef' }}>The 3D preview could not load on this device.</p>
      <p style={{ color: '#a8b7bc', fontSize: 14 }}>You can still explore the project details below.</p>
      <button type="button" style={controlStyle} onClick={retry}>Try preview again</button>
      <a href={path} download style={{ color: '#b5f3ba', fontSize: 14 }}>Download the 3D model</a>
    </div>
  );

  return (
    <div className="model-viewer" role="group" aria-label={label} style={{ position: 'relative', height: '100%', minHeight: 280, width: '100%' }}>
      <PreviewBoundary key={`${path}-${attempt}`} fallback={fallback}>
        <Canvas
          frameloop="demand"
          dpr={[1, 1.5]}
          camera={{ position: [4, 2, 6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          fallback={fallback}
          aria-label={label}
        >
          <ambientLight intensity={1.2} />
          <hemisphereLight args={['#f5fff4', '#283e42', 2]} />
          <directionalLight position={[5, 8, 5]} intensity={3} />
          <directionalLight position={[-5, 2, -4]} intensity={2} />
          <Suspense fallback={<Html center><p role="status" style={{ color: '#e8eeef', whiteSpace: 'nowrap', fontSize: 14 }}>Loading 3D model…</p></Html>}>
            {/* Fit real model bounds instead of relying on arbitrary GLB units. */}
            <Bounds fit clip observe margin={1.25} maxDuration={0}>
              <Model path={path} scale={scale} position={position} rotation={rotation} />
              <Recenter actionRef={recenter} />
            </Bounds>
            {/* Local studio lighting: no external HDR download is needed. */}
            <Environment resolution={128} frames={1}>
              <Lightformer form="rect" intensity={3} position={[0, 5, -5]} scale={[10, 10, 1]} />
              <Lightformer form="rect" intensity={2} position={[-5, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={[10, 10, 1]} />
            </Environment>
          </Suspense>
          <OrbitControls
            ref={controls}
            makeDefault
            enablePan={false}
            enableZoom={false}
            enableDamping={!reducedMotion}
            dampingFactor={0.12}
          />
        </Canvas>
        <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" style={controlStyle} onClick={() => rotate(-1)} aria-label="Rotate model left">Rotate left</button>
          <button type="button" style={controlStyle} onClick={() => recenter.current?.()}>Recenter</button>
          <button type="button" style={controlStyle} onClick={() => rotate(1)} aria-label="Rotate model right">Rotate right</button>
        </div>
      </PreviewBoundary>
    </div>
  );
}
