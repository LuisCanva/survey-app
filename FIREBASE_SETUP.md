# ⚡ GUÍA RÁPIDA - FIREBASE SETUP

## Paso 1: Crear Proyecto Firebase
1. Ve a https://console.firebase.google.com
2. Haz clic en "Agregar proyecto"
3. Nombre: "survey-app"
4. Siguiente → Desactiva "Google Analytics" → Crear proyecto

## Paso 2: Habilitar Autenticación
1. En Firebase → Authentication
2. Haz clic en "Comenzar"
3. Email/Password → Habilitar
4. Crea un usuario:
   - Email: demo@example.com
   - Contraseña: demo123456

## Paso 3: Crear Firestore Database
1. En Firebase → Firestore Database
2. "Create Database"
3. Ubicación: Selecciona más cercana
4. Modo de seguridad: Prueba (cambiaremos después)
5. Habilitar

## Paso 4: Obtener Credenciales
1. Configuración del Proyecto (ícono engranaje)
2. General
3. Tu apps → Web (</> )
4. Copia el JSON con firebaseConfig

## Paso 5: Agregar Reglas de Firestore
1. Firestore → Rules
2. Reemplaza el contenido con:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /surveys/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

3. Publicar

## Paso 6: Crear .env.local
En la raíz de tu proyecto, crea `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=survey-app-xxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=survey-app-xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=survey-app-xxx.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123...
```

## Listo! ✅
Ahora puedes correr: `npm run dev`
