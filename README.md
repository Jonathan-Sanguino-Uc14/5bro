# 5Bro web

Sitio oficial y dashboard financiero de 5Bro. La portada está en `/`, el acceso en `/login/`, el registro en `/registro/` y la distribución de Android en `/descargar/`. El dashboard privado en `/dashboard/` consulta ventas, inventario y operaciones del mismo Supabase que Flutter.

## Tecnologías

- **Next.js** (App Router, `output: 'export'`)
- **Supabase** (autenticación y base de datos, cliente de navegador)
- **Tailwind CSS** + **shadcn/ui**
- **ECharts** para gráficos

## Configuración local

### 1. Instalar dependencias

```bash
npm ci
```

### 2. Variables de entorno

Crear `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

> Nunca commitear `.env.local`. Está en `.gitignore`.

### 3. Correr en desarrollo

```bash
npm run dev
```

### 4. Build local (simula GitHub Pages)

```bash
NEXT_PUBLIC_BASE_PATH=/5bro npm run build
```

Los archivos estáticos quedan en `out/`.

## Despliegue en GitHub Pages

### Configuración de secretos en el repositorio

En **Settings → Secrets and variables → Actions**, agregar:

| Nombre | Valor |
|--------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key del proyecto Supabase |

### Rama de deploy

El workflow `.github/workflows/deploy-pages.yml` se dispara al hacer push a la rama `dashboard`. Genera el sitio estático con `basePath=/5bro` y lo publica en la rama `gh-pages`.

### Configurar GitHub Pages

En **Settings → Pages**:
- **Source**: Deploy from a branch
- **Branch**: `gh-pages` / `/ (root)`

El sitio queda disponible en: `https://<usuario>.github.io/5bro/`

## Estructura

```
src/
  app/
    dashboard/           # Páginas del dashboard (client components)
    login/               # Página de login
  components/            # Componentes reutilizables
  lib/
    auth/                # AuthProvider y hook useAuth
    data/                # Fetchers de Supabase (browser client)
    metrics.ts           # Funciones de agregación puras
    periods.ts           # Manejo de rangos de fechas
    supabase/client.ts   # Cliente de Supabase para el navegador
  types/                 # Tipos TypeScript
public/
  .nojekyll              # Evita que GitHub Pages procese _next/ como Jekyll
```

## Autenticación

La autenticación se comparte con Flutter mediante Supabase Auth. El cliente de navegador conserva la sesión en cookies y el dashboard valida el token con Supabase antes de montar sus páginas. Las consultas se hacen con la identidad del usuario. Las políticas Row Level Security (RLS) del proyecto compartido son el control de acceso a los registros.

En **Authentication → URL Configuration**, agrega las URL completas de `/login/` para cada entorno. Por ejemplo, `http://localhost:3000/login/` o `https://<usuario>.github.io/5bro/login/`. Verifica que el trigger de perfiles del proyecto use `raw_user_meta_data.business_name`, igual que para el registro móvil. Usa la clave pública anon o publishable en la web.

Para comprobar la integración, usa dos cuentas de prueba. Registra una venta con la primera desde Flutter y localízala en el mismo periodo desde el dashboard. Confirma que la segunda no puede verla. Repite con una cuenta recién registrada y confirma que puede acceder desde ambas plataformas.

## Asistente web

Publica la función `asistente` del directorio `cinco_bro/supabase/` en el mismo proyecto de Supabase y configura `GEMINI_API_KEY` como secreto de la función. La app Flutter puede apuntar `AI_URL` a `https://<proyecto>.supabase.co/functions/v1/asistente`. Habilita `NEXT_PUBLIC_AI_ENABLED=true` en el siguiente build web. El navegador invoca esa función con el token de Supabase y la función valida la sesión antes de consultar los datos.

## Publicar una versión de Android

1. Actualiza `version` en `cinco_bro/pubspec.yaml` y aumenta el número de compilación.
2. Configura `cinco_bro/android/key.properties` con `storeFile`, `storePassword`, `keyAlias` y `keyPassword`. `storeFile` es una ruta absoluta o relativa a `cinco_bro/android`. Conserva una copia segura del keystore y reutiliza la misma clave y el identificador de la app para que Android acepte actualizaciones sobre la versión publicada. Sigue la [guía de firma de Flutter](https://docs.flutter.dev/deployment/android).
3. Desde `cinco_bro/`, ejecuta `flutter build apk --release --dart-define-from-file=dart_define.json`. Usa las URL de producción en la configuración de Flutter. Verifica `build/app/outputs/flutter-apk/app-release.apk` con `apksigner verify --print-certs` e instala el APK en un dispositivo de prueba. Comprueba el requisito mínimo con `apkanalyzer manifest min-sdk`.
4. Publica el APK firmado como archivo adjunto de GitHub Releases o en un servidor HTTPS de archivos. Configura las variables de `.env.example` con el enlace directo al archivo `.apk`, versión, tamaño exacto en bytes, fecha ISO `AAAA-MM-DD`, requisito de Android y notas. En GitHub Pages estas son variables de Actions. Reconstruye la web y prueba el enlace en una ventana privada.

La página de descarga muestra el instalador cuando están completos sus metadatos. El QR incluido apunta a `https://jonathan-sanguino-uc14.github.io/5bro/descargar/`. Si usas otro dominio, genera un PNG con la URL HTTPS final de `/descargar/`, guárdalo en `public/5bro/` y configura el nombre con `NEXT_PUBLIC_DOWNLOAD_QR`.

## Vercel y dominio personalizado

Importa el repositorio del dashboard en Vercel con el preset Next.js y configura las variables de `.env.example`. Para servir el sitio desde la raíz deja `NEXT_PUBLIC_BASE_PATH` vacío. Añade el dominio desde **Settings → Domains**, aplica los registros DNS que indique Vercel y verifica HTTPS. Añade la URL de acceso del dominio a Supabase y actualiza el QR. El workflow de GitHub Pages usa `/5bro` como prefijo para el sitio del repositorio. Si Pages sirve desde la raíz de un dominio personalizado, quita ese prefijo en el workflow.

## Referencias de diseño

La interfaz reutiliza los componentes existentes de [shadcn/ui (MIT)](https://github.com/shadcn-ui/ui), iconos de [Lucide (ISC)](https://github.com/lucide-icons/lucide) y animaciones de [Motion (MIT)](https://github.com/motiondivision/motion). La composición adapta patrones de Bento y presentación de producto de las referencias al sistema visual de Flutter. El teléfono muestra una captura del asistente existente y la vista del panel explica su estado inicial sin cifras de ejemplo.

No hay server components, server actions ni middleware en este proyecto.
