import { Component } from "react";

/**
 * The Spline scene is a large third-party 3D asset loaded over the network
 * (JS chunk + a scene file from Spline's own CDN). Without a boundary here,
 * any failure to load or initialize it (flaky network, ad blocker, browser
 * without WebGL support, a Spline SDK error) is an uncaught render-time
 * error with no boundary above it — which unmounts the entire app, not just
 * this decorative character. Catching it here means the rest of the
 * Services modal stays fully usable even if the 3D character can't load.
 */
export class SplineErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Spline scene failed to load:", error);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
