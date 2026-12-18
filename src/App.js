import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

/** Page shell: skip link, site header, routed content and footer. */
function App() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
