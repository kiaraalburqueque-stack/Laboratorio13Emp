import './RequestStatus.css';

export default function RequestStatus({ loading, error, onRetry, loadingText = 'Cargando...' }) {
  if (loading) {
    return (
      <div className="request-status">
        <span className="spinner" aria-hidden="true" />
        <p>{loadingText}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="request-status request-status--error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn btn--primary" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    );
  }

  return null;
}
