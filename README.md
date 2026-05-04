# PokéCards Market - PockéStock <img width="225" height="225" alt="image" src="https://github.com/user-attachments/assets/6f102414-9703-4c42-980d-6e0bb354011e" />


> Sistema de e-commerce de cartas coleccionables Pokémon con pagos via PayPal Sandbox.  
> © 2026 **Yahir Enrique Romero Flores** — Proyecto Académico Universidad UNIVO

---

## Tecnologías principales

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- `@paypal/react-paypal-js`
- Axios
- React Hot Toast

---

## 📁 Estructura del Proyecto

```
pokecards-market/
├── public/
│   └── pokeball.svg              # Favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Barra de navegación sticky
│   │   ├── MarketGrid.jsx        # Grid responsivo + Skeletons
│   │   ├── MyCardsSection.jsx    # Filtro "Mis Compras"
│   │   ├── PayPalPurchaseButton.jsx  # Botón PayPal encapsulado
│   │   ├── PokeCard.jsx          # Carta individual con overlay
│   │   └── PurchaseModal.jsx     # Modal de compra
│   ├── context/
│   │   └── PurchaseContext.jsx   # Estado global + localStorage
│   ├── hooks/
│   │   └── usePokemonData.js     # Fetching PokéAPI + calculatePrice()
│   ├── App.jsx                   # Shell principal
│   ├── index.css                 # Estilos globales + Tailwind
│   └── main.jsx                  # Entry point + PayPalScriptProvider
├── .env.example                  # Template de variables de entorno
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Cómo ejecutar

1. Abrir la carpeta del proyecto:

```bash
cd pokecards-market
```

2. Instalar dependencias:

```bash
npm install
```

3. Configurar variables de entorno:

```bash
copy .env.example .env
```

4. Abrir `.env` y pegar tu `VITE_PAYPAL_CLIENT_ID`.

5. Iniciar el servidor:

```bash
npm run dev
```

La app quedará disponible en `http://localhost:5173`.

---

## PayPal Sandbox

La integración usa PayPal Sandbox para pruebas. Debes generar un `Client ID` en tu cuenta de desarrollador de PayPal y colocarlo en `.env`.

Para ello:

1. Ve a `developer.paypal.com`
2. Abre `My Apps & Credentials`
3. Crea o usa una app Sandbox
4. Copia el `Client ID`
5. Pégalo en `.env`

---

## Cómo funciona la compra

- `usePokemonData` carga los Pokémon desde PokéAPI.
- `MarketGrid` muestra las cartas disponibles.
- Al hacer clic en comprar, aparece `PurchaseModal`.
- `PayPalPurchaseButton` crea la orden de pago y procesa la transacción.
- Cuando el pago se aprueba, `PurchaseContext` marca la carta como comprada.

---

## Lógica de precios

Los precios se obtienen en `src/hooks/usePokemonData.js` según la experiencia base:

- Sin datos: `4.99 USD`
- < 70: `6.99 USD`
- 70–119: `12.99 USD`
- 120–179: `19.99 USD`
- 180–249: `29.99 USD`
- ≥ 250: `49.99 USD`

---

## Detalles importantes

- El estado de compras se guarda en `localStorage` con la clave `pokecards_purchased`.
- `PayPalPurchaseButton.jsx` utiliza `forceReRender` para evitar que PayPal reutilice la orden anterior y cobre un precio incorrecto.
- Toda la lógica de pago está centralizada en `src/components/PayPalPurchaseButton.jsx`, por lo que cambiar de proveedor de pago es más sencillo.

---

## Comandos útiles

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run preview  # ver el build generado
```

---

### Para el ingeniero

El flujo principal es:

1. `usePokemonData` carga los datos.
2. `MarketGrid` muestra las cartas.
3. El usuario abre el modal de compra.
4. `PayPalPurchaseButton` crea y aprueba la orden.
5. `PurchaseContext` guarda la compra.

Este README ya no incluye credenciales de prueba específicas, solo la guía de configuración de PayPal Sandbox.
