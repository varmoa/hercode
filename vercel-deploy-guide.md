# 🚀 Guía Completa: Deploy en Vercel

## Método 1: Deploy rápido con GitHub (RECOMENDADO)

Este es el método más fácil y recomendado. Vercel se conecta con tu repositorio de GitHub y redeploya automáticamente cada vez que haces push.

### Paso 1: Crear un repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión
2. Haz clic en el ícono `+` en la esquina superior derecha
3. Selecciona **New repository**
4. Nombre: `herocode-landing` (o tu preferencia)
5. Descripción: "Landing page para Herocode - Coming Soon"
6. Elige **Public** (recomendado para portafolios)
7. **NO** inicialices con README, .gitignore, ni licencia
8. Haz clic en **Create repository**

### Paso 2: Pushear tu código a GitHub

En tu terminal (dentro del proyecto Herocode):

```bash
# Inicializar git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit: Herocode Coming Soon page"

# Renombrar rama a 'main' (si es necesario)
git branch -M main

# Agregar el remoto (reemplaza TU_USUARIO y herocode-landing)
git remote add origin https://github.com/TU_USUARIO/herocode-landing.git

# Pushear a GitHub
git push -u origin main
```

**Nota:** Si GitHub pide credenciales, usa un Personal Access Token:
1. Ve a GitHub → Settings → Developer settings → Personal access tokens
2. Genera un token con permisos `repo`
3. Usa ese token como contraseña

### Paso 3: Conectar Vercel con GitHub

1. Ve a [vercel.com](https://vercel.com) e inicia sesión (o crea cuenta)
2. Haz clic en **Add New** → **Project**
3. Haz clic en **Continue with GitHub**
4. Vercel te pedirá autorizar el acceso a GitHub
5. Elige **Install** para "All repositories" o solo "herocode-landing"
6. Una vez autorizado, busca tu repositorio `herocode-landing`
7. Selecciona el repositorio

### Paso 4: Configurar el deploy

Vercel debería detectar automáticamente que es un proyecto **Vite + React**.

**Verifica los siguientes campos:**
- **Framework Preset**: `Vite`
- **Root Directory**: `.` (raíz del proyecto)
- **Build Command**: `npm run build` (automático)
- **Output Directory**: `dist` (automático)

Haz clic en **Deploy**

### Paso 5: ¡Listo! 🎉

Vercel ahora está desplegando tu sitio. Verás una pantalla con el progreso del build. Cuando termine, tendrás una URL como:

```
https://herocode-landing.vercel.app
```

Visita esta URL y ¡tu landing page está en vivo!

---

## Método 2: Deploy con Vercel CLI (Alternativa)

Si prefieres controlar todo desde la terminal:

### Paso 1: Instalar Vercel CLI

```bash
npm install -g vercel
```

### Paso 2: Login en Vercel

```bash
vercel login
```

Te abrirá el navegador para confirmar. Haz clic en **Authorize**.

### Paso 3: Deploy

En tu proyecto:

```bash
vercel
```

Responde las preguntas:
- **Set up and deploy?** → `y`
- **Which scope?** → Tu cuenta
- **Link to existing project?** → `n` (primera vez)
- **Project name?** → `herocode-landing`
- **Directory?** → `.`
- **Want to modify?** → `n`

¡Y listo! Tu proyecto está en Vercel.

---

## Agregar dominio personalizado (Opcional)

### Opción A: Dominio con Vercel Domains (Fácil)

1. Ve a tu proyecto en Vercel Dashboard
2. Haz clic en **Settings**
3. Selecciona **Domains**
4. Haz clic en **Add Domain**
5. Escribe tu dominio (ej: `herocode.com`)
6. Vercel te ofrecerá comprarlo

### Opción B: Dominio existente de GoDaddy, Hostinger, etc.

1. En Vercel Dashboard → **Settings** → **Domains**
2. Haz clic en **Add Domain**
3. Escribe tu dominio (ej: `herocode.com`)
4. Vercel te mostrará un valor **CNAME**
5. Ve al panel de tu proveedor (GoDaddy, Hostinger, etc.)
6. Añade un registro DNS:
   - **Tipo**: CNAME
   - **Nombre**: `www`
   - **Valor**: El CNAME de Vercel
7. Espera a que el DNS se propague (hasta 48 horas, generalmente minutos)

---

## Configuración avanzada (Opcional)

### Environment Variables (Si tienes backend)

1. Vercel Dashboard → **Settings** → **Environment Variables**
2. Haz clic en **Add**
3. Ingresa la variable (ej: `REACT_APP_API_URL`)
4. Selecciona los ambientes: Production, Preview, Development
5. Haz clic en **Save and Deploy**

**Acceder en tu código:**
```javascript
const apiUrl = process.env.REACT_APP_API_URL
```

### Redirecciones personalizadas (vercel.json)

Si necesitas redirecciones especiales, crea un archivo `vercel.json` en la raíz:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/.*",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

---

## Auto-deployments con GitHub

Una vez conectado, cada vez que hagas `git push`:

1. Vercel detecta los cambios automáticamente
2. Inicia un nuevo build
3. Si es exitoso, actualiza tu sitio live
4. Si falla, te notifica por email

**Flujo típico:**
```bash
# Hacer cambios locales
git add .
git commit -m "Cambios en el landing page"
git push origin main

# ✨ Vercel automáticamente redeploya tu sitio ✨
```

---

## Monitoreo y Analytics

En el Dashboard de Vercel puedes ver:

- **Deployments**: Historial de todos tus deploys
- **Logs**: Errores de build o runtime
- **Analytics**: (Requiere plan Pro) - Métricas de visitantes
- **Speed Insights**: Rendimiento y Core Web Vitals

---

## Troubleshooting

### Build falla en Vercel pero funciona localmente

**Solución:**
1. Verifica que todos los archivos estén en Git: `git status`
2. Revisa los logs del deploy en Vercel
3. Intenta el build localmente: `npm run build`
4. Sube un fix: `git push`

### El sitio muestra "Cannot GET /"

**Solución:** Crea `vercel.json` en la raíz:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Domain no resuelve

**Solución:**
1. Verifica que los registros DNS sean correctos
2. Espera a propagación (hasta 48h)
3. Intenta: `nslookup herocode.com` en terminal
4. Verifica en Vercel que el dominio esté en estado "Valid"

### Cambios no aparecen en el sitio

**Solución:**
1. Limpia cache del navegador: Ctrl+Shift+Del (Windows) o Cmd+Shift+Del (Mac)
2. Intenta una ventana privada
3. En Vercel, haz un "Redeploy" manual en el dashboard

---

## Comandos útiles

```bash
# Ver estado del proyecto
vercel --prod

# Ver logs en tiempo real
vercel logs

# Abrir el proyecto en el navegador
vercel --prod

# Redeploy forzado (desde CLI)
vercel --prod --force

# Abrir el dashboard
vercel dashboard
```

---

## Security & Best Practices

✅ **Siempre usa HTTPS** - Vercel lo proporciona gratis  
✅ **Nunca commits secretos** - Usa environment variables  
✅ **Configura main branch protection** en GitHub  
✅ **Revisa los logs** regularmente  
✅ **Actualiza dependencias** frecuentemente  

```bash
# Actualizar dependencias
npm update
npm audit fix
```

---

## Próximas acciones después del deploy

1. ✅ Verifica que el sitio funciona en producción
2. ✅ Prueba el formulario de email
3. ✅ Chequea responsive en móvil
4. ✅ Verifica Core Web Vitals (Lighthouse)
5. ✅ Configura Google Analytics (opcional)
6. ✅ Añade custom domain (opcional)
7. ✅ Configura CI/CD más avanzado (opcional)

---

## Links útiles

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Documentación Vercel](https://vercel.com/docs)
- [Vercel para Vite](https://vercel.com/docs/frameworks/vite)
- [Dominios en Vercel](https://vercel.com/docs/domains)

---

**¡Tu Herocode Landing Page está lista para el mundo! 🌍**

Si necesitas ayuda, contacta el soporte de Vercel o revisa la documentación oficial.