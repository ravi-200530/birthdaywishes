// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-pink-50">
          <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
            <div className="text-4xl mb-4">🧸</div>
            <h1 className="text-2xl font-bold text-pink-600 mb-4 font-dancing">Oops! A small glitch...</h1>
            <p className="text-gray-600 mb-6">The magic needs a quick recharge.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors"
            >
              Restart Magic ✨
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [scene, setScene] = React.useState(0); // 0: Rocket, 1: Birthday

  const handleRocketComplete = () => {
    // Add transition delay
    const element = document.getElementById('scene-container');
    if(element) {
        element.style.opacity = '0';
        setTimeout(() => {
            setScene(1);
            element.style.opacity = '1';
        }, 1000);
    } else {
        setScene(1);
    }
  };

  return (
    <div id="scene-container" className="w-full h-screen transition-opacity duration-1000" data-name="app" data-file="app.js">
      {scene === 0 && <RocketScene onComplete={handleRocketComplete} />}
      {scene === 1 && <BirthdayScene />}
      
      {/* Background Music Control (Visual Only - auto play blocked by browsers usually) */}
      <div className="fixed top-4 right-4 z-50 opacity-50 hover:opacity-100 transition-opacity">
         <div className="bg-white/30 backdrop-blur-md p-2 rounded-full cursor-pointer" title="Music On/Off">
            <div className="icon-music text-pink-600 text-xl"></div>
         </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);