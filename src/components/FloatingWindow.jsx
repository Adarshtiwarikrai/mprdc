import { useEffect, useRef, useState } from 'react';

export default function FloatingWindow({ title, link, initial, z, onFocus, onClose, children }) {
  const winRef = useRef(null);
  const [pos, setPos] = useState({ x: initial?.x ?? 110, y: initial?.y ?? 16 });
  const [minimized, setMinimized] = useState(false);
  const drag = useRef(null);

  useEffect(() => {
    function move(e) {
      if (!drag.current) return;
      setPos({
        x: e.clientX - drag.current.dx,
        y: Math.max(0, e.clientY - drag.current.dy),
      });
    }
    function up() { drag.current = null; }
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
  }, []);

  function startDrag(e) {
    if (e.target.closest('button') || e.target.closest('a')) return;
    drag.current = {
      dx: e.clientX - winRef.current.offsetLeft,
      dy: e.clientY - winRef.current.offsetTop,
    };
    onFocus?.();
    e.preventDefault();
  }

  return (
    <div
      ref={winRef}
      className={'fwin' + (minimized ? ' minimized' : '')}
      style={{ left: pos.x, top: pos.y, zIndex: z }}
      onMouseDown={onFocus}
    >
      <div className="fwin-title" onMouseDown={startDrag}>
        <span>{title}</span>
        {link
          ? <a href="#" className="ft-link" onClick={(e) => e.preventDefault()}>{link}</a>
          : <span className="ft-link" />}
        <span className="ft-btns">
          <button onClick={() => setMinimized((m) => !m)}>&#8211;</button>
          <button onClick={onClose}>&#10005;</button>
        </span>
      </div>
      <div className="fwin-body">{children}</div>
    </div>
  );
}
