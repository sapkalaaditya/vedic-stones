import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('Application error caught by ErrorBoundary:', error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4 text-center">
          <div className="max-w-md space-y-4">
            <h1 className="font-serif text-3xl font-bold text-slate-900">
              Something went wrong
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              An unexpected error occurred while rendering this page. Please refresh or return to the home page.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white text-xs font-semibold rounded-[2px] transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
