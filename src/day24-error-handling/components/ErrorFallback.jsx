function ErrorFallback({ error, resetError }) {
  return (
    <div className="error-fallback">
      <h2>Oops! Something went wrong.</h2>
      <p>{error?.message || "An unexpected error occurred."}</p>
      <button onClick={resetError}>Try Again</button>
    </div>
  );
}

export default ErrorFallback;
