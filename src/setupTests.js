// Adds custom jest matchers such as toBeInTheDocument().
import '@testing-library/jest-dom';

// jsdom does not implement scrolling; stub it so ScrollToTop can run in tests.
window.scrollTo = jest.fn();
Element.prototype.scrollIntoView = jest.fn();
