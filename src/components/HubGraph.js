import React, { useEffect, useState } from "react";
import { stackLayers } from "../data";

const SIZE = 560;
const C = SIZE / 2; // centre
const R_IN = 148; // layer ring
const R_OUT = 246; // tools ring
const SPREAD = (21 * Math.PI) / 180; // angular offset of each tool from its layer

const LOGS = [
  ["render.dashboard", "React", "60fps"],
  ["POST /api/orders", "DRF", "201"],
  ["query.inventory", "PostgreSQL", "12ms"],
  ["retry.sync", "Celery", "done"],
  ["dispatch.state", "Redux", "ok"],
  ["socket.emit", "Node.js", "ok"],
  ["sync.items", "SAP", "200 OK"],
  ["aggregate.users", "MongoDB", "ok"],
  ["auth.check", "RBAC", "allowed"],
  ["webhook.payment", "Stripe", "verified"],
  ["sync.stock", "Odoo", "200 OK"],
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = (e) => setReduced(e.matches);
    mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn);
    return () =>
      mq.removeEventListener ? mq.removeEventListener("change", fn) : mq.removeListener(fn);
  }, []);
  return reduced;
}

const polar = (r, a) => ({ x: C + r * Math.cos(a), y: C + r * Math.sin(a) });

function Packet({ edge, dur, begin, reverse, alt }) {
  return (
    <circle r={alt ? 2.6 : 3.4} className={"hub-packet" + (alt ? " hub-packet--alt" : "")}>
      <animateMotion
        dur={dur}
        begin={begin}
        repeatCount="indefinite"
        keyPoints={reverse ? "1;0" : "0;1"}
        keyTimes="0;1"
        calcMode="linear"
      >
        <mpath href={"#" + edge} xlinkHref={"#" + edge} />
      </animateMotion>
    </circle>
  );
}

export default function HubGraph() {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setTick((t) => t + 1), 1500);
    return () => clearInterval(id);
  }, [reduced]);

  const layers = stackLayers.map((l, i) => {
    const a = (i / stackLayers.length) * Math.PI * 2 - Math.PI / 2;
    return {
      ...l,
      ...polar(R_IN, a),
      tools: l.tools.map((name, k, arr) => ({
        name,
        ...polar(R_OUT, a + (arr.length === 1 ? 0 : ((k / (arr.length - 1)) * 2 - 1) * SPREAD)),
      })),
    };
  });

  const active = tick % layers.length;
  const log = [0, 1, 2].map((k) => LOGS[(tick + k) % LOGS.length]);

  return (
    <div
      className="hub"
      aria-label="Diagram: a full-stack core connected to five layers — Frontend (React, Redux), Backend (Django, Node.js), Database (PostgreSQL, MongoDB), Integrations (SAP, Zoho, Odoo, Stripe) and DevOps (Docker, AWS, Celery, Redis)"
    >
      <svg viewBox={`-24 -24 ${SIZE + 48} ${SIZE + 48}`} role="img" aria-hidden="true">
        <circle cx={C} cy={C} r={R_OUT} className="hub-orbit" />
        <circle cx={C} cy={C} r={R_IN} className="hub-orbit hub-orbit--inner" />

        {/* edges: core → layer, layer → tool */}
        {layers.map((l, i) => (
          <g key={"e" + i} className={i === active ? "is-active" : ""}>
            <path id={"el" + i} d={`M${C},${C} L${l.x},${l.y}`} className="hub-edge" />
            {l.tools.map((t, k) => (
              <path
                key={k}
                id={`et${i}-${k}`}
                d={`M${l.x},${l.y} L${t.x},${t.y}`}
                className="hub-edge hub-edge--outer"
              />
            ))}
          </g>
        ))}

        {!reduced && (
          <g>
            {layers.map((l, i) => (
              <g key={"p" + i}>
                <Packet edge={"el" + i} dur={`${1.9 + (i % 2) * 0.4}s`} begin={`-${i * 0.4}s`} reverse={i % 2} />
                <Packet edge={"el" + i} dur={`${2.3 + (i % 3) * 0.3}s`} begin={`-${1 + i * 0.3}s`} reverse={!(i % 2)} alt />
                {l.tools.map((_, k) => (
                  <Packet
                    key={k}
                    edge={`et${i}-${k}`}
                    dur={`${1.6 + ((i + k) % 3) * 0.35}s`}
                    begin={`-${(i + k) * 0.3}s`}
                    reverse={(i + k) % 2}
                    alt={k === 1}
                  />
                ))}
              </g>
            ))}
          </g>
        )}

        {layers.map((l, i) =>
          l.tools.map((t) => {
            const w = Math.max(62, t.name.length * 8.4 + 26);
            return (
              <g key={t.name} className={"hub-node" + (i === active ? " is-active" : "")}>
                <rect x={t.x - w / 2} y={t.y - 16} width={w} height="32" rx="16" />
                <text x={t.x} y={t.y + 4.5} textAnchor="middle">
                  {t.name}
                </text>
              </g>
            );
          })
        )}

        {layers.map((l, i) => (
          <g key={l.title} className={"hub-layer" + (i === active ? " is-active" : "")}>
            <rect x={l.x - 56} y={l.y - 24} width="112" height="48" rx="12" />
            <text x={l.x} y={l.y - 3} textAnchor="middle" className="hub-layer-title">
              {l.title}
            </text>
            <text x={l.x} y={l.y + 13} textAnchor="middle" className="hub-layer-sub">
              {l.sub}
            </text>
          </g>
        ))}

        <g className="hub-core">
          <circle cx={C} cy={C} r="54" className="hub-core-pulse" />
          <rect x={C - 62} y={C - 32} width="124" height="64" rx="16" />
          <text x={C} y={C - 4} textAnchor="middle" className="hub-core-title">
            rajan.core
          </text>
          <text x={C} y={C + 15} textAnchor="middle" className="hub-core-sub">
            full-stack
          </text>
        </g>
      </svg>

      <div className="hub-log" aria-hidden="true">
        {log.map(([op, target, status], k) => (
          <div key={tick + k} className="hub-log-line">
            <span className="dim">›</span> {op} <span className="dim">→</span> <span className="hub-log-target">{target}</span>
            <span className="ok">{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
