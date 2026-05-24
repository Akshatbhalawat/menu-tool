import type { ReactNode } from "react";
import { ToolButton } from "./Controls";

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function Modal({
  title,
  children,
  onClose
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <section className="modal">
        <header>
          <h2>{title}</h2>
          <ToolButton label="Close" variant="ghost" onClick={onClose} />
        </header>
        {children}
      </section>
    </div>
  );
}

export function ConfirmDialog({
  message,
  onConfirm,
  onCancel
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="confirm">
      <p>{message}</p>
      <ToolButton label="Cancel" onClick={onCancel} />
      <ToolButton label="Confirm" variant="danger" onClick={onConfirm} />
    </div>
  );
}
