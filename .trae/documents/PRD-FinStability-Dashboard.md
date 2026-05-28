## 1. Visión General del Producto
FinStability Dashboard es un dashboard web interactivo para explorar cómo la transformación digital (IA, cloud, pagos digitales) impacta la estabilidad financiera global, con simulaciones y visualizaciones avanzadas.
- Propósito: apoyar análisis y comunicación (académica/ejecutiva) con KPIs, tendencias, escenarios y comparativas por país.
- Valor: provee una “capa narrativa” + herramientas interactivas (contagio/fraude) para entender riesgo sistémico y resiliencia.

## 2. Funcionalidades Principales

### 2.1 Roles de Usuario (si aplica)
[MVP: un solo rol]
| Rol | Método de acceso | Permisos principales |
|-----|------------------|----------------------|
| Usuario | Acceso directo (sin login) | Navegar módulos, ejecutar simulaciones, explorar comparativas |

### 2.2 Módulos del Producto
1. **Dashboard General**: KPIs globales, series temporales, distribución/relaciones entre variables.
2. **Simulador de Contagio Financiero**: grafo interactivo, choque inicial (caída) y propagación por enlaces.
3. **Detección de Fraude en Tiempo Real (Demo)**: stream simulado de transacciones, scoring de anomalía, alertas.
4. **Comparativa por Países**: China, Brasil, Europa, México (KPIs + tendencias + radar/heatmap).

### 2.3 Detalle por Página
| Página | Módulo | Descripción de la funcionalidad |
|-------|--------|----------------------------------|
| / (Inicio) | Layout + navegación | Navbar + sidebar persistente, cambio de sección, breadcrumbs/título del módulo |
| /dashboard | KPIs globales | Tarjetas KPI (volatilidad, riesgo sistémico, inclusión financiera, adopción IA/Cloud) con variación vs periodo anterior |
| /dashboard | Tendencias | Líneas/áreas (Recharts) para evolución temporal; filtros por rango (3M/1Y/5Y) |
| /dashboard | Relaciones | Scatter/heatmap (Plotly) para relación “adopción digital ↔ volatilidad/riesgo” con tooltips ricos |
| /contagio | Grafo | Cytoscape con pan/zoom, selección de institución, resaltado de vecinos y exposición |
| /contagio | Simulación | Elegir “banco en caída”, intensidad del shock, umbral de default; animación de propagación por rondas |
| /contagio | Resultados | Panel con timeline de contagio, instituciones afectadas, pérdida total estimada (simulada), export (PNG/JSON) |
| /fraude | Stream | Generador de transacciones en vivo (ticker), pausa/reanudar, velocidad del stream |
| /fraude | Detección | Regla/modelo simple de anomalías (z-score/robust z-score + features), score en tiempo real, “top alerts” |
| /paises | Comparativa | Selector de país/benchmark, KPIs por país, tendencias, radar (Plotly) y tabla resumen |
| /paises | Narrativa | Insights breves y explicaciones (supuestos del demo + interpretación de KPIs) |

## 3. Procesos Centrales

### 3.1 Flujos Principales (lenguaje natural)
- El usuario entra al dashboard y revisa KPIs globales y tendencias, usando filtros de tiempo.
- El usuario entra al simulador de contagio, selecciona una institución como shock inicial y ejecuta la propagación; revisa resultados y reinicia escenarios.
- El usuario entra al demo de fraude, inicia el stream de transacciones y observa alertas/anomalías en tiempo real.
- El usuario compara países, alterna entre China/Brasil/Europa/México y observa diferencias de KPIs y sus trayectorias.

### 3.2 Diagrama de Flujo (Mermaid)
```mermaid
flowchart TD
  A["Abrir aplicación"] --> B["Dashboard general"]
  B --> C["Filtrar rango de tiempo"]
  B --> D["Explorar relaciones (Plotly)"]
  B --> E["Ir a simulador de contagio"]
  E --> F["Seleccionar institución en grafo"]
  F --> G["Configurar shock y ejecutar rondas"]
  G --> H["Revisar resultados y timeline"]
  H --> E
  B --> I["Ir a fraude en tiempo real"]
  I --> J["Iniciar/pausar stream de transacciones"]
  J --> K["Detectar anomalías y mostrar alertas"]
  B --> L["Ir a comparativa por países"]
  L --> M["Seleccionar país y benchmark"]
  M --> N["Comparar KPIs y tendencias"]
```

## 4. Diseño de Interfaz (UI/UX)

### 4.1 Estilo Visual
- Tema: dark mode “fintech” (alta densidad informativa, contraste controlado, acentos elegantes).
- Paleta (referencial):
  - Fondo: negro azulado profundo.
  - Superficies: grises carbón con bordes sutiles.
  - Acentos: cian/verde “mercado” y ámbar/rojo para riesgo/alertas.
- Tipografía:
  - Headings: una tipografía display geométrica y sobria.
  - Cuerpo: sans legible para tablas y dashboards.
- Componentes:
  - KPIs en cards con micro-métricas, sparklines, estados (up/down).
  - Sidebar con iconografía lineal y estados activos claros.
  - Tooltips ricos (definiciones + valores).
- Motion:
  - Transiciones discretas (fade/slide), animación por rondas en contagio, pulse en alertas de fraude.

### 4.2 Resumen de Diseño por Página
| Página | Módulo | Elementos UI |
|-------|--------|--------------|
| /dashboard | KPIs | Cards KPI, sparklines, badges de tendencia, skeleton loading |
| /dashboard | Gráficas | Line/area (Recharts), legend interactiva, crosshair tooltip |
| /dashboard | Plotly | Scatter/heatmap, selector de variables, tooltips con contexto |
| /contagio | Grafo | Canvas interactivo, panel lateral de parámetros, timeline por ronda, chips de estado |
| /fraude | Stream | Ticker/tabla virtualizada, panel de alertas, gauges/barras de score |
| /paises | Comparativa | Selector país, radar/heatmap, tabla KPI, notas interpretativas |

### 4.3 Responsividad
- Desktop-first: layout con sidebar fijo y contenido en grid.
- Tablet: sidebar colapsable.
- Mobile: navegación en drawer + tarjetas apiladas, gráficos con scroll horizontal controlado.

