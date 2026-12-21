import React from "react";

export function SectionHead({ num, label, title, children }: { num: string; label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="section-head-v2" data-sr>
      <div className="section-mark"><span className="arr" /><span className="num">{num}</span><span>· {label}</span></div>
      <div className="head-left">
        <h2 className="h2-display">{title}</h2>
        {children && <p className="h2-lede">{children}</p>}
      </div>
    </header>
  );
}
