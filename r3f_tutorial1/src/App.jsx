import { useRef } from "react";
import "./App.css";
import { Canvas, useFrame } from "@react-three/fiber";
const Cube = ({ position, size, color }) => {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.x += delta;
    ref.current.position.y = Math.sin(state.clock.elapsedTime) *2
    console.log(delta);
  });

  return (
    <mesh position={position} ref= {ref}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

const App = () => {
  return (
    <Canvas>
      <directionalLight position={[0, 0, 2]} intensity ={3.2}/>
      <ambientLight />
      {/* <group position={[-1, 0, 0]}>
        <Cube position={[1, 0, 0]} color={"blue"} size={[1, 1, 1]} />
        <Cube position={[-1, 0, 0]} color={"green"} size={[1, 1, 1]} />
        <Cube position={[1, 2, 0]} color={"red"} size={[1, 1, 1]} />
        <Cube position={[-1, 2, 0]} color={"pink"} size={[1, 1, 1]} />
      </group> */}
      <Cube position={[0, 0, 0]} color={"hotpink"} size={[1, 1, 1]} />
    </Canvas>
  );
};

export default App;
