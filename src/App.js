import { useState } from "react";

const C = {
  bg: "white",
  surface: "white",
  card: "whitesmoke",
  cardHover: "#222740",
  border: "#252a3d",
  borderLight: "#2e3555",
  primary: "#4f8ef7",
  green: "#3ecf8e",
  orange: "#f79d4f",
  red: "#f74f6a",
  purple: "#9b6df7",
  yellow: "#f7d74f",
  cyan: "#4fcff7",
  text: "black",
  muted: "black",
  dim: "#000000",
};

const COMPONENTS = {
  package: {
    id: "package",
    label: "Package",
    color: C.orange,
    breadcrumb: ["acme"],
    hasEdit: false,
    hasTranslations: false,
    navCards: [
      { icon: "schema", label: "Models", count: 12, color: C.primary, category: "navigation" },
      { icon: "code", label: "Controllers", count: 7, color: C.cyan, category: "navigation" },
      { icon: "view_quilt", label: "Views", count: 23, color: C.purple, category: "navigation" },
      { icon: "alt_route", label: "Routes", count: 18, color: C.orange, category: "navigation" },
      { icon: "menu_open", label: "Menus", count: 4, color: C.yellow, category: "navigation" },
      { icon: "folder", label: "Initial data", count: 3, color: C.red, category: "actions" },
      { icon: "folder_shared", label: "Demo data", count: 5, color: C.red, category: "actions" },
    ],
  },
  model: {
    id: "model",
    label: "Model",
    color: C.primary,
    breadcrumb: ["acme", "Contact"],
    hasEdit: true,
    hasTranslations: true,
    navCards: [
      { icon: "view_quilt", label: "Views", count: 6, color: C.purple, category: "navigation" },
      { icon: "account_tree", label: "Workflows", count: 2, color: C.cyan, category: "actions" },
      { icon: "manage_accounts", label: "Roles", count: 4, color: C.orange, category: "actions" },
      { icon: "policy", label: "Policies", count: 8, color: C.yellow, category: "actions" },
      { icon: "bolt", label: "Actions", count: 11, color: C.red, category: "actions" },
    ],
  },
  view: {
    id: "view",
    label: "Vue",
    color: C.purple,
    breadcrumb: ["acme", "Contact", "list_view"],
    hasEdit: true,
    hasTranslations: true,
    management: [],
    navCards: [],
  },
  menu: {
    id: "menu",
    label: "Menu",
    color: C.yellow,
    breadcrumb: ["acme", "main_menu"],
    hasEdit: true,
    hasTranslations: true,
    management: [],
    navCards: [],
  },
  controller: {
    id: "controller",
    label: "Controller",
    color: C.cyan,
    breadcrumb: ["acme", "ContactController"],
    hasEdit: true,
    hasTranslations: true,
    management: [],
    navCards: [
      // { icon: "call_received", label: "Requests", count: 5, color: C.cyan },
      //{ icon: "call_made", label: "Responses", count: 5, color: C.purple },
      // { icon: "translate", label: "Translations", count: 3, color: C.green },
    ],
  },
  route: {
    id: "route",
    label: "Route",
    color: C.green,
    breadcrumb: ["acme", "GET /contacts"],
    hasEdit: false,
    hasTranslations: false,
    management: [],
    navCards: [],
  },
};

// ── Icon (Material Symbols via ligatures) ──────────────────────
function Icon({ name, size = 18, color = C.muted }) {
  return (
    <span style={{
      fontFamily: "Material Symbols Outlined",
      fontSize: size,
      color,
      lineHeight: 1,
      userSelect: "none",
      display: "inline-flex",
      alignItems: "center",
    }}>{name}</span>
  );
}

// ── Breadcrumb + Header Actions ────────────────────────────────
function InnerHeader({ comp }) {
  const [editHovered, setEditHovered] = useState(false);
  const [trHovered, setTrHovered] = useState(false);

  return (
    <div style={{
      flex: "0 0 9%",
      minHeight: 48,
      background: C.card,
      borderBottom: `1px solid ${C.border}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 16px",
      flexShrink: 0,
    }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <Icon name="home" size={14} color={C.muted} />
        {comp.breadcrumb.map((seg, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {i > 0 && <Icon name="chevron_right" size={14} color={C.dim} />}
            <span style={{
              fontFamily: "monospace",
              fontSize: 12,
              color: i === comp.breadcrumb.length - 1 ? comp.color : C.muted,
              fontWeight: i === comp.breadcrumb.length - 1 ? 600 : 400,
            }}>{seg}</span>
          </span>
        ))}
      </div>

      {/* Common actions — Edit + Translations */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {comp.hasEdit && (
          <button
            onMouseEnter={() => setEditHovered(true)}
            onMouseLeave={() => setEditHovered(false)}
            title="This is a helper on the edit action"
            style={{
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: editHovered ? comp.color + "22" : "transparent",
              border: `1px solid ${editHovered ? comp.color + "55" : "transparent"}`,
              borderRadius: 6,
              cursor: "pointer",
              transition: "all .2s",
              helperText: "Edit this component (breadcrumb action)",
            }}>
            <Icon name="edit" size={16} color={editHovered ? comp.color : C.muted} />
          </button>
        )}
        {comp.hasTranslations && (
          <button
            onMouseEnter={() => setTrHovered(true)}
            onMouseLeave={() => setTrHovered(false)}
            title="This is a helper on the translations action"
            style={{
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: trHovered ? C.green + "22" : "transparent",
              border: `1px solid ${trHovered ? C.green + "55" : "transparent"}`,
              borderRadius: 6,
              cursor: "pointer",
              transition: "all .2s",
            }}>
            <Icon name="translate" size={16} color={trHovered ? C.green : C.muted} />
          </button>
        )}

      </div>
    </div>
  );
}

// ── Navigation Bar (categorized) ───────────────────────────────
function NavigationBar({ cards }) {
  const [hovered, setHovered] = useState(null);

  const navigationCards = cards.filter(c => c.category === "navigation");
  const actionCards = cards.filter(c => c.category === "actions");

  const renderCardItem = (item) => (
    <button
      key={item.label}
      onMouseEnter={() => setHovered(item.label)}
      onMouseLeave={() => setHovered(null)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        padding: "10px 12px",
        background: hovered === item.label ? item.color + "14" : C.card,
        border: `1px solid ${hovered === item.label ? item.color + "55" : C.border}`,
        borderTop: `2px solid ${hovered === item.label ? item.color : C.border}`,
        borderRadius: "0 0 7px 7px",
        cursor: "pointer",
        transition: "all .2s",
        gap: 4,
        width: 100,
        flexShrink: 0,
      }}>
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
        <Icon name={item.icon} size={18} color={hovered === item.label ? item.color : C.muted} />
        <span style={{
          fontFamily: "monospace",
          fontSize: 10,
          color: hovered === item.label ? item.color : C.dim,
          background: hovered === item.label ? item.color + "18" : C.surface,
          border: `1px solid ${hovered === item.label ? item.color + "40" : C.border}`,
          borderRadius: 3,
          padding: "1px 5px",
          transition: "all .2s",
        }}>{item.count}</span>
      </div>
      <span style={{
        fontFamily: "monospace",
        fontSize: 11,
        color: hovered === item.label ? C.text : C.muted,
        fontWeight: hovered === item.label ? 600 : 400,
        transition: "color .2s",
      }}>{item.label}</span>
    </button>
  );

  if (!navigationCards.length && !actionCards.length) {
    return null;
  }

  return (
    <div style={{
      borderBottom: `1px solid ${C.border}`,
      display: "flex",
      padding: "14px 16px",
      gap: 20,
    }}>
      {/* Navigation section - left */}
      {navigationCards.length > 0 && (
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          flex: "1",
          minWidth: 0,
        }}>
          <span style={{
            fontFamily: "monospace",
            fontSize: 9,
            color: C.muted,
            textTransform: "uppercase",
            letterSpacing: 1,
            marginBottom: 4,
          }}>Navigation</span>
          <div style={{
            display: "flex",
            gap: 8,
            flexWrap: "nowrap",
            overflowX: "auto",
            paddingBottom: 8,
          }}>
            {navigationCards.map(renderCardItem)}
          </div>
        </div>
      )}

      {/* Actions section - right */}
      {actionCards.length > 0 && (
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          flex: "1",
          minWidth: 0,
        }}>
          <span style={{
            fontFamily: "monospace",
            fontSize: 9,
            color: C.muted,
            textTransform: "uppercase",
            letterSpacing: 1,
            marginBottom: 4,
          }}>Actions</span>
          <div style={{
            display: "flex",
            gap: 8,
            flexWrap: "nowrap",
            overflowX: "auto",
            paddingBottom: 8,
          }}>
            {actionCards.map(renderCardItem)}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Nav Cards grid ─────────────────────────────────────────────
function NavCards({ cards }) {
  const [hovered, setHovered] = useState(null);

  if (!cards.length) {
    return (
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: C.dim,
        fontFamily: "monospace",
        fontSize: 12,
        flexDirection: "column",
        gap: 8,
      }}>
        <Icon name="do_not_disturb_on" size={28} color={C.dim} />
        <span>No navigation items</span>
      </div>
    );
  }

  return (
    <div style={{
      flex: 1,
      padding: "14px 16px",
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}>
      <span style={{
        fontFamily: "monospace",
        fontSize: 9,
        color: C.muted,
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 2,
      }}>Navigate to</span>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 8,
      }}>
        {cards.map(({ icon, label, count, color }) => (
          <button
            key={label}
            onMouseEnter={() => setHovered(label)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              padding: "10px 12px",
              background: hovered === label ? color + "14" : C.card,
              border: `1px solid ${hovered === label ? color + "55" : C.border}`,
              borderTop: `2px solid ${hovered === label ? color : C.border}`,
              borderRadius: "0 0 7px 7px",
              cursor: "pointer",
              transition: "all .2s",
              gap: 4,
            }}>
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
              <Icon name={icon} size={18} color={hovered === label ? color : C.muted} />
              <span style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: hovered === label ? color : C.dim,
                background: hovered === label ? color + "18" : C.surface,
                border: `1px solid ${hovered === label ? color + "40" : C.border}`,
                borderRadius: 3,
                padding: "1px 5px",
                transition: "all .2s",
              }}>{count}</span>
            </div>
            <span style={{
              fontFamily: "monospace",
              fontSize: 11,
              color: hovered === label ? C.text : C.muted,
              fontWeight: hovered === label ? 600 : 400,
              transition: "color .2s",
            }}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Empty state for main content ───────────────────────────────
function MainContentPlaceholder({ comp }) {
  return (
      <div style={{
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      overflow: "auto",
      gap: 20,
      opacity: 0.9,
    }}>
      <span style={{ fontSize: 32 }}>{comp.emoji}</span>
      <span style={{ fontFamily: "monospace", fontSize: 12, color: C.muted }}>
        {comp.label} content
      </span>
    </div>
  );
}

// ── Right Pane Panel ───────────────────────────────────────────
function RightPane({ comp }) {
  const footerFlex = "0 0 29.8%";
  const mainFlex = "1 1 63%";

  return (
    <div style={{
      width: "100%",
      background: C.surface,
      border: `1px solid ${comp.color}44`,
      borderRadius: 10,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      height: "100%",
      minHeight: 0,
      boxShadow: `0 0 30px ${comp.color}0d`,
      transition: "border-color .3s, box-shadow .3s",
    }}>
      <InnerHeader comp={comp} />

      {/* Navigation bar - just below header */}
      <NavigationBar cards={comp.navCards} />

      {/* Scrollable middle area - header and footer remain fixed */}
      <div style={{ flex: mainFlex, overflow: "auto", minHeight: 0 }}>
        <MainContentPlaceholder comp={comp} />
      </div>

    </div>
  );
}

// ── Component Switcher ─────────────────────────────────────────
function Switcher({ active, onChange }) {
  return (
    <div style={{
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginBottom: 24,
    }}>
      {Object.values(COMPONENTS).map((comp) => (
        <button
          key={comp.id}
          onClick={() => onChange(comp.id)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: "7px 14px",
            background: active === comp.id ? comp.color + "20" : C.card,
            color: active === comp.id ? comp.color : C.muted,
            border: `1px solid ${active === comp.id ? comp.color + "66" : C.border}`,
            borderRadius: 7,
            cursor: "pointer",
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: active === comp.id ? 700 : 400,
            transition: "all .2s",
          }}>
          <span style={{ fontSize: 14 }}>{comp.emoji}</span>
          {comp.label}
        </button>
      ))}
    </div>
  );
}

// ── Legend ─────────────────────────────────────────────────────
function Legend() {
  const items = [
    { icon: "edit", color: C.primary, label: "Edit — icône breadcrumb" },
    { icon: "translate", color: C.green, label: "Translations — icône breadcrumb" },
    { icon: "grid_view", color: C.purple, label: "Navigation — cards avec compteur" },
  ];
  return (
    <div style={{
      marginTop: 24,
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      padding: "12px 16px",
      display: "flex",
      flexWrap: "wrap",
      gap: 20,
    }}>
      <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, alignSelf: "center" }}>Légende</span>
      {items.map(({ icon, color, label }) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <Icon name={icon} size={15} color={color} />
          <span style={{ fontFamily: "monospace", fontSize: 11, color: C.muted }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

// ── Summary matrix ─────────────────────────────────────────────
function Matrix() {
  const cols = Object.values(COMPONENTS);
  const rows = [
    { key: "hasEdit", label: "✏️ Edit", accessor: c => c.hasEdit },
    { key: "hasTranslations", label: "🌐 Translations", accessor: c => c.hasTranslations },
    { key: "navCards", label: "🗂️ Nav Cards", accessor: c => `${c.navCards.length}` },
  ];

  return (
    <div style={{
      marginTop: 16,
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      overflow: "hidden",
    }}>
      <div style={{ padding: "8px 14px", borderBottom: `1px solid ${C.border}`, color: C.muted, fontFamily: "monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: 1 }}>
        Matrice des actions par composant
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ padding: "8px 14px", textAlign: "left", fontFamily: "monospace", fontSize: 10, color: C.muted, borderBottom: `1px solid ${C.border}`, fontWeight: 400 }}>Action</th>
              {cols.map(c => (
                <th key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontFamily: "monospace", fontSize: 11, color: c.color, borderBottom: `1px solid ${C.border}`, fontWeight: 600 }}>
                  {c.emoji} {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={row.key} style={{ background: ri % 2 === 0 ? "transparent" : C.surface + "88" }}>
                <td style={{ padding: "8px 14px", fontFamily: "monospace", fontSize: 11, color: C.muted, borderBottom: `1px solid ${C.border}22`, whiteSpace: "nowrap" }}>{row.label}</td>
                {cols.map(c => {
                  const val = row.accessor(c);
                  const isNum = typeof val === "string";
                  const isTrue = val === true;
                  const isFalse = val === false;
                  return (
                    <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", borderBottom: `1px solid ${C.border}22` }}>
                      {isNum
                        ? <span style={{ fontFamily: "monospace", fontSize: 12, color: val === "0" ? C.dim : c.color, fontWeight: val !== "0" ? 700 : 400 }}>{val === "0" ? "—" : val}</span>
                        : isTrue
                          ? <Icon name="check_circle" size={16} color={c.color} />
                          : <Icon name="remove" size={16} color={C.dim} />
                      }
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("package");
  const comp = COMPONENTS[active];

  return (
    <div style={{ background: C.bg, fontFamily: "system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&family=DM+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        button { outline: none; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-thumb { background: #2e3555; border-radius: 3px; }
      `}</style>

      <Switcher active={active} onChange={setActive} />

      {/* Preview area */}
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexGrow: 2, overflowY: "auto" }}>
        {/* Simulated main 2-pane */}
        <div style={{
          width: "100%",

          background: C.surface,
          border: `1px solid ${C.border}`,
          borderRadius: 10,
          overflow: "hidden",
          height: "650px",
          display: "flex",
          flexDirection: "column",
          opacity: 1,
        }}>
          <div style={{ height: 46, background: C.card, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", padding: "0 16px", gap: 6 }}>
            <Icon name="home" size={14} color={C.dim} />
            <Icon name="chevron_right" size={14} color={C.dim} />
            <span style={{ fontFamily: "monospace", fontSize: 11, color: C.dim }}>context</span>
          </div>
          <div style={{ flex: 1, display: "flex" }}>
            <div style={{ width: "15%", borderRight: `1px solid ${C.border}`, padding: 14 }}>
              <div style={{ color: C.dim, fontFamily: "monospace", fontSize: 10, marginBottom: 10 }}>LEFT PANE</div>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{ height: 28, background: C.card, borderRadius: 4, marginBottom: 6, opacity: 0.85 }} />
              ))}
            </div>
            <div style={{ flex: 1, padding: 14, overflowY: "auto" }}>
              <RightPane comp={comp} />
              {[1,2,3].map(i => (
                <div key={i} style={{ height: 36, background: C.card, borderRadius: 4, marginBottom: 8, opacity: 0.85 }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Legend />
    </div>
  );
}