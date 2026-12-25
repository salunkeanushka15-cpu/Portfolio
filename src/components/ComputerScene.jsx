// 1. IMPORTS
import { Suspense, useRef, useEffect} from "react";

// Canvas creates the 3D area.
// useFrame lets us animate the 3D scene.
import { Canvas, useFrame } from "@react-three/fiber";

// Drei provides helpers for loading and positioning 3D models.
import {
  Center,
  ContactShadows,
  Bounds,
  useGLTF,
  useProgress,
} from "@react-three/drei";

// React hooks and animation library.
import { motion } from "framer-motion";

// Import your actual 3D workstation file.
import deskModel from "../assets/developer-desk.glb";


// 2. WORKSTATION COMPONENT

function Workstation() {

  // A reference to the group containing our 3D model.
  // We use this to rotate the workstation.
  const groupRef = useRef();

  // Load the GLB file.
  const { scene } = useGLTF(deskModel);
    // Inspect the individual objects inside the GLB model.
useEffect(() => {
  console.log("WORKSTATION MODEL OBJECTS:");

  scene.traverse((object) => {
    if (object.isMesh) {
      console.log(
        "Object name:",
        object.name,
        "| Type:",
        object.type
      );
    }
  });
}, [scene]);

  // This runs repeatedly while the 3D scene is active.
  useFrame((state) => {
  if (!groupRef.current) return;

  const mouseX = state.pointer.x;
  const mouseY = state.pointer.y;

  // Maintain the diagonal starting angle.
  const targetX = -0.08 + mouseY * 0.12;
  const targetY = -0.45 + mouseX * 0.18;

  // Faster response for the complete workstation.
  groupRef.current.rotation.x +=
    (targetX - groupRef.current.rotation.x) * 0.12;

  groupRef.current.rotation.y +=
    (targetY - groupRef.current.rotation.y) * 0.12;
});


  return (

    // A group allows us to rotate the entire workstation together.
    <group ref={groupRef}>

      {/* Center positions the model around the scene's center. */}
      <Center>

        {/* Display the actual GLB model. */}
        <primitive object={scene} />

      </Center>

    </group>
  );
}


// 3. LOADING INDICATOR

function LoadingIndicator() {

  // Get loading information from Drei.
  const { progress, active } = useProgress();

  if (!active) return null;

  return (
    <div className="model-loading">
      Loading workstation... {Math.round(progress)}%
    </div>
  );
}


// 4. MAIN COMPUTER SCENE

function ComputerScene() {

  return (

    <div className="computer-scene">

      {/* Decorative background glow. */}
      <motion.div
        className="scene-glow"
        animate={{ scale: [1, 1.12, 1] }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />


      {/* Canvas is the actual 3D rendering area. */}
      <Canvas

        camera={{
          position: [0, 1.5, 6],
          fov: 40,
        }}

        dpr={[1, 2]}
        shadows
      >

        {/* General light for the whole model. */}
        <ambientLight intensity={1.5} />


        {/* Main light coming from the upper-right side. */}
        <directionalLight
          position={[4, 6, 5]}
          intensity={2}
          castShadow
        />


        {/* Additional light from the opposite side. */}
        <directionalLight
          position={[-4, 3, -3]}
          intensity={1}
        />


        {/* Suspense handles the time needed to load the GLB. */}
        <Suspense fallback={null}>

          {/* Automatically fits the model inside the camera view. */}
          <Bounds fit observe margin={0.7}>

            <Workstation />

          </Bounds>


          {/* Adds a soft shadow beneath the workstation. */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.3}
            scale={8}
            blur={2}
          />

        </Suspense>

      </Canvas>


      {/* Loading message appears while the model loads. */}
      <LoadingIndicator />


    </div>
  );
}


// 5. PRELOAD THE MODEL

// Start loading the model before the scene needs to display it.
useGLTF.preload(deskModel);


// Export so the Hero section can use this component.
export default ComputerScene;
