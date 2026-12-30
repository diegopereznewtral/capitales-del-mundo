# Capitales del mundo

## Hecho
- App (`app/`): 195 países con bandera y mapa; modos Jugar, Recordar, Lista y Contrarreloj.
- Niveles y continentes, pistas, racha con recompensas, curiosidades, población, español e inglés.
- Dos widgets de iPhone: `w-juego/` (Adivina la capital) y `w-repaso/` (Capital al vuelo).
- Vibración al responder: un toque corto al acertar y dos al fallar, al decir la capital de otro país o al agotarse el tiempo
  (`navigator.vibrate`, o el plugin Haptics si hay Capacitor). En Safari de iPhone no vibra: no admite `navigator.vibrate`.
- Botón «Compartir resultado» al terminar la Contrarreloj, en español e inglés, con el enlace
  https://capitales-del-mundo.vercel.app (menú de compartir; si no lo hay, copia al portapapeles). Prueba: `build/vibra.cjs`.
- Publicada como artifact de claude.ai: https://claude.ai/artifact/2rQZexFFVuf6hRWTXQFbaB

## Falta
- Probar en un iPhone real (solo se ha probado en navegador simulado).
- Confirmar que la celebración de récord ya no da tirones.
- Revisar los niveles de dificultad: son un primer borrador.
- Decidir si mirar la capital en Lista debe costar la racha (hoy se puede mirar sin perderla).

## Cómo se ejecuta
```
cd app && python3 -m http.server 8000
```
Abrir http://localhost:8000. Fuera de claude.ai la partida se guarda solo en el navegador.

## Cómo se regeneran los datos
```
cd build && npm ci && node build.mjs && node extra.mjs   # app/*.json
cd .. && python3 widgets.py                              # w-*/widget.js y widget.json
```
`build.mjs` lee `datos.txt` e `ingles.txt`; `extra.mjs`, las curiosidades, población y coordenadas.
`app/index.html` se edita a mano.

## Pruebas
`build/*.cjs` necesitan Playwright con Chromium y tienen la ruta `/home/user/capitales` escrita:
hay que clonar ahí o cambiarla. Algunas piden argumentos (carpeta de capturas o puerto).
