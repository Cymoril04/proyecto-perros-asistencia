# Huellas de Esperanza — Perros de Terapia

Aplicación Angular 17+ con **Standalone Components** para una asociación de perros de terapia.

## Estructura (Core · Shared · Features)

```
src/app/
├── core/services/terapia.service.ts   # Singleton global (mock / HTTP futuro)
├── models/interfaces.ts               # Interfaces de dominio
├── shared/pipes/anios.pipe.ts         # Pipe reutilizable
└── features/
    ├── home/
    ├── especialidades/
    └── perros/
src/environments/environment.ts          # apiUrl: 'mock'
```

## Arranque

```bash
npm install
npm start
```

Abre [http://localhost:4200](http://localhost:4200).

## Rutas

| Ruta | Vista |
|------|--------|
| `/` | Home |
| `/especialidades` | Lista de especialidades |
| `/especialidades/:id/perros` | Perros de una especialidad |
