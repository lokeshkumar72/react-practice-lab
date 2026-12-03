function Alert({ type = "info", children, onClose }) {
  return (
    <div className={`alert alert-${type}`} role="alert">
      <div className="alert-content">
        {children}
      </div>

      {onClose && (
        <button
          className="alert-close"
          type="button"
          onClick={onClose}
          aria-label="Close alert"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default Alert;
