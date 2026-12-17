# Graph Report - hackaton  (2026-12-17)

## Corpus Check
- Corpus is ~11,661 words - fits in a single context window. You may not need a graph.

## Summary
- 209 nodes  385 edges  13 communities (9 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED  3% INFERRED  0% AMBIGUOUS  INFERRED: 10 edges (avg confidence: 0.97)
- Token cost: 7,599 input  2,705 output

## Community Hubs (Navigation)
- Project Config & Dependencies
- Matching Domain Models
- Tutores API & Validation
- Auth & Layout Pages
- Match Ranking Engine
- Matching Result UI
- TypeScript Configuration
- Solicitud Form & Tutor Admin
- Coordinator Auth & Routing
- Next.js Config
- DB Data File

## God Nodes (most connected - your core abstractions)
1. `next` - 21 edges
2. `leerDB()` - 19 edges
3. `compilerOptions` - 17 edges
4. `guardarDB()` - 12 edges
5. `calcularRanking()` - 11 edges
6. `BloqueHorario` - 9 edges
7. `Tutor` - 9 edges
8. `BloqueHorarioForm()` - 8 edges
9. `descripcionHorarios()` - 8 edges
10. `react` - 8 edges

## Surprising Connections (you probably didn't know these)
- `sinTutorCompatible()` --calls--> `calcularRanking()`  [EXTRACTED]
  app/historial/page.tsx → lib/matching.ts
- `GET()` --calls--> `leerDB()`  [EXTRACTED]
  app/api/asignaciones/route.ts → lib/db.ts
- `POST()` --calls--> `calcularRanking()`  [EXTRACTED]
  app/api/asignaciones/route.ts → lib/matching.ts
- `GET()` --calls--> `leerDB()`  [EXTRACTED]
  app/api/match/route.ts → lib/db.ts
- `POST()` --calls--> `leerDB()`  [EXTRACTED]
  app/api/match/route.ts → lib/db.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Matching Logic Flow** — lib_matching_ts_calcularranking, lib_matching_ts_construirjustificacion, lib_alternativas_ts_calcularalternativas [INFERRED 0.95]
- **Persistence Layer** — lib_db, data_db_json, lib_seed [INFERRED 0.90]

## Communities (13 total, 4 thin omitted)

### Community 0 - "Project Config & Dependencies"
Cohesion: 0.08
Nodes (29): dependencies, next@^14.2.15, react@^18.3.1, react-dom@^18.3.1, devDependencies, autoprefixer@^10.4.19, postcss@^8.4.38, tailwindcss@^3.4.4 (+21 more)

### Community 1 - "Matching Domain Models"
Cohesion: 0.14
Nodes (22): POST /api/solicitudes/disponibilidad, POST(), PreferenciaModalidad, Vista, MODALIDADES, NIVELES, TutorConCarga, Props (+14 more)

### Community 2 - "Tutores API & Validation"
Cohesion: 0.14
Nodes (21): GET(), POST(), POST(), GET(), MODALIDADES, NuevaSolicitud, POST(), ValidacionSolicitud (+13 more)

### Community 3 - "Auth & Layout Pages"
Cohesion: 0.11
Nodes (12): AdminLoginPage(), metadata, metadata, RootLayout(), metadata, metadata, LoginForm(), Props (+4 more)

### Community 4 - "Match Ranking Engine"
Cohesion: 0.14
Nodes (19): POST /api/asignaciones, GET(), POST(), calcularRanking(), CONFIG, construirJustificacion(), evaluarSolicitud(), horasTotales() (+11 more)

### Community 5 - "Matching Result UI"
Cohesion: 0.16
Nodes (14): colorScore(), HistorialPage(), sinTutorCompatible(), metadata, ResultadoPage(), RespuestaMatch, ResultadoContent(), Props (+6 more)

### Community 6 - "TypeScript Configuration"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 7 - "Solicitud Form & Tutor Admin"
Cohesion: 0.18
Nodes (8): claveAlternativa(), SolicitudPage(), alternarSeleccion(), crearSolicitud(), enviar(), colorNivel(), TutoresPage(), BloqueHorarioForm()

### Community 8 - "Coordinator Auth & Routing"
Cohesion: 0.23
Nodes (7): COOKIE_ADMIN, PIN_ADMIN_POR_DEFECTO, config, esRutaCoordinador(), middleware(), RUTAS_COORDINADOR, RUTAS_PUBLICAS

## Knowledge Gaps
- **7 isolated node(s):** `construirJustificacion`, `middleware.ts`, `leerDB`, `lib/types.ts`, `data/db.json` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 83 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Auth & Layout Pages` to `Project Config & Dependencies`, `Matching Domain Models`, `Tutores API & Validation`, `Match Ranking Engine`, `Matching Result UI`, `Coordinator Auth & Routing`?**
  _High betweenness centrality (0.355) - this node is a cross-community bridge._
- **What connects `construirJustificacion`, `middleware.ts`, `leerDB` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Project Config & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08172043010752689 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Auth & Layout Pages` to `Project Config & Dependencies`, `Matching Domain Models`, `Matching Result UI`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Matching Domain Models` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._
- **Should `Tutores API & Validation` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._
- **Should `Auth & Layout Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._