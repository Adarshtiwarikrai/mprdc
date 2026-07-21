export default function ConfirmDialog({ text, onYes, onNo }) {
  return (
    <div className="modal-mask" onMouseDown={(e) => { if (e.target === e.currentTarget) onNo(); }}>
      <div className="dlg">
        <div className="dlg-title">
          <span>Confirm</span>
          <button className="x" onClick={onNo}>&#10005;</button>
        </div>
        <div className="dlg-body">
          <svg className="warn-ico" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="11" fill="#fef3e2" />
            <path d="M12 6v7" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="16.6" r="1.2" fill="#d97706" />
          </svg>
          <span>{text}</span>
        </div>
        <div className="dlg-actions">
          <button className="btn btn-ghost btn-sm" onClick={onNo}>Cancel</button>
          <button className="btn btn-primary btn-sm" onClick={onYes}>Yes, continue</button>
        </div>
      </div>
    </div>
  );
}
