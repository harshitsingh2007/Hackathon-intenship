/* eslint-disable react/prop-types */
export default function EmptyState({
  title = 'No matching jobs found',
  description = 'Try clearing your search keyword or adjusting the category filter.',
  onReset,
}) {
  return (
    <div className="empty-state" role="status">
      <h3>{title}</h3>
      <p>{description}</p>
      {typeof onReset === 'function' ? (
        <button type="button" onClick={onReset}>
          Reset Filters
        </button>
      ) : null}
    </div>
  );
}
