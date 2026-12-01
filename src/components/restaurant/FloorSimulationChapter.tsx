import { useCallback, useEffect, useRef, useState } from "react";
import {
  createInitialTables,
  STAGE_META,
  STAGE_TO_TELEMETRY_MAX,
  TELEMETRY_12_STEPS,
  type RestaurantTable,
} from "../../data/restaurant";
import { useMeeting } from "../../context/MeetingContext";
import { useWhatsApp } from "../../context/WhatsAppContext";
import { SmartLink } from "../shell/SmartLink";

function createStageOneTables(): RestaurantTable[] {
  return createInitialTables().map((t) =>
    t.id === "04" ? { ...t, status: "occupied", hasGuests: true, minutes: 1 } : t
  );
}

function getStatusLabel(t: RestaurantTable): string {
  switch (t.status) {
    case "occupied":
      return `Occupied \u2022 ${String(t.minutes).padStart(2, "0")}:00`;
    case "awaiting_waiter":
      return "Awaiting Waiter \u2022 15:00";
    case "attended":
      return "Attended";
    case "awaiting_cleaning":
      return "Awaiting Cleaning";
    case "ready":
      return "Ready";
    default:
      return "Available";
  }
}

export function FloorSimulationChapter() {
  const { openWhatsApp } = useWhatsApp();
  const { openMeetingModal } = useMeeting();

  const [tables, setTables] = useState<RestaurantTable[]>(createStageOneTables);
  const [stage, setStage] = useState<number>(1);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [waiterPos, setWaiterPos] = useState({ x: 16, y: 14 });
  const [cleanerPos, setCleanerPos] = useState({ x: 44, y: 14 });
  const [toast, setToast] = useState({ visible: false, title: "", subtitle: "" });
  const [statusBanner, setStatusBanner] = useState(
    "Guests arrive at Table 04. Computer vision detects occupancy & starts simulated timer."
  );
  const [turnoverCount, setTurnoverCount] = useState(0);
  const [totalAlerts, setTotalAlerts] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const accelTimerRef = useRef<number | null>(null);
  const autoPlayTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const tablesRef = useRef(tables);
  tablesRef.current = tables;

  const clearTimers = useCallback(() => {
    if (accelTimerRef.current !== null) {
      window.clearInterval(accelTimerRef.current);
      accelTimerRef.current = null;
    }
    if (autoPlayTimerRef.current !== null) {
      window.clearTimeout(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const startStage = useCallback(
    (targetStage: number, keepPlaying = false) => {
      clearTimers();
      isPlayingRef.current = keepPlaying;
      setIsPlaying(keepPlaying);
      setStage(targetStage);

      const scheduleNext = (delayMs: number, nextStage: number) => {
        if (!isPlayingRef.current) return;
        if (autoPlayTimerRef.current !== null) {
          window.clearTimeout(autoPlayTimerRef.current);
        }
        autoPlayTimerRef.current = window.setTimeout(() => {
          if (!isPlayingRef.current) return;
          if (nextStage <= 6) {
            startStage(nextStage, true);
          } else {
            isPlayingRef.current = false;
            setIsPlaying(false);
          }
        }, delayMs);
      };

      const t4Snapshot = tablesRef.current.find((t) => t.id === "04") || { x: 49, y: 58 };

      if (targetStage === 1) {
        setTables(createStageOneTables());
        setWaiterPos({ x: 16, y: 14 });
        setCleanerPos({ x: 44, y: 14 });
        setToast({ visible: false, title: "", subtitle: "" });
        setStatusBanner(
          "Guests arrive at Table 04. Computer vision detects occupancy & starts simulated timer."
        );
        scheduleNext(2400, 2);
      } else if (targetStage === 2) {
        setTables((prev) =>
          prev.map((t) =>
            t.id === "04" ? { ...t, status: "occupied", hasGuests: true, minutes: 2 } : t
          )
        );
        setToast({ visible: false, title: "", subtitle: "" });
        setStatusBanner("Accelerated simulated 15-minute clock tracking Table 04 wait time...");

        let simulatedMinutes = 2;
        accelTimerRef.current = window.setInterval(() => {
          simulatedMinutes += 3;
          if (simulatedMinutes >= 15) {
            if (accelTimerRef.current !== null) {
              window.clearInterval(accelTimerRef.current);
              accelTimerRef.current = null;
            }
            setTables((prev) =>
              prev.map((t) =>
                t.id === "04"
                  ? { ...t, status: "awaiting_waiter", hasGuests: true, minutes: 15 }
                  : t
              )
            );
            setTotalAlerts((c) => c + 1);
            setToast({
              visible: true,
              title: "Service alert: Table 04",
              subtitle: "15-minute threshold reached without waiter attendance.",
            });
            setStatusBanner(
              "15-minute wait reached. Status: Awaiting waiter. Notification triggered."
            );
            scheduleNext(2600, 3);
          } else {
            const mins = simulatedMinutes;
            setTables((prev) =>
              prev.map((t) => (t.id === "04" ? { ...t, minutes: mins } : t))
            );
          }
        }, 300);
      } else if (targetStage === 3) {
        setTables((prev) =>
          prev.map((t) =>
            t.id === "04" ? { ...t, status: "attended", hasGuests: true } : t
          )
        );
        setWaiterPos({ x: t4Snapshot.x - 6, y: t4Snapshot.y - 6 });
        setToast({ visible: false, title: "", subtitle: "" });
        setStatusBanner("Waiter assigned & responds. Table 04 status: Attended.");
        scheduleNext(2300, 4);
      } else if (targetStage === 4) {
        setWaiterPos({ x: 16, y: 14 });
        setTables((prev) =>
          prev.map((t) =>
            t.id === "04"
              ? { ...t, hasGuests: false, status: "awaiting_cleaning", minutes: 0 }
              : t
          )
        );
        setToast({
          visible: true,
          title: "Table 04 requires cleaning.",
          subtitle: "Guests left. Cleaning notification dispatched.",
        });
        setStatusBanner("Guests leave Table 04. Status: Awaiting cleaning.");
        scheduleNext(2400, 5);
      } else if (targetStage === 5) {
        setTables((prev) =>
          prev.map((t) =>
            t.id === "04" ? { ...t, hasGuests: false, status: "ready" } : t
          )
        );
        setCleanerPos({ x: t4Snapshot.x + 6, y: t4Snapshot.y - 6 });
        setToast({ visible: false, title: "", subtitle: "" });
        setTurnoverCount((c) => Math.max(1, c + 1));
        setStatusBanner("Cleaning completed. Table 04 status: Ready for new seating.");
        scheduleNext(2400, 6);
      } else if (targetStage === 6) {
        setCleanerPos({ x: 44, y: 14 });
        setTables((prev) =>
          prev.map((t) =>
            t.id === "04" ? { ...t, status: "available", hasGuests: false, minutes: 0 } : t
          )
        );
        setTotalAlerts((c) => Math.max(1, c));
        setTurnoverCount((c) => Math.max(1, c));
        setToast({ visible: false, title: "", subtitle: "" });
        setStatusBanner("Full lifecycle complete. Table 04 is Available again.");
        isPlayingRef.current = false;
        setIsPlaying(false);
      }
    },
    [clearTimers]
  );

  const handlePlayPause = () => {
    if (isPlaying) {
      clearTimers();
      isPlayingRef.current = false;
      setIsPlaying(false);
    } else {
      startStage(stage === 6 ? 1 : stage, true);
    }
  };

  const handleSkip = () => {
    const next = stage < 6 ? stage + 1 : 1;
    startStage(next, false);
  };

  const handleReset = () => {
    setTotalAlerts(0);
    setTurnoverCount(0);
    setSelectedTableId(null);
    startStage(1, false);
  };

  const handleSelectTable = (tableId: string) => {
    clearTimers();
    isPlayingRef.current = false;
    setIsPlaying(false);
    setSelectedTableId(tableId);
  };

  const handleTableAction = (action: "arrive" | "delay" | "attend" | "leave" | "clean" | "close") => {
    clearTimers();
    isPlayingRef.current = false;
    setIsPlaying(false);

    if (action === "close" || !selectedTableId) {
      setSelectedTableId(null);
      return;
    }

    const target = tables.find((t) => t.id === selectedTableId);
    if (!target) {
      setSelectedTableId(null);
      return;
    }

    if (action === "arrive") {
      setTables((prev) =>
        prev.map((t) =>
          t.id === selectedTableId ? { ...t, status: "occupied", hasGuests: true, minutes: 1 } : t
        )
      );
      setStatusBanner(`Guests arrived at ${target.label}. Status: Occupied.`);
    } else if (action === "delay") {
      setTables((prev) =>
        prev.map((t) =>
          t.id === selectedTableId
            ? { ...t, status: "awaiting_waiter", hasGuests: true, minutes: 15 }
            : t
        )
      );
      setTotalAlerts((c) => c + 1);
      setToast({
        visible: true,
        title: `Service alert: ${target.label}`,
        subtitle: "15m wait threshold reached.",
      });
      setStatusBanner(`${target.label} waiting for waiter.`);
    } else if (action === "attend") {
      setTables((prev) =>
        prev.map((t) =>
          t.id === selectedTableId ? { ...t, status: "attended", hasGuests: true } : t
        )
      );
      setWaiterPos({ x: target.x - 5, y: target.y - 5 });
      setToast({ visible: false, title: "", subtitle: "" });
      setStatusBanner(`${target.label} attended by waiter.`);
    } else if (action === "leave") {
      setTables((prev) =>
        prev.map((t) =>
          t.id === selectedTableId
            ? { ...t, status: "awaiting_cleaning", hasGuests: false, minutes: 0 }
            : t
        )
      );
      setToast({
        visible: true,
        title: `${target.label} requires cleaning.`,
        subtitle: "Cleaning team notified.",
      });
      setStatusBanner(`${target.label} marked Awaiting cleaning.`);
    } else if (action === "clean") {
      setTables((prev) =>
        prev.map((t) =>
          t.id === selectedTableId ? { ...t, status: "available", hasGuests: false } : t
        )
      );
      setCleanerPos({ x: target.x + 5, y: target.y - 5 });
      setTurnoverCount((c) => c + 1);
      setToast({ visible: false, title: "", subtitle: "" });
      setStatusBanner(`${target.label} cleaned and Available.`);
    }
  };

  const occupiedCount = tables.filter((t) =>
    ["occupied", "awaiting_waiter", "attended"].includes(t.status)
  ).length;
  const availableCount = tables.filter((t) => ["available", "ready"].includes(t.status)).length;
  const waitingCount = tables.filter((t) => t.status === "awaiting_waiter").length;
  const cleaningCount = tables.filter((t) => t.status === "awaiting_cleaning").length;

  const activeTelemetryMax = STAGE_TO_TELEMETRY_MAX[stage] || 4;
  const stageMeta = STAGE_META[stage] || STAGE_META[1];

  return (
    <>
      <section
        className="sim-chapter-header"
        id="chapter-simulation"
        data-scene-index="CH 02 | 03"
        aria-labelledby="sim-heading"
      >
        <div className="container">
          <div className="concept-pill">Conceptual Demonstration // Simulated Environment Only</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "1.5rem",
            }}
          >
            <div>
              <span className="eyebrow-editorial">
                Chapter 02 // Interactive Floor Simulation
              </span>
              <h2
                className="serif-display"
                id="sim-heading"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4.6rem)", textTransform: "uppercase" }}
              >
                TOP-DOWN FLOOR INTELLIGENCE.
              </h2>
              <p className="lead-copy" style={{ marginTop: "0.75rem" }}>
                Not connected to live CCTV cameras or deployed in a restaurant. Zero facial
                recognition or customer identity tracking.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <SmartLink to="#chapter-solution" className="btn btn--outline btn--sm">
                Chapter 03: Architecture &darr;
              </SmartLink>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                id="sim-book-meeting-btn"
                onClick={() => openMeetingModal("Restaurant Intelligence Demo")}
              >
                Book a Meeting
              </button>
              <button
                type="button"
                className="btn btn--crimson btn--sm"
                onClick={() =>
                  openWhatsApp("Hi Wynx Solutions, I'd like to discuss the Restaurant Intelligence solution.")
                }
              >
                Discuss This Solution
              </button>
            </div>
          </div>

          <div className="sim-value-strip" aria-label="Core restaurant vision capabilities">
            <article className="sim-value-card">
              <span className="sim-value-card__kicker">01 // Automated Escalation</span>
              <h3 className="sim-value-card__title">Dwell Threshold Tracking</h3>
              <p className="sim-value-card__desc">
                Starts per-table wait timers on arrival and triggers deterministic alerts when the 15-minute limit passes.
              </p>
            </article>
            <article className="sim-value-card">
              <span className="sim-value-card__kicker">02 // Staff Dispatch</span>
              <h3 className="sim-value-card__title">Closed-Loop Handoffs</h3>
              <p className="sim-value-card__desc">
                Routes waiter attention during delays and dispatches clearing teams immediately after guests depart.
              </p>
            </article>
            <article className="sim-value-card">
              <span className="sim-value-card__kicker">03 // Privacy Geometry</span>
              <h3 className="sim-value-card__title">Zero Facial Recognition</h3>
              <p className="sim-value-card__desc">
                Reads anonymous table zones and seat presence purely from spatial geometry — zero customer tracking.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="sim-section"
        id="restaurant-walkthrough"
        data-scene-index="CH 02 | 03"
        aria-label="Interactive Restaurant Operations Simulation"
      >
        <div className="container">
          <div className="sim-topbar">
            <div
              className="sim-stage-pills"
              id="sim-stage-pills"
              role="tablist"
              aria-label="Simulation steps"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="tab"
                  aria-selected={stage === n}
                  className={`sim-stage-pill ${
                    stage === n ? "is-active" : n < stage ? "is-done" : ""
                  }`}
                  onClick={() => startStage(n, false)}
                >
                  {STAGE_META[n].pill}
                </button>
              ))}
            </div>

            <div className="sim-transport">
              <button
                type="button"
                className="btn btn--crimson btn--sm"
                id="sim-play-pause-btn"
                aria-pressed={isPlaying}
                onClick={handlePlayPause}
              >
                {isPlaying ? "\u23F8 Pause" : "\u25B6 Start"}
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                id="sim-skip-btn"
                onClick={handleSkip}
              >
                &#9197; Skip
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                id="sim-restart-btn"
                onClick={handleReset}
              >
                &#8634; Reset
              </button>
            </div>
          </div>

          <div className="sim-arena">
            <div className="sim-console-grid">
              <div className="sim-floor-pane">
                <div className="sim-cam-bar">
                  <span className="sim-cam-bar__live">
                    <i aria-hidden="true" />
                    CAM-01 // OVERHEAD FLOOR PLAN (SIMULATED)
                  </span>
                  <span className="sim-cam-bar__hint">
                    07 MONITORED ZONES &middot; CLICK ANY TABLE TO TEST
                  </span>
                </div>

                <div className="sim-floor-wrap" id="sim-floor-wrap">
                  <svg
                    className="sim-dispatch-svg"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {Math.hypot(waiterPos.x - 16, waiterPos.y - 14) > 2 && (
                      <>
                        <line
                          x1={16}
                          y1={14}
                          x2={waiterPos.x}
                          y2={waiterPos.y}
                          className="sim-dispatch-line sim-dispatch-line--waiter"
                        />
                        <circle
                          cx={waiterPos.x}
                          cy={waiterPos.y}
                          r="1.5"
                          className="sim-dispatch-node"
                        />
                      </>
                    )}
                    {Math.hypot(cleanerPos.x - 44, cleanerPos.y - 14) > 2 && (
                      <>
                        <line
                          x1={44}
                          y1={14}
                          x2={cleanerPos.x}
                          y2={cleanerPos.y}
                          className="sim-dispatch-line sim-dispatch-line--cleaner"
                        />
                        <circle
                          cx={cleanerPos.x}
                          cy={cleanerPos.y}
                          r="1.5"
                          className="sim-dispatch-node"
                        />
                      </>
                    )}
                  </svg>

                  <div className="sim-zone-marker sim-zone-marker--station">
                    Waiter &amp; Cleaning Station
                  </div>
                  <div className="sim-zone-marker sim-zone-marker--kitchen">Kitchen Pass</div>
                  <div className="sim-zone-marker sim-zone-marker--entrance">Dining Entrance</div>

                  {tables.map((t) => {
                    const statusLabel = getStatusLabel(t);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        className={`sim-table-island${selectedTableId === t.id ? " is-selected" : ""}`}
                        style={{ left: `${t.x}%`, top: `${t.y}%` }}
                        data-sim-table={t.id}
                        data-status={t.status}
                        data-has-guests={String(t.hasGuests)}
                        aria-label={`${t.label}: ${statusLabel}`}
                        onClick={() => handleSelectTable(t.id)}
                      >
                        <span className="sim-table-cv" aria-hidden="true" />
                        <span className="sim-chair sim-chair--top" aria-hidden="true" />
                        <span className="sim-chair sim-chair--bottom" aria-hidden="true" />
                        <span className="sim-chair sim-chair--left" aria-hidden="true" />
                        <span className="sim-chair sim-chair--right" aria-hidden="true" />
                        <span className="sim-guest sim-guest--1" aria-hidden="true" />
                        <span className="sim-guest sim-guest--2" aria-hidden="true" />

                        <div className="sim-table-surface">
                          <strong style={{ fontSize: "12px" }}>T-{t.id}</strong>
                          {(t.status === "occupied" || t.status === "awaiting_waiter") && (
                            <span style={{ fontSize: "10px", color: "#FFFFFF", fontWeight: 600 }}>
                              {String(t.minutes).padStart(2, "0")}:00
                            </span>
                          )}
                        </div>
                        <span className="sim-table-badge">{statusLabel}</span>
                      </button>
                    );
                  })}

                  <div
                    className="sim-staff-avatar sim-staff-avatar--waiter"
                    style={{ left: `${waiterPos.x}%`, top: `${waiterPos.y}%` }}
                  >
                    <span>WAITER</span>
                  </div>

                  <div
                    className="sim-staff-avatar sim-staff-avatar--cleaner"
                    style={{ left: `${cleanerPos.x}%`, top: `${cleanerPos.y}%` }}
                  >
                    <span>CLEANING</span>
                  </div>

                  <div
                    className="sim-table-dock"
                    id="sim-table-dock"
                    hidden={!selectedTableId}
                    role="region"
                    aria-label="Selected table manual controls"
                  >
                    {selectedTableId && (
                      <>
                        <span className="sim-table-dock__title">
                          Manual Override &mdash; Table {selectedTableId}
                        </span>
                        <div className="sim-table-dock__actions">
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => handleTableAction("arrive")}
                          >
                            Guests Arrive
                          </button>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => handleTableAction("delay")}
                          >
                            15m Wait Alert
                          </button>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => handleTableAction("attend")}
                          >
                            Assign Waiter
                          </button>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => handleTableAction("leave")}
                          >
                            Guests Leave
                          </button>
                          <button
                            type="button"
                            className="btn btn--crimson btn--sm"
                            onClick={() => handleTableAction("clean")}
                          >
                            Mark Clean
                          </button>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            aria-label="Close manual table control"
                            onClick={() => handleTableAction("close")}
                          >
                            &times;
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="sim-state-legend" aria-label="All six simulated table states">
                  <span className="sim-legend-item">
                    <i data-state="available" /> Available
                  </span>
                  <span className="sim-legend-item">
                    <i data-state="occupied" /> Occupied
                  </span>
                  <span className="sim-legend-item">
                    <i data-state="awaiting_waiter" /> Awaiting Waiter
                  </span>
                  <span className="sim-legend-item">
                    <i data-state="attended" /> Attended
                  </span>
                  <span className="sim-legend-item">
                    <i data-state="awaiting_cleaning" /> Awaiting Cleaning
                  </span>
                  <span className="sim-legend-item">
                    <i data-state="ready" /> Ready
                  </span>
                </div>
              </div>

              <aside className="sim-sidebar" aria-label="Operational telemetry and alerts">
                <div className="sim-stage-card">
                  <div className="sim-stage-card__meta">
                    <span>STAGE 0{stage} / 06</span>
                    <span className={isPlaying ? "is-playing" : ""}>
                      {isPlaying ? "AUTO-PLAY ACTIVE" : "INTERACTIVE"}
                    </span>
                  </div>
                  <strong className="sim-stage-card__title" id="sim-hud-title">
                    {stageMeta.title}
                  </strong>
                  <span className="sim-stage-card__desc" id="sim-hud-status">
                    {statusBanner}
                  </span>
                  <div className="sim-stage-card__cta">
                    <button
                      type="button"
                      className="btn btn--crimson btn--sm"
                      id="sim-primary-action"
                      onClick={handleSkip}
                    >
                      {stageMeta.cta}
                    </button>
                  </div>

                  <div
                    className={`sim-inline-alert${toast.visible ? " is-visible" : ""}`}
                    role="status"
                    aria-live="polite"
                  >
                    <span className="sim-inline-alert__kicker">
                      {toast.visible ? "Simulated Escalation Alert" : "Notification Bus Nominal"}
                    </span>
                    <strong className="sim-inline-alert__title">
                      {toast.visible ? toast.title : "Monitoring all 07 floor zones"}
                    </strong>
                    <span className="sim-inline-alert__sub">
                      {toast.visible
                        ? toast.subtitle
                        : "15-minute threshold and clearing triggers armed."}
                    </span>
                  </div>
                </div>

                <div className="sim-insights-strip" aria-label="Simulated operational metrics">
                  <div className="sim-insight-cell">
                    <div className="sim-insight-cell__label">Occupied</div>
                    <div className="sim-insight-cell__val" id="dash-occupied">
                      {occupiedCount} / {tables.length}
                    </div>
                  </div>
                  <div className="sim-insight-cell">
                    <div className="sim-insight-cell__label">Available</div>
                    <div className="sim-insight-cell__val" id="dash-available">
                      {availableCount}
                    </div>
                  </div>
                  <div className={`sim-insight-cell${waitingCount > 0 ? " is-alert" : ""}`}>
                    <div className="sim-insight-cell__label">Waiting</div>
                    <div className="sim-insight-cell__val" id="dash-waiting">
                      {waitingCount} ({totalAlerts} total)
                    </div>
                  </div>
                  <div className="sim-insight-cell">
                    <div className="sim-insight-cell__label">Cleaning</div>
                    <div className="sim-insight-cell__val" id="dash-cleaning">
                      {cleaningCount}
                    </div>
                  </div>
                  <div className="sim-insight-cell">
                    <div className="sim-insight-cell__label">Response</div>
                    <div className="sim-insight-cell__val" id="dash-response">
                      1m 42s (sim)
                    </div>
                  </div>
                  <div className="sim-insight-cell">
                    <div className="sim-insight-cell__label">Turnover</div>
                    <div className="sim-insight-cell__val" id="dash-turnover">
                      {turnoverCount} turned
                    </div>
                  </div>
                </div>

                <div className="sim-event-section">
                  <div className="sim-event-header">
                    <span>AI Event Feed</span>
                    <span>{activeTelemetryMax} / {TELEMETRY_12_STEPS.length}</span>
                  </div>
                  <div
                    className="sim-telemetry-trail"
                    id="sim-telemetry-trail"
                    aria-label="12-step simulated computer vision event sequence"
                  >
                    {TELEMETRY_12_STEPS.map((lbl, idx) => {
                      const isReached = idx < activeTelemetryMax;
                      const isLatest = idx === activeTelemetryMax - 1;
                      return (
                        <span
                          key={lbl}
                          className={`sim-telemetry-chip${isReached ? " is-active" : ""}${
                            isLatest ? " is-current" : ""
                          }`}
                        >
                          <i aria-hidden="true" />
                          <span>{lbl}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </div>

          <div className="sim-footnote">
            <span>
              Simulated demonstration only &mdash; accelerated clock for concept walkthrough. Zero
              facial recognition or identity tracking.
            </span>
            <span>Click any table (T-01 to T-07) to trigger manual states directly.</span>
          </div>
        </div>
      </section>
    </>
  );
}
