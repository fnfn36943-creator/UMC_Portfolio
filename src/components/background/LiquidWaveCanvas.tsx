import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Vector2, Vector4, type ShaderMaterial } from "three";
import fragmentShader from "./wave.frag?raw";

type Props = { reduced: boolean; onReady: () => void; onFailure: () => void };
function Ribbon({ reduced, onReady, onFailure }: Props) {
  const { gl, invalidate } = useThree();
  const first = useRef(true);
  const material = useRef<ShaderMaterial>(null);
  const target = useMemo(() => new Vector2(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uSkillsTop: { value: 2 },
      uResolution: { value: new Vector2() },
      uPointer: { value: new Vector2() },
      uTextBounds: { value: Array.from({ length: 3 }, () => new Vector4()) },
    }),
    [],
  );
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onFailure);
    const debug = gl.debug;
    const previous = debug.onShaderError;
    Object.assign(debug, { onShaderError: onFailure });
    const text = [".hero-copy", ".scroll-cue", "#about"].map((selector) =>
      document.querySelector(selector),
    );
    const skills = document.getElementById("skills");
    function update() {
      if (!material.current) return;
      if (skills) {
        material.current.uniforms.uSkillsTop.value =
          skills.getBoundingClientRect().top / innerHeight;
      }
      material.current.uniforms.uScrollProgress.value =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight);
      // Match the shader's bottom-left origin, independently of canvas DPR.
      const bounds: Vector4[] = material.current.uniforms.uTextBounds.value;
      text.forEach((element, i) => {
        const rect = element?.getBoundingClientRect();
        if (
          !rect ||
          (i === 1 && window.scrollY > 4) ||
          rect.bottom < -80 ||
          rect.top > innerHeight + 80
        ) {
          bounds[i].set(-2, -2, -2, -2);
          return;
        }
        bounds[i].set(
          rect.left / innerWidth,
          1 - rect.bottom / innerHeight,
          rect.right / innerWidth,
          1 - rect.top / innerHeight,
        );
      });
      invalidate();
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    text.forEach((element) => {
      if (element) observer.observe(element);
    });
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onFailure);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      Object.assign(debug, { onShaderError: previous });
    };
  }, [gl, invalidate, onFailure, uniforms]);
  useEffect(() => {
    if (reduced || matchMedia("(pointer: coarse)").matches) return;
    function move(event: PointerEvent) {
      target.set(
        (2 * event.clientX) / innerWidth - 1,
        1 - (2 * event.clientY) / innerHeight,
      );
    }
    function reset() {
      target.set(0, 0);
    }
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [reduced, target]);
  useFrame((_, delta) => {
    if (!material.current) return;
    const values = material.current.uniforms;
    gl.getDrawingBufferSize(values.uResolution.value);
    if (!reduced) {
      values.uTime.value += Math.min(delta, 0.08);
      values.uPointer.value.lerp(target, 1 - Math.exp(-delta * 4));
    }
  });
  return (
    <mesh
      frustumCulled={false}
      onAfterRender={() => {
        if (first.current) {
          first.current = false;
          requestAnimationFrame(onReady);
        }
      }}
    >
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader="void main(){gl_Position=vec4(position.xy,0.,1.);}"
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}
export default function LiquidWaveCanvas(props: Props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={props.reduced ? "demand" : "always"}
      gl={{ antialias: false, alpha: false }}
    >
      <Ribbon {...props} />
    </Canvas>
  );
}
