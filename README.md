# Formulario de contacto (HTML + CSS + JS) para Vercel

Cuando alguien envía el form, te llega un mail con los datos. Usa [Resend](https://resend.com) y no tiene dependencias.

## Estructura

```
index.html
style.css
script.js
api/contact.js   <- función serverless de Vercel (acá va la config)
```

## Configuración

Abrí `api/contact.js` y completá las constantes de arriba:

```js
const RESEND_API_KEY = "re_...";          // tu API key de Resend
const TO_EMAIL = "tu-mail@ejemplo.com";   // mail donde recibís los mensajes
const FROM_EMAIL = "Formulario <onboarding@resend.dev>"; // dejalo así sin dominio propio
```

Sin dominio verificado, Resend solo permite enviar desde `onboarding@resend.dev`
y únicamente al mail con el que te registraste, así que `TO_EMAIL` tiene que ser ese.

La API key vive solo en el servidor (nunca llega al navegador), pero **no subas
este proyecto a un repo público de GitHub** con la key adentro.

## Deploy

Con la CLI, desde esta carpeta:

```
npm i -g vercel
vercel --prod
```

O subí la carpeta a un repo **privado** de GitHub e importalo en https://vercel.com/new.
