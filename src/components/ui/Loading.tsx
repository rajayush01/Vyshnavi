/** Full-area loader: a milk bottle that fills up. No logo. */
const LoadingScreen = () => (
  <div role="status" className="flex min-h-screen w-full items-center justify-center bg-white">
    <span className="product-loader" aria-hidden="true" />
    <span className="sr-only">Loading products</span>
  </div>
);

export default LoadingScreen;
