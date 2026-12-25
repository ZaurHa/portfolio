"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  label?: string;
}

interface State {
  hasError: boolean;
  message: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    // In production, replace this with a proper error reporting service (e.g. Sentry)
    if (process.env.NODE_ENV === "development") {
      console.error(`[ErrorBoundary:${this.props.label ?? "unknown"}]`, error, info.componentStack);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="v3-wrap" role="alert" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <p>{this.props.label ? `„${this.props.label}“ konnte nicht geladen werden.` : "Hier ist etwas schiefgegangen."}</p>
          <button type="button" className="v3-btn v3-btn-accent" style={{ marginTop: 18 }} onClick={() => this.setState({ hasError: false, message: "" })}>
            Noch einmal versuchen
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
