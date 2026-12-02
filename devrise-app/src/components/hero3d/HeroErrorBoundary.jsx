import { Component } from 'react';

// If anything in the 3D hero throws while rendering, show nothing and let the
// parent switch to the classic hero.
export class HeroErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('[hero3d] render error, using fallback:', error);
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
