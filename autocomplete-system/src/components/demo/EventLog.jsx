/** Learning aid: shows the component's event listeners firing. */
export default function EventLog({ events }) {
  if (events.length === 0) return <p className="hint">Events will appear here.</p>;
  return (
    <ol className="eventlog">
      {events.map((e) => (
        <li key={e.id}>
          <code>{e.name}</code> {e.detail}
        </li>
      ))}
    </ol>
  );
}