import React, { Component } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import IIMAhmedabadPage from './components/IIMpage.jsx';
import Navbar from './components/Navbar.jsx';
import NavigationMenu from './components/NavigationMenu.jsx';
import IIMBanner from './components/IIMBanner .jsx';
// Error Boundary for debugging
class ErrorBoundary extends Component {
  state = { hasError: false };

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Navbar />
        <NavigationMenu/>
        <IIMBanner/>
        <Routes>
          <Route path="/" element={<IIMAhmedabadPage />} />
          
        </Routes>
        <Footer />
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;