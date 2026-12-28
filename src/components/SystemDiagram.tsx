import { useTexts } from '../i18n';

function Node({ name, note }: { name: string; note: string }) {
  return (
    <div className="diagram__node">
      <strong>{name}</strong>
      <span>{note}</span>
    </div>
  );
}

export function SystemDiagram() {
  const { diagram } = useTexts();
  return (
    <div
      className="diagram"
      role="group"
      aria-label={diagram.label}
    >
      <div className="diagram__row">
        <Node name="Salesforce" note={diagram.records} />
        <Node name="ServiceNow" note={diagram.tickets} />
      </div>
      <div className="diagram__pipe" />
      <div className="diagram__center">
        <strong>{diagram.center}</strong>
        <span>{diagram.centerNote}</span>
      </div>
      <div className="diagram__pipe" />
      <div className="diagram__row">
        <Node name="Avaya" note={diagram.calls} />
        <Node name="Cisco" note={diagram.calls} />
        <Node name={diagram.chat} note={diagram.messages} />
      </div>
    </div>
  );
}
