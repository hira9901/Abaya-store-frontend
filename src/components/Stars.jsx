export default function Stars({ rating = 5, count }) {
  const full = Math.round(rating);
  return (
    <span className="stars" aria-label={`${rating} out of 5`}>
      {'★★★★★'.slice(0, full)}
      <span className="dim">{'★★★★★'.slice(full)}</span>
      {count != null && <small> ({count})</small>}
    </span>
  );
}
