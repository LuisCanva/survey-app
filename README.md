# 📋 Survey App - Encuestas con Firebase

Una aplicación simple de encuestas con autenticación, persistencia de datos en Firebase y deployment en Vercel.

## 🎯 Características

✅ Autenticación por email/contraseña  
✅ 5 preguntas aleatorias con respuestas cerradas  
✅ Guardado automático de respuestas  
✅ Persistencia entre sesiones y navegadores  
✅ Interface limpia y responsive  
✅ Totalmente gratis en Vercel + Firebase  

---

## 📦 Estructura de Archivos

```
survey-app/
├── app/
│   ├── page.jsx              # Página principal con login
│   ├── page.css              # Estilos del login
│   ├── layout.jsx            # Layout de Next.js
│
├── components/
│   ├── Survey.jsx            # Componente de encuesta
│   └── Survey.css            # Estilos de encuesta
│
├── lib/
│   └── firebase.js           # Configuración de Firebase
│
├── package.json              # Dependencias
├── next.config.js            # Configuración Next.js
├── tsconfig.json             # Configuración TypeScript
├── .env.local                # Variables de entorno
├── .gitignore                # Git ignore
└── README.md                 # Este archivo
```

---

## 🚀 Setup Local

### 1. Clonar y instalar
```bash
git clone <tu-repo>
cd survey-app
npm install
```

### 2. Crear proyecto en Firebase

1. Ve a [firebase.google.com](https://firebase.google.com)
2. Crea un nuevo proyecto
3. Habilita "Authentication" → Email/Password
4. Crea una base de datos Firestore (modo producción)
5. Ve a Configuración del Proyecto → Claves Web
6. Copia las credenciales

### 3. Configurar variables de entorno

Crea `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

### 4. Crear usuario de prueba en Firebase

1. En Firebase Console → Authentication → Users
2. Crea un usuario con:
   - Email: `demo@example.com`
   - Contraseña: `demo123456`

### 5. Ejecutar localmente

```bash
npm run dev
```

Abre http://localhost:3000 y prueba con las credenciales del paso 4.

---

## 🌐 Deploy en Vercel

### 1. Pushear a GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Conectar con Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz login con GitHub
3. Importa tu repositorio
4. Haz clic en "Import"

### 3. Configurar variables de entorno

En Vercel, durante el setup:
- Llena los campos NEXT_PUBLIC_FIREBASE_* con tus credenciales
- Haz clic en "Deploy"

¡Listo! Tu app estará live en `tuproyecto.vercel.app`

---

## 🔥 Configuración de Firebase Firestore

Copia estas reglas de seguridad en Firebase Console → Firestore → Rules:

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

---

## 📝 Cómo usar

1. **Ingresar**: Usa email y contraseña
2. **Responder**: Selecciona una opción por pregunta
3. **Guardar**: Se guarda automáticamente
4. **Volver**: En otro navegador/dispositivo verás tus respuestas guardadas

---

## 🎨 Personalización

### Cambiar preguntas

En `components/Survey.jsx`, edita el array `QUESTIONS`:

```javascript
const QUESTIONS = [
  {
    id: 1,
    text: 'Tu pregunta aquí',
    options: ['Opción 1', 'Opción 2', 'Opción 3', 'Opción 4']
  },
  // ... más preguntas
];
```

### Cambiar colores

En `page.css` y `Survey.css`, edita las variables CSS:

```css
:root {
  --primary: #2563eb;      /* Color principal */
  --bg: #f8fafc;           /* Fondo */
  --text: #1e293b;         /* Texto */
  --success: #16a34a;      /* Éxito */
}
```

---

## 🆓 Costos

| Servicio | Precio | Notas |
|----------|--------|-------|
| **Vercel** | Gratis | Deploy, hasta 150 GB/mes |
| **Firebase** | Gratis | Auth + Firestore hasta 50k lecturas/día |
| **Total** | **$0** | Perfecto para desarrollo |

---

## ❓ Troubleshooting

### "Firebase no se conecta"
- Verifica que `NEXT_PUBLIC_FIREBASE_API_KEY` esté en `.env.local`
- Confirma que Authentication está habilitado en Firebase

### "Error al cargar respuestas"
- Revisa las reglas de Firestore (Rules)
- Asegúrate de que el usuario esté autenticado

### "Variables de entorno no funcionan en Vercel"
- En Vercel Dashboard → Settings → Environment Variables
- Añade todas las NEXT_PUBLIC_* variables
- Redeploy después de cambios

---

## 📚 Tecnologías

- **Next.js 14** - React framework
- **Firebase** - Auth + Firestore
- **Vercel** - Hosting
- **CSS Vanilla** - Estilos simples

---

## 📄 Licencia

Libre para usar y modificar.

---

## 💡 Próximas mejoras

- [ ] Agregar más preguntas aleatorias
- [ ] Mostrar estadísticas de respuestas
- [ ] Exportar datos a CSV
- [ ] Multi-idioma
- [ ] Dark mode

---

¡Hecho! 🎉

