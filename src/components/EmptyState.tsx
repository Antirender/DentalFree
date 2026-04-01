interface Props {
  title?: string;
  message?: string;
}

export default function EmptyState({
  title = 'No providers found',
  message = 'Try adjusting your search or filters.',
}: Props) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">∅</div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
