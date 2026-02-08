import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { data, COLORS, pieColors, satisfacaoColors } from "../data/dashboardData";

function KPICard({ item, index }) {
  const isPositive = item.trend === "up" && !item.label.includes("Retrabalho") && !item.label.includes("Tempo");
  const isGood =
    (item.trend === "down" && (item.label.includes("Retrabalho") || item.label.includes("Tempo"))) || isPositive;

  return (
    <div
      style={{
        background: COLORS.card,
        borderRadius: 16,
        padding: "20px 22px",
        border: `1px solid ${COLORS.border}`,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        position: "relative",
        overflow: "hidden",
        animation: `fadeSlideUp 0.5s ease ${index * 0.07}s both`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 26 }}>{item.icon}</span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: isGood ? COLORS.green : COLORS.red,
            background: isGood ? "#ECFDF5" : "#FEF2F2",
            padding: "3px 10px",
            borderRadius: 20,
          }}
        >
          {item.change}
        </span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.primary, letterSpacing: "-0.02em" }}>{item.value}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.primary, opacity: 0.8 }}>{item.label}</div>
      <div style={{ fontSize: 11, color: COLORS.slate }}>{item.sub}</div>
    </div>
  );
}

function RankingTable({ title, items, icon }) {
  return (
    <div
      style={{
        background: COLORS.card,
        borderRadius: 16,
        padding: 24,
        border: `1px solid ${COLORS.border}`,
        flex: 1,
        minWidth: 280,
      }}
    >
      <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <span>{icon}</span> {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: i < 3 ? COLORS.accent : "#F1F5F9",
                color: i < 3 ? "#FFF" : COLORS.slate,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.primary }}>{item.name}</div>
              <div
                style={{
                  height: 6,
                  background: "#F1F5F9",
                  borderRadius: 3,
                  marginTop: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(item.qtd / items[0].qtd) * 100}%`,
                    background: `linear-gradient(90deg, ${COLORS.chartColors[i]}, ${COLORS.chartColors[i]}88)`,
                    borderRadius: 3,
                    transition: "width 1s ease",
                  }}
                />
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.primary, minWidth: 36, textAlign: "right" }}>
              {item.qtd}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: COLORS.primary, padding: "10px 14px", borderRadius: 10, border: "none" }}>
      <div style={{ color: "#FFF", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontSize: 12, fontWeight: 500 }}>
          {p.name}: {typeof p.value === "number" && p.name.includes("Faturamento") ? `R$ ${p.value}k` : p.value}
        </div>
      ))}
    </div>
  );
}

function TabGeralContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, animation: "fadeSlideUp 0.4s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        {data.kpiCards.map((item, i) => (
          <KPICard key={i} item={item} index={i} />
        ))}
      </div>

      <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
          {"\u{1F4C8}"} Evolu\u00E7\u00E3o Mensal
        </div>
        <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 16 }}>Contatos vs Convers\u00F5es vs Faturamento (R$ mil)</div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data.volumeMensal}>
            <defs>
              <linearGradient id="gradContatos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.blue} stopOpacity={0.15} />
                <stop offset="95%" stopColor={COLORS.blue} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradConversoes" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.green} stopOpacity={0.15} />
                <stop offset="95%" stopColor={COLORS.green} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="contatos" name="Contatos" stroke={COLORS.blue} fill="url(#gradContatos)" strokeWidth={2.5} dot={{ r: 4, fill: COLORS.blue }} />
            <Area type="monotone" dataKey="conversoes" name="Convers\u00F5es" stroke={COLORS.green} fill="url(#gradConversoes)" strokeWidth={2.5} dot={{ r: 4, fill: COLORS.green }} />
            <Line type="monotone" dataKey="faturamento" name="Faturamento (R$k)" stroke={COLORS.accent} strokeWidth={2.5} dot={{ r: 4, fill: COLORS.accent }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <RankingTable title="Top 5 Servi\u00E7os" items={data.topServicos} icon={"\u{1F3C6}"} />
        <RankingTable title="Top 5 Produtos" items={data.topProdutos} icon={"\u{1F4E6}"} />
      </div>
    </div>
  );
}

function TabComercialContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, animation: "fadeSlideUp 0.4s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        {[data.kpiCards[1], data.kpiCards[2], data.kpiCards[0]].map((item, i) => (
          <KPICard key={i} item={item} index={i} />
        ))}
      </div>

      <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
          {"\u{1F3AF}"} Taxa de Convers\u00E3o de Or\u00E7amento (%)
        </div>
        <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 16 }}>Meta: {"\u2265"} 60%</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data.conversaoOrcamento}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <YAxis domain={[50, 70]} tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="taxa" name="Convers\u00E3o %" radius={[8, 8, 0, 0]} fill={COLORS.accent}>
              {data.conversaoOrcamento.map((entry, i) => (
                <Cell key={i} fill={entry.taxa >= 60 ? COLORS.green : COLORS.orange} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
          {"\u{1F4B0}"} Evolu\u00E7\u00E3o do Ticket M\u00E9dio (R$)
        </div>
        <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 16 }}>Valor m\u00E9dio por ordem de servi\u00E7o</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data.ticketMedioMensal}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <YAxis domain={[380, 510]} tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="valor" name="Ticket M\u00E9dio R$" stroke={COLORS.accent} strokeWidth={3} dot={{ r: 5, fill: COLORS.accent, stroke: "#FFF", strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function TabQualidadeContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, animation: "fadeSlideUp 0.4s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        {[data.kpiCards[3], data.kpiCards[4], data.kpiCards[5]].map((item, i) => (
          <KPICard key={i} item={item} index={i} />
        ))}
      </div>

      <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 16 }}>
          {"\u2B50"} Distribui\u00E7\u00E3o de Notas {"\u2014"} Pesquisa P\u00F3s-Servi\u00E7o (24h)
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {data.satisfacao.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.primary, width: 42 }}>{item.nota}</div>
              <div style={{ flex: 1, height: 24, background: "#F1F5F9", borderRadius: 12, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${item.pct}%`,
                    background: satisfacaoColors[i],
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 10,
                    transition: "width 1s ease",
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#FFF" }}>{item.pct}%</span>
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.slate, width: 44, textAlign: "right" }}>
                {item.qtd}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, padding: "12px 16px", background: "#F0FDF4", borderRadius: 12, border: "1px solid #BBF7D0" }}>
          <span style={{ fontSize: 12, color: "#166534", fontWeight: 600 }}>
            {"\u2705"} 87% das avalia\u00E7\u00F5es s\u00E3o 4 ou 5 estrelas {"\u2014"} excelente reputa\u00E7\u00E3o!
          </span>
        </div>
      </div>

      <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
          {"\u{1F527}"} \u00CDndice de Retrabalho (%)
        </div>
        <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 16 }}>Meta: manter abaixo de 3%</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data.retrabalhoMensal}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="taxa" name="Retrabalho %" stroke={COLORS.red} strokeWidth={3} dot={{ r: 5, fill: COLORS.red, stroke: "#FFF", strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
        <div style={{ marginTop: 12, padding: "12px 16px", background: "#F0FDF4", borderRadius: 12, border: "1px solid #BBF7D0" }}>
          <span style={{ fontSize: 12, color: "#166534", fontWeight: 600 }}>
            {"\u2705"} Abaixo da meta de 3% nos \u00FAltimos 4 meses {"\u2014"} tend\u00EAncia positiva!
          </span>
        </div>
      </div>
    </div>
  );
}

function TabRetencaoContent() {
  const taxaReativacao = data.reativacao.map((d) => ({
    mes: d.mes,
    taxa: Math.round((d.reativados / d.enviados) * 100),
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, animation: "fadeSlideUp 0.4s ease" }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}`, flex: "1 1 200px" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 16 }}>
            {"\u{1F465}"} Clientes: Novos vs Recorrentes
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: "Recorrentes", value: data.retornoClientes.recorrentes },
                  { name: "Novos", value: data.retornoClientes.novos },
                ]}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                dataKey="value"
                strokeWidth={3}
                stroke={COLORS.card}
              >
                {pieColors.map((color, i) => (
                  <Cell key={i} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: pieColors[0] }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.primary }}>Recorrentes 42%</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: pieColors[1] }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.primary }}>Novos 58%</span>
            </div>
          </div>
          <div style={{ marginTop: 12, padding: "12px 16px", background: "#FFF7ED", borderRadius: 12, border: "1px solid #FED7AA" }}>
            <span style={{ fontSize: 12, color: "#9A3412", fontWeight: 600 }}>
              {"\u26A0\uFE0F"} Meta: elevar recorrentes para {"\u2265"} 50% {"\u2014"} foco em fideliza\u00E7\u00E3o
            </span>
          </div>
        </div>

        <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}`, flex: "1 1 300px" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
            {"\u{1F501}"} Reativa\u00E7\u00E3o de Clientes Inativos
          </div>
          <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 16 }}>Lembretes autom\u00E1ticos WhatsApp para clientes +6 meses</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.reativacao}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="enviados" name="Lembretes Enviados" fill={COLORS.blue + "40"} radius={[6, 6, 0, 0]} />
              <Bar dataKey="reativados" name="Clientes Reativados" fill={COLORS.green} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 12, padding: "12px 16px", background: "#F0FDF4", borderRadius: 12, border: "1px solid #BBF7D0" }}>
            <span style={{ fontSize: 12, color: "#166534", fontWeight: 600 }}>
              {"\u{1F4A1}"} 28 clientes reativados em Jun = ~R$ 13.580 em faturamento extra (28 {"\u00D7"} R$ 485 ticket m\u00E9dio)
            </span>
          </div>
        </div>
      </div>

      <div style={{ background: COLORS.card, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 4 }}>
          {"\u{1F4C8}"} Taxa de Reativa\u00E7\u00E3o (%) {"\u2014"} ROI da Automa\u00E7\u00E3o
        </div>
        <div style={{ fontSize: 12, color: COLORS.slate, marginBottom: 16 }}>Meta: {"\u2265"} 10-15%</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={taxaReativacao}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 25]} tick={{ fontSize: 11, fill: COLORS.slate }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="taxa" name="Taxa Reativa\u00E7\u00E3o %" stroke={COLORS.purple} strokeWidth={3} dot={{ r: 5, fill: COLORS.purple, stroke: "#FFF", strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const tabs = [
  { id: "geral", label: "Vis\u00E3o Geral", icon: "\u{1F4CA}" },
  { id: "comercial", label: "Comercial", icon: "\u{1F4BC}" },
  { id: "qualidade", label: "Qualidade", icon: "\u2B50" },
  { id: "retencao", label: "Reten\u00E7\u00E3o", icon: "\u{1F501}" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("geral");

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Header */}
      <div
        style={{
          background: COLORS.primary,
          padding: "28px 32px 20px",
          color: "#FFF",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -60, right: -40, width: 200, height: 200, borderRadius: "50%", background: COLORS.accent + "15" }} />
        <div style={{ position: "absolute", bottom: -30, right: 80, width: 120, height: 120, borderRadius: "50%", background: COLORS.blue + "10" }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
            <span style={{ fontSize: 28 }}>{"\u{1F527}"}</span>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", margin: 0 }}>Dashboard Oficina</h1>
              <p style={{ fontSize: 12, opacity: 0.6, marginTop: 2, fontWeight: 500 }}>KPIs coletados via WhatsApp {"\u2022"} Dados de exemplo (Jun/2025)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: "16px 24px 0", display: "flex", gap: 8, overflowX: "auto" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 18px",
              borderRadius: 12,
              border: "none",
              background: activeTab === tab.id ? COLORS.primary : COLORS.card,
              color: activeTab === tab.id ? "#FFF" : COLORS.slate,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
              boxShadow: activeTab === tab.id ? "0 4px 12px rgba(15,23,42,0.2)" : "0 1px 3px rgba(0,0,0,0.06)",
              fontFamily: "inherit",
            }}
          >
            <span style={{ fontSize: 14 }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ padding: "20px 24px 40px" }}>
        {activeTab === "geral" && <TabGeralContent />}
        {activeTab === "comercial" && <TabComercialContent />}
        {activeTab === "qualidade" && <TabQualidadeContent />}
        {activeTab === "retencao" && <TabRetencaoContent />}
      </div>
    </div>
  );
}
