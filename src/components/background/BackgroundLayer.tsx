import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
const LiquidWaveCanvas = lazy(() => import("./LiquidWaveCanvas"));
class ErrorBoundary extends Component<{
  children: ReactNode;
  onFailure: () => void;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function StaticLiquidBackground({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    function update() {
      document.documentElement.style.setProperty(
        "--scroll",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    }
    update();
    onReady?.();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onReady]);
  return <div className="backdrop" />;
}
export default function BackgroundLayer({
  onReady,
  reduced,
}: {
  onReady: () => void;
  reduced: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  return (
    <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
      {failed ? (
        <StaticLiquidBackground onReady={onReady} />
      ) : (
        <ErrorBoundary onFailure={fail}>
          <Suspense fallback={<StaticLiquidBackground />}>
            <LiquidWaveCanvas
              reduced={reduced}
              onReady={onReady}
              onFailure={fail}
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
