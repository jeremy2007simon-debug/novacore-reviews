# NovaCore Reviews

SaaS de gestión inteligente de reseñas para restaurantes y pequeños negocios.
Centraliza reseñas de Google, detecta las negativas, sugiere respuestas con
IA y ayuda a pedir nuevas reseñas a los clientes.

Este repositorio se construye **por fases**. Esta es la **Fase 1**: una
primera versión visual y navegable del dashboard, con datos simulados.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (sobre [Base UI](https://base-ui.com/))
- [Recharts](https://recharts.org/) para gráficos
- [Zod](https://zod.dev/) + [React Hook Form](https://react-hook-form.com/) (preparados para los formularios de próximas fases)
- [lucide-react](https://lucide.dev/) para iconos

En esta fase **no** hay conexión real a Supabase, OpenAI ni Google Business
Profile. Todo el contenido proviene de datos simulados en `src/lib/mock-data.ts`.

## Requisitos

- Node.js 20.9 o superior
- npm 10 o superior

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

Otros comandos útiles:

```bash
npm run build     # build de producción
npm run start     # sirve el build de producción
npm run lint      # ESLint
npx tsc --noEmit  # comprobación de tipos
```

## Variables de entorno

Copia `.env.example` a `.env.local` cuando llegue el momento de conectar
servicios reales. En esta fase ninguna variable es necesaria: la aplicación
funciona completamente con datos simulados.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=
```

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx              # Layout raíz (tema oscuro, fuentes, TooltipProvider)
│   ├── globals.css             # Tema visual (colores, acento naranja NovaCore)
│   └── (dashboard)/            # Grupo de rutas del dashboard
│       ├── layout.tsx          # Envuelve las páginas con el shell (sidebar + nav móvil)
│       ├── page.tsx            # Resumen (única pantalla completa en esta fase)
│       ├── reviews/            # Placeholder "en desarrollo"
│       ├── analytics/          # Placeholder "en desarrollo"
│       ├── request-reviews/    # Placeholder "en desarrollo"
│       ├── alerts/             # Placeholder "en desarrollo"
│       ├── locations/          # Placeholder "en desarrollo"
│       ├── integrations/       # Placeholder "en desarrollo"
│       └── settings/           # Placeholder "en desarrollo"
├── components/
│   ├── layout/                  # Sidebar, selector de local, menú de usuario, contexto compartido
│   ├── dashboard/                # MetricCard, RatingChart, RatingDistribution, ReviewCard,
│   │                               ReviewResponseModal, AlertsPanel, AIRecommendations, etc.
│   ├── states/                   # EmptyState, ErrorState, LoadingSkeleton, GoogleDisconnectedState
│   └── ui/                       # Primitivos de shadcn/ui
└── lib/
    ├── types.ts                  # Modelo de datos previsto (usuarios, empresas, locales, reseñas...)
    ├── mock-data.ts               # Datos simulados de un restaurante ficticio (Casa Bruno)
    ├── mock-ai.ts                 # Generador de respuestas simuladas (sin llamadas reales a OpenAI)
    └── nav-items.ts               # Configuración de la navegación principal
```

## Qué incluye la Fase 1

- **Layout principal**: sidebar con logo, navegación, botón de contraer,
  selector de local y perfil de usuario. Menú móvil mediante un panel lateral.
- **Resumen** (única pantalla completa): saludo, local seleccionado, selector
  de periodo, botón "Conectar Google", tarjetas de métricas, gráfico de
  evolución de la valoración media, distribución por estrellas, últimas
  reseñas, alertas recientes y recomendaciones de IA.
- **Generar respuesta con IA** (simulado): al pulsar "Generar respuesta" se
  abre un modal con un texto sugerido (plantillas locales, sin llamadas
  reales a OpenAI) que se puede editar, regenerar, guardar como borrador o
  marcar como aprobada. Nunca se publica en Google.
- **Estados de interfaz**: normal, vacío, cargando (skeletons), error y sin
  conexión con Google, todos con componentes reutilizables.
- **Resto de secciones** (Reseñas, Analítica, Solicitar reseñas, Alertas,
  Locales, Integraciones, Configuración): páginas temporales que indican que
  la función está en desarrollo.

## Cómo probarlo

1. Ejecuta `npm run dev` y abre `http://localhost:3000`.
2. En el encabezado del Resumen usa el selector **"Vista previa de
   estado"** para alternar entre Normal, Cargando, Vacío y Error, y comprobar
   cada estado de interfaz. Es un control exclusivo de esta fase (se
   eliminará al conectar datos reales).
3. En la barra lateral, cambia el **selector de local** a "Casa Bruno ·
   Puerto" para ver el estado de "sin conexión con Google".
4. Pulsa **"Generar respuesta"** en cualquier reseña para probar el modal de
   IA simulada (editar, regenerar, guardar borrador, aprobar).
5. Reduce el ancho de la ventana (o usa las herramientas de desarrollo del
   navegador) para comprobar el diseño responsive y el menú móvil (icono de
   hamburguesa).
6. Navega por el resto de opciones del menú para ver las páginas "en
   desarrollo".

## Errores y limitaciones conocidas

- Los datos son completamente simulados y en memoria: al recargar la página
  se pierden los cambios (borradores/aprobaciones de respuestas).
- El selector "Vista previa de estado" es una ayuda de demostración de esta
  fase; no representa una función real del producto.
- No hay autenticación real ni control de permisos por rol todavía (el
  modelo de datos ya distingue `owner`, `admin` y `employee`, pero no se
  aplican restricciones en la interfaz).
- No hay conexión real con Supabase, OpenAI ni Google Business Profile.
- `npm audit` reporta vulnerabilidades en dependencias de desarrollo
  (herramientas del propio `next`/`shadcn`), no en dependencias de
  producción de la aplicación.

## Próxima fase (propuesta, sin desarrollar)

- Autenticación real y conexión a Supabase (usuarios, empresas, locales,
  reseñas persistentes).
- Pantalla de **Reseñas** completa con filtros, búsqueda y paginación.
- Conexión real con Google Business Profile (lectura y publicación de
  respuestas).
- Generación de respuestas con la API de OpenAI.
- Generador de enlaces y códigos QR en **Solicitar reseñas**.
- Configuración de alertas reales y notificaciones.
- Gestión de locales y roles/permisos por miembro de empresa.
