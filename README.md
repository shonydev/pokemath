# PokéMath

Una Pokédex interactiva de funciones matemáticas. Explorá familias, observá sus gráficas y modificá parámetros en un laboratorio visual.

## Aplicación

👉 **[Abrir PokéMath](https://shonydev.github.io/pokemath/)**

## Catálogo de funciones

Las funciones están organizadas en generaciones según su familia matemática. Cada generación agrupa funciones con características y comportamientos relacionados.

### GX-01 · Lineales y afines
1. Identidad — f(x) = x
2. Lineal — f(x) = ax
3. Afín — f(x) = ax + b
4. Constante — f(x) = c
5. Proporcionalidad inversa — f(x) = a / x

### GX-02 · Cuadráticas y polinómicas
6. Cuadrática — f(x) = ax² + bx + c
7. Cúbica — f(x) = ax³ + bx² + cx + d
8. Polinómica de cuarto grado — f(x) = x⁴
9. Potencia — f(x) = xⁿ
10. Valor absoluto — f(x) = |x|

### GX-03 · Radicales
11. Raíz cuadrada — f(x) = √x
12. Raíz cúbica — f(x) = ∛x
13. Raíz n-ésima — f(x) = ⁿ√x

### GX-04 · Racionales
14. Inversa simple — f(x) = 1 / x
15. Racional — f(x) = P(x) / Q(x)
16. Homográfica — f(x) = (ax + b) / (cx + d)

### GX-05 · Exponenciales y logarítmicas
17. Exponencial — f(x) = aˣ
18. Exponencial general — f(x) = c · aˣ
19. Exponencial natural — f(x) = eˣ
20. Logarítmica — f(x) = logₐ(x)
21. Logaritmo natural — f(x) = ln(x)

### GX-06 · Trigonométricas
22. Seno — f(x) = sen(x)
23. Coseno — f(x) = cos(x)
24. Tangente — f(x) = tan(x)
25. Cotangente — f(x) = cot(x)
26. Secante — f(x) = sec(x)
27. Cosecante — f(x) = csc(x)

### GX-07 · Trigonométricas inversas
28. Arcoseno — f(x) = arcsen(x)
29. Arcocoseno — f(x) = arccos(x)
30. Arcotangente — f(x) = arctan(x)

### GX-08 · Especiales
31. Escalón — f(x) = ⌊x⌋
32. Techo — f(x) = ⌈x⌉
33. Signo — f(x) = sgn(x)
34. Parte fraccionaria — f(x) = x − ⌊x⌋
35. Definida por tramos — depende del intervalo
36. Gaussiana — f(x) = e^(−x²)
37. Logística — f(x) = 1 / (1 + e^(−x))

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
