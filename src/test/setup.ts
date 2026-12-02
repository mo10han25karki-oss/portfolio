import "@testing-library/jest-dom/vitest"

// jsdom lacks these browser APIs; components use them for animations and theming.
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
Object.defineProperty(window, "IntersectionObserver", { writable: true, value: IO })
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  }),
})
window.scrollTo = () => {}
