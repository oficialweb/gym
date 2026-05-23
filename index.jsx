import { useState } from "react";

const dias = [
  {
    id: 1,
    nombre: "DÍA 1",
    foco: "PECHO + TRÍCEPS",
    color: "#FF4D4D",
    accent: "#FF8080",
    ejercicios: [
      { nombre: "Press de banca con barra", series: 4, reps: "8–10", equipo: "Barra", nota: "Agarre medio, codos a 45°" },
      { nombre: "Press inclinado con mancuernas", series: 4, reps: "10–12", equipo: "Mancuernas", nota: "Banco inclinado o superficie elevada" },
      { nombre: "Aperturas con mancuernas", series: 3, reps: "12–15", equipo: "Mancuernas", nota: "Ligera flexión en codo, estiramiento máximo" },
      { nombre: "Press francés con barra", series: 4, reps: "10–12", equipo: "Barra", nota: "Codos fijos, bajar a la frente" },
      { nombre: "Extensión de tríceps con mancuerna", series: 3, reps: "12–15", equipo: "Mancuernas", nota: "Un brazo a la vez, codo alto" },
    ],
  },
  {
    id: 2,
    nombre: "DÍA 2",
    foco: "ESPALDA + BÍCEPS",
    color: "#4D79FF",
    accent: "#80A0FF",
    ejercicios: [
      { nombre: "Remo con barra (Pendlay)", series: 4, reps: "8–10", equipo: "Barra", nota: "Espalda paralela al suelo, jalón explosivo" },
      { nombre: "Remo con mancuerna a una mano", series: 4, reps: "10–12", equipo: "Mancuernas", nota: "Apoyo en banco, recorrido completo" },
      { nombre: "Remo al mentón con barra", series: 3, reps: "12–14", equipo: "Barra", nota: "Agarre estrecho, codos sobre la barra" },
      { nombre: "Curl con barra", series: 4, reps: "8–10", equipo: "Barra", nota: "Sin balanceo, aprieta en el pico" },
      { nombre: "Curl martillo con mancuernas", series: 3, reps: "12–15", equipo: "Mancuernas", nota: "Trabaja braquial y braquiorradial" },
    ],
  },
  {
    id: 3,
    nombre: "DÍA 3",
    foco: "PIERNAS + GLÚTEOS",
    color: "#FF9A00",
    accent: "#FFB84D",
    ejercicios: [
      { nombre: "Sentadilla con barra (back squat)", series: 4, reps: "8–10", equipo: "Barra", nota: "Barra en trapecios, profundidad completa" },
      { nombre: "Peso muerto rumano con barra", series: 4, reps: "10–12", equipo: "Barra", nota: "Bisagra de cadera, espalda neutra" },
      { nombre: "Zancadas con mancuernas", series: 3, reps: "12 c/u", equipo: "Mancuernas", nota: "Paso largo, rodilla trasera cerca del suelo" },
      { nombre: "Swing con kettlebell", series: 4, reps: "15–20", equipo: "Kettlebell", nota: "Potencia desde cadera, no brazos" },
      { nombre: "Sentadilla goblet con kettlebell", series: 3, reps: "15", equipo: "Kettlebell", nota: "KB en el pecho, postura erguida" },
    ],
  },
  {
    id: 4,
    nombre: "DÍA 4",
    foco: "HOMBROS + CORE",
    color: "#00C896",
    accent: "#4DDFB8",
    ejercicios: [
      { nombre: "Press militar con barra", series: 4, reps: "8–10", equipo: "Barra", nota: "De pie o sentado, core activo" },
      { nombre: "Press Arnold con mancuernas", series: 3, reps: "10–12", equipo: "Mancuernas", nota: "Rotación de muñecas en el recorrido" },
      { nombre: "Elevaciones laterales con mancuernas", series: 4, reps: "15–20", equipo: "Mancuernas", nota: "Codo ligeramente flexionado, lento en bajada" },
      { nombre: "Halo con kettlebell", series: 3, reps: "12 c/u", equipo: "Kettlebell", nota: "Círculos alrededor de la cabeza, estabilización" },
      { nombre: "Farmers Walk con mancuernas", series: 4, reps: "30–40 seg", equipo: "Mancuernas", nota: "Hombros atrás, paso controlado" },
    ],
  },
  {
    id: 5,
    nombre: "DÍA 5",
    foco: "FULL BODY FUNCIONAL",
    color: "#B44DFF",
    accent: "#D080FF",
    ejercicios: [
      { nombre: "Peso muerto convencional con barra", series: 4, reps: "6–8", equipo: "Barra", nota: "Ejercicio rey, técnica perfecta" },
      { nombre: "Clean con kettlebell", series: 4, reps: "8 c/u", equipo: "Kettlebell", nota: "Explosivo, KB pasa por el antebrazo" },
      { nombre: "Press de suelo con mancuernas", series: 3, reps: "12–15", equipo: "Mancuernas", nota: "Alternativa al banco, activa más estabilizadores" },
      { nombre: "Renegade row", series: 3, reps: "8 c/u", equipo: "Mancuernas", nota: "Plancha + remo, anti-rotación máxima" },
      { nombre: "Turkish Get-Up con kettlebell", series: 3, reps: "5 c/u", equipo: "Kettlebell", nota: "Movimiento complejo, hazlo despacio" },
    ],
  },
];

const equipoColors = {
  Barra: { bg: "#1a1a2e", text: "#80A0FF" },
  Mancuernas: { bg: "#1a2e1a", text: "#4DDFB8" },
  Kettlebell: { bg: "#2e1a00", text: "#FFB84D" },
};

export default function Rutina() {
  const [diaActivo, setDiaActivo] = useState(0);
  const [completados, setCompletados] = useState({});

  const toggleCompletado = (diaId, exIdx) => {
    const key = `${diaId}-${exIdx}`;
    setCompletados((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const dia = dias[diaActivo];
  const completadosHoy = dia.ejercicios.filter((_, i) => completados[`${dia.id}-${i}`]).length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'Georgia', serif",
      color: "#e8e0d0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a0f2e 100%)",
        borderBottom: "1px solid #2a2a3a",
        padding: "28px 24px 20px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: "10px", letterSpacing: "6px", color: "#666", marginBottom: "6px", fontFamily: "monospace" }}>
          PROGRAMA DE HIPERTROFIA · 5 DÍAS
        </div>
        <h1 style={{
          fontSize: "clamp(22px, 5vw, 36px)",
          margin: 0,
          fontWeight: "900",
          letterSpacing: "3px",
          background: "linear-gradient(90deg, #FF4D4D, #FF9A00, #4D79FF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textTransform: "uppercase",
        }}>
          HOME IRON
        </h1>
        <div style={{ fontSize: "12px", color: "#888", marginTop: "6px", fontFamily: "monospace" }}>
          MANCUERNAS · BARRA · KETTLEBELLS
        </div>
      </div>

      {/* Selector de días */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        gap: "8px",
        padding: "16px",
        scrollbarWidth: "none",
        background: "#0d0d16",
        borderBottom: "1px solid #1a1a2a",
      }}>
        {dias.map((d, i) => (
          <button
            key={d.id}
            onClick={() => setDiaActivo(i)}
            style={{
              flexShrink: 0,
              padding: "10px 16px",
              borderRadius: "8px",
              border: diaActivo === i ? `2px solid ${d.color}` : "2px solid #2a2a3a",
              background: diaActivo === i
                ? `linear-gradient(135deg, ${d.color}22, ${d.color}11)`
                : "#13131f",
              color: diaActivo === i ? d.color : "#666",
              cursor: "pointer",
              transition: "all 0.2s",
              minWidth: "90px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "10px", letterSpacing: "2px", fontFamily: "monospace" }}>{d.nombre}</div>
            <div style={{ fontSize: "9px", marginTop: "3px", opacity: 0.8, fontFamily: "monospace" }}>
              {d.foco.split(" + ")[0]}
            </div>
          </button>
        ))}
      </div>

      {/* Contenido del día */}
      <div style={{ padding: "20px 16px", maxWidth: "640px", margin: "0 auto" }}>

        {/* Header del día */}
        <div style={{
          background: `linear-gradient(135deg, ${dia.color}18, ${dia.color}08)`,
          border: `1px solid ${dia.color}40`,
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "20px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-20px", right: "-20px",
            width: "120px", height: "120px",
            borderRadius: "50%",
            background: `${dia.color}10`,
          }} />
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: dia.accent, fontFamily: "monospace", marginBottom: "6px" }}>
            {dia.nombre}
          </div>
          <div style={{ fontSize: "22px", fontWeight: "900", letterSpacing: "2px", color: "#f0e8d8", textTransform: "uppercase" }}>
            {dia.foco}
          </div>
          <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ flex: 1, height: "4px", background: "#1a1a2a", borderRadius: "2px" }}>
              <div style={{
                height: "100%",
                width: `${(completadosHoy / dia.ejercicios.length) * 100}%`,
                background: `linear-gradient(90deg, ${dia.color}, ${dia.accent})`,
                borderRadius: "2px",
                transition: "width 0.4s ease",
              }} />
            </div>
            <span style={{ fontSize: "11px", color: dia.accent, fontFamily: "monospace", whiteSpace: "nowrap" }}>
              {completadosHoy}/{dia.ejercicios.length}
            </span>
          </div>
        </div>

        {/* Lista de ejercicios */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {dia.ejercicios.map((ej, i) => {
            const key = `${dia.id}-${i}`;
            const done = completados[key];
            const eq = equipoColors[ej.equipo] || equipoColors["Barra"];
            return (
              <div
                key={i}
                onClick={() => toggleCompletado(dia.id, i)}
                style={{
                  background: done ? `${dia.color}15` : "#13131f",
                  border: done ? `1px solid ${dia.color}60` : "1px solid #2a2a3a",
                  borderRadius: "12px",
                  padding: "16px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  opacity: done ? 0.75 : 1,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {done && (
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                    background: `linear-gradient(90deg, ${dia.color}05, transparent)`,
                    borderRadius: "12px",
                  }} />
                )}
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  {/* Check */}
                  <div style={{
                    width: "22px", height: "22px", flexShrink: 0,
                    borderRadius: "50%",
                    border: done ? `2px solid ${dia.color}` : "2px solid #3a3a4a",
                    background: done ? dia.color : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s",
                    marginTop: "1px",
                  }}>
                    {done && <span style={{ color: "#fff", fontSize: "12px", fontWeight: "bold" }}>✓</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", flexWrap: "wrap" }}>
                      <div style={{
                        fontSize: "15px", fontWeight: "700", color: done ? "#888" : "#e8e0d0",
                        letterSpacing: "0.5px", textDecoration: done ? "line-through" : "none",
                        flex: 1,
                      }}>
                        {ej.nombre}
                      </div>
                      <div style={{
                        background: eq.bg, color: eq.text,
                        fontSize: "9px", letterSpacing: "2px",
                        padding: "3px 8px", borderRadius: "4px",
                        fontFamily: "monospace", flexShrink: 0,
                        border: `1px solid ${eq.text}30`,
                      }}>
                        {ej.equipo.toUpperCase()}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "16px", marginTop: "8px", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <span style={{ fontSize: "10px", color: "#555", fontFamily: "monospace" }}>SERIES</span>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: dia.accent, fontFamily: "monospace" }}>{ej.series}</span>
                      </div>
                      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <span style={{ fontSize: "10px", color: "#555", fontFamily: "monospace" }}>REPS</span>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: dia.accent, fontFamily: "monospace" }}>{ej.reps}</span>
                      </div>
                    </div>
                    <div style={{
                      marginTop: "8px", fontSize: "11px", color: "#666",
                      fontStyle: "italic", lineHeight: "1.4",
                    }}>
                      {ej.nota}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notas de descanso */}
        <div style={{
          marginTop: "20px",
          background: "#13131f",
          border: "1px solid #2a2a3a",
          borderRadius: "12px",
          padding: "16px",
        }}>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#555", fontFamily: "monospace", marginBottom: "10px" }}>
            PROTOCOLO DE DESCANSO
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {[
              { label: "Ejercicios compuestos", tiempo: "90–120 seg" },
              { label: "Ejercicios de aislamiento", tiempo: "60–75 seg" },
            ].map((item, i) => (
              <div key={i} style={{ flex: 1, minWidth: "140px" }}>
                <div style={{ fontSize: "11px", color: "#888" }}>{item.label}</div>
                <div style={{ fontSize: "16px", fontWeight: "700", color: "#e8e0d0", fontFamily: "monospace", marginTop: "2px" }}>
                  {item.tiempo}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tip de la semana */}
        <div style={{
          marginTop: "12px",
          background: `linear-gradient(135deg, ${dia.color}12, transparent)`,
          border: `1px solid ${dia.color}30`,
          borderRadius: "12px",
          padding: "14px 16px",
          display: "flex",
          gap: "12px",
          alignItems: "flex-start",
        }}>
          <span style={{ fontSize: "18px" }}>💡</span>
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "3px", color: dia.accent, fontFamily: "monospace", marginBottom: "4px" }}>
              CLAVE HIPERTROFIA
            </div>
            <div style={{ fontSize: "12px", color: "#aaa", lineHeight: "1.5" }}>
              Lleva cada serie al fallo técnico o deja 1–2 reps en el tanque (RIR). La tensión mecánica + el estrés metabólico son los motores del crecimiento. Progresa semanalmente sumando peso o reps.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "24px 0 8px", color: "#333", fontSize: "10px", fontFamily: "monospace", letterSpacing: "3px" }}>
          DESCANSA LOS DÍAS 6 Y 7 · DUERME 7–9H · COME SUFICIENTE PROTEÍNA
        </div>
      </div>
    </div>
  );
}
