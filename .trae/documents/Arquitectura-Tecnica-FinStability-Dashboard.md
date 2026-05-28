## 1. Diseño de Arquitectura
```mermaid
flowchart LR
  A["UI (React + Tailwind)"] --> B["Estado (Zustand)"]
  A --> C["Visualización"]
  C --> C1["Recharts (series/KPIs)"]
  C --> C2["Plotly.js (scatter/radar/heatmap)"]
  C --> C3["Cytoscape.js (grafos)"]
  B --> D["Datos (mock + simulaciones en navegador)"]
  D --> D1["Series temporales / KPIs (JSON local)"]
  D --> D2["Simulación de contagio (algoritmo in-browser)"]
  D --> D3["Stream de transacciones (generador + detector)"]
```

## 2. Descripción de Tecnologías
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Estado: Zustand (stores por dominio: dashboard/contagio/fraude/paises)
- Visualización:
  - Recharts: líneas/áreas/barras para series temporales y KPIs
  - Plotly.js: scatter, heatmap, radar (interacciones ricas, tooltips avanzados)
  - Cytoscape.js: grafo interactivo (pan/zoom, estilos por estado, animación por rondas)
- Datos: mock data local + simulaciones determinísticas, sin backend en MVP
- Calidad: ESLint + TypeScript strict + convenciones de estructura por módulos
- Despliegue: Vercel (SPA con Vite)

## 3. Definición de Rutas
| Ruta | Propósito |
|------|-----------|
| / | Redirección o landing mínima hacia /dashboard |
| /dashboard | KPIs globales + tendencias + relaciones |
| /contagio | Simulador de contagio financiero (grafo + resultados) |
| /fraude | Demo de fraude en tiempo real (stream + alertas) |
| /paises | Comparativa China/Brasil/Europa/México |

## 4. Definiciones de API (si hay backend)
[MVP: no aplica. Todo se ejecuta en el navegador con datos simulados.]

## 5. Diagrama de Arquitectura de Servidor (si hay backend)
[MVP: no aplica.]

## 6. Modelo de Datos (si aplica)

### 6.1 Definición del Modelo (Mermaid)
```mermaid
erDiagram
  KPI_SERIE {
    string id
    string nombre
    string unidad
  }
  KPI_PUNTO {
    string serieId
    string fechaISO
    float valor
    string pais
  }
  INSTITUCION {
    string id
    string nombre
    string pais
    float capital
  }
  EXPOSICION {
    string fromId
    string toId
    float peso
  }
  TRANSACCION {
    string id
    string timestampISO
    float monto
    string pais
    string canal
    float scoreAnomalia
  }
  KPI_SERIE ||--o{ KPI_PUNTO : "tiene"
  INSTITUCION ||--o{ EXPOSICION : "origen"
  INSTITUCION ||--o{ EXPOSICION : "destino"
```

### 6.2 DDL (si aplica)
[MVP: no aplica. Se usarán archivos JSON/TS y generadores en memoria.]

