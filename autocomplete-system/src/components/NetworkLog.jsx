import { useSyncExternalStore } from 'react';
import { getLogSnapshot, subscribeToLog } from '../services/mockApi.js';

const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const ms = String(date.getMilliseconds()).padStart(3, '0');
  return `${date.toLocaleTimeString([], { hour12: false })}.${ms}`;
};

/** Learning aid: shows when each request was SENT and in which order replies ARRIVED. */
export default function NetworkLog() {
  const log = useSyncExternalStore(subscribeToLog, getLogSnapshot);

  if (log.length === 0) return <p className="hint">No requests yet. Type something.</p>;

  return (
    <div className="log-wrap">
      <table className="log">
        <thead>
          <tr>
            <th>sent #</th>
            <th>time</th>
            <th>query</th>
            <th>status</th>
            <th>took</th>
            <th>arrived #</th>
          </tr>
        </thead>
        <tbody>
          {log.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.id}</td>
              <td>{formatTime(entry.startedAt)}</td>
              <td>"{entry.query}"</td>
              <td className={`log__status--${entry.status}`}>
                {entry.status}
                {entry.status === 'ok' ? ` (${entry.count})` : ''}
              </td>
              <td>{entry.ms == null ? '…' : `${entry.ms}ms`}</td>
              <td>{entry.arrival ?? '…'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
