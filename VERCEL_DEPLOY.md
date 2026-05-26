# 🚀 GUÍA RÁPIDA - DEPLOY EN VERCEL

## Paso 1: Preparar GitHub
```bash
git init
git add .
git commit -m "Survey app inicial"
git remote add origin https://github.com/tuusuario/survey-app.git
git branch -M main
git push -u origin main
```

## Paso 2: Conectar Vercel
1. Ve a https://vercel.com
2. Haz clic en "Sign Up" (con GitHub)
3. Autoriza Vercel a acceder a tus repos
4. Haz clic en "Import Project"
5. Selecciona tu repositorio "survey-app"

## Paso 3: Configurar Variables de Entorno
En la pantalla de Vercel, antes de deployar:

1. Desplaza hasta "Environment Variables"
2. Agrega cada una (desde tu Firebase):

| Variable | Valor |
|----------|-------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | AIzaSyD... |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | survey-app-xxx.firebaseapp.com |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | survey-app-xxx |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | survey-app-xxx.appspot.com |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | 123456789 |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | 1:123456789:web:abc123... |

3. Haz clic en "Deploy"

## Paso 4: Esperar Deploy
- Vercel construirá tu app automáticamente
- Verás un URL como: `https://survey-app-xxxxxx.vercel.app`
- ¡Tu app está LIVE! 🎉

## Paso 5: Actualizaciones Futuras
Cada vez que hagas `git push` a main:
```bash
git add .
git commit -m "Nueva actualización"
git push origin main
```

Vercel redeploy automáticamente. ✅

## Costos
- Vercel: **GRATIS** (150 GB/mes)
- Firebase: **GRATIS** (50k lecturas/día)
- **Total: $0** 💰

---

¿Problemas? Revisa los logs en Vercel Dashboard → tu proyecto → Deployments
