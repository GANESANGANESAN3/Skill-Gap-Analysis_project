import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state = { hasError:false, error:null }; }
  static getDerivedStateFromError(error){ return { hasError:true, error }; }
  componentDidCatch(error, info){ console.error("ErrorBoundary:", error, info); }
  render(){
    if (this.state.hasError) {
      return (
        <div className="container py-4">
          <h4>Something went wrong.</h4>
          <pre className="text-danger small">{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
