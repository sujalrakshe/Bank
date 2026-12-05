export default function Async({ state, children }) {
  if (state.loading) return <div className="state" role="status"><span className="spinner-border spinner-border-sm me-2" />Loading...</div>;
  if (state.error) return <div className="alert alert-danger" role="alert">{state.error}</div>;
  return children(state.data);
}
