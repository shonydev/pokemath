# PokéMath

Una Pokédex interactiva de funciones matemáticas. Explorá familias, observá sus gráficas y modificá parámetros en un laboratorio visual.

## Aplicación

👉 **[Abrir PokéMath](https://shonydev.github.io/pokemath/)**

## Catálogo de funciones

Las funciones están organizadas en generaciones según su familia matemática. Cada generación agrupa funciones con características y comportamientos relacionados.

### GX-01 · Lineales y afines
- Identidad — f(x) = x
- Lineal — f(x) = ax
- Afín — f(x) = ax + b
- Constante — f(x) = c

### GX-02 · Cuadráticas y polinómicas
- Cuadrática — f(x) = ax² + bx + c
- Cúbica — f(x) = ax³ + bx² + cx + d
- Polinómica de cuarto grado — f(x) = x⁴
- Potencia — f(x) = xⁿ
- Valor absoluto — f(x) = |x|

### GX-03 · Radicales
- Raíz cuadrada — f(x) = √x
- Raíz cúbica — f(x) = ∛x
- Raíz n-ésima — f(x) = ⁿ√x

### GX-04 · Racionales
- Inversa simple — f(x) = 1 / x
- Racional — f(x) = P(x) / Q(x)
- Homográfica — f(x) = (ax + b) / (x + 1)
- Proporcionalidad inversa — f(x) = a / x

### GX-05 · Exponenciales y logarítmicas
- Exponencial — f(x) = aˣ
- Exponencial general — f(x) = c · aˣ
- Exponencial natural — f(x) = eˣ
- Logarítmica — f(x) = logₐ(x)
- Logaritmo natural — f(x) = ln(x)

### GX-06 · Trigonométricas
- Seno — f(x) = sen(x)
- Coseno — f(x) = cos(x)
- Tangente — f(x) = tan(x)
- Cotangente — f(x) = cot(x)
- Secante — f(x) = sec(x)
- Cosecante — f(x) = csc(x)

### GX-07 · Trigonométricas inversas
- Arcoseno — f(x) = arcsen(x)
- Arcocoseno — f(x) = arccos(x)
- Arcotangente — f(x) = arctan(x)

### GX-08 · Especiales
- Escalón — f(x) = ⌊x⌋
- Techo — f(x) = ⌈x⌉
- Signo — f(x) = sgn(x)
- Parte fraccionaria — f(x) = x − ⌊x⌋
- Definida por tramos — depende del intervalo
- Gaussiana — f(x) = e^(−x²)
- Logística — f(x) = 1 / (1 + e^(−x))

**Total: 37 funciones en 8 generaciones.**

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

La aplicación se publica en GitHub Pages mediante GitHub Actions.
