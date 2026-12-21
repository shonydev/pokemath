export type Kind = 'linear' | 'quadratic' | 'cubic' | 'power' | 'absolute' | 'root' | 'rational' | 'exponential' | 'logarithmic' | 'trigonometric' | 'inverse-trigonometric' | 'special'

export type FunctionEntry = {
  id: number
  generation: string
  family: string
  kind: Kind
  name: string
  formula: string
  description: string
  traits: string[]
  color: string
  evaluate: (x: number, a: number, b: number) => number
}

const safe = (fn: (x: number) => number) => (x: number) => {
  const y = fn(x)
  return Number.isFinite(y) && Math.abs(y) < 1e6 ? y : NaN
}

export const functions: FunctionEntry[] = [
  // GX-01 · Lineales y afines
  {id:1,generation:'GX-01',family:'Lineales y afines',kind:'linear',name:'Identidad',formula:'f(x) = x',description:'Cada valor de entrada se conserva: la gráfica es una recta que pasa por el origen.',traits:['Pendiente 1','Pasa por el origen','Crecimiento uniforme'],color:'#a3e635',evaluate:x=>x},
  {id:2,generation:'GX-01',family:'Lineales y afines',kind:'linear',name:'Lineal',formula:'f(x) = ax',description:'Relaciona las variables mediante una razón de cambio constante.',traits:['Pendiente constante','Proporcionalidad directa','Pasa por el origen'],color:'#a3e635',evaluate:(x,a)=>a*x},
  {id:3,generation:'GX-01',family:'Lineales y afines',kind:'linear',name:'Afín',formula:'f(x) = ax + b',description:'Es una recta cuya inclinación depende de a y cuyo desplazamiento vertical depende de b.',traits:['Pendiente','Ordenada al origen','Recta'],color:'#a3e635',evaluate:(x,a,b)=>a*x+b},
  {id:4,generation:'GX-01',family:'Lineales y afines',kind:'linear',name:'Constante',formula:'f(x) = c',description:'Todos los valores de entrada tienen la misma imagen: una recta horizontal.',traits:['Pendiente cero','Imagen constante','Recta horizontal'],color:'#a3e635',evaluate:(x,a)=>a},
  {id:5,generation:'GX-01',family:'Lineales y afines',kind:'rational',name:'Proporcionalidad inversa',formula:'f(x) = a / x',description:'Al aumentar el valor absoluto de x, el valor absoluto de la función disminuye.',traits:['Hipérbola','Asíntotas en los ejes','Dominio sin el cero'],color:'#a3e635',evaluate:(x,a)=>safe(()=>a/x)(x)},
  // GX-02 · Cuadráticas y polinómicas
  {id:6,generation:'GX-02',family:'Cuadráticas y polinómicas',kind:'quadratic',name:'Cuadrática',formula:'f(x) = ax² + bx + 1',description:'Su gráfica es una parábola con un vértice y un sentido de concavidad.',traits:['Grado 2','Vértice','Concavidad'],color:'#fb923c',evaluate:(x,a,b)=>a*x*x+b*x+1},
  {id:7,generation:'GX-02',family:'Cuadráticas y polinómicas',kind:'cubic',name:'Cúbica',formula:'f(x) = ax³ + bx² + x',description:'Polinomio de tercer grado; puede presentar cambios de curvatura.',traits:['Grado 3','Punto de inflexión','Comportamiento extremo'],color:'#fb923c',evaluate:(x,a,b)=>a*x*x*x+b*x*x+x},
  {id:8,generation:'GX-02',family:'Cuadráticas y polinómicas',kind:'power',name:'Polinómica de cuarto grado',formula:'f(x) = x⁴',description:'Una curva de cuarto grado que crece hacia ambos extremos.',traits:['Grado 4','Función par','Mínimo global'],color:'#fb923c',evaluate:x=>Math.pow(x,4)},
  {id:9,generation:'GX-02',family:'Cuadráticas y polinómicas',kind:'power',name:'Potencia',formula:'f(x) = xⁿ',description:'La variable se eleva a un exponente; la forma cambia según n.',traits:['Exponente variable','Familia de curvas','Simetría según n'],color:'#fb923c',evaluate:(x,a)=>Math.pow(x,Math.max(1,Math.round(a)))},
  {id:10,generation:'GX-02',family:'Cuadráticas y polinómicas',kind:'absolute',name:'Valor absoluto',formula:'f(x) = |x|',description:'Devuelve la distancia de x al cero, por eso nunca toma valores negativos.',traits:['Imagen no negativa','Función par','Vértice en el origen'],color:'#fb923c',evaluate:x=>Math.abs(x)},
  // GX-03 · Radicales
  {id:11,generation:'GX-03',family:'Radicales',kind:'root',name:'Raíz cuadrada',formula:'f(x) = √x',description:'Invierte la operación de elevar al cuadrado y solo admite entradas no negativas.',traits:['Dominio x ≥ 0','Creciente','Imagen no negativa'],color:'#c084fc',evaluate:x=>x<0?NaN:Math.sqrt(x)},
  {id:12,generation:'GX-03',family:'Radicales',kind:'root',name:'Raíz cúbica',formula:'f(x) = ∛x',description:'Está definida para todos los reales y conserva el signo de la entrada.',traits:['Dominio real','Creciente','Función impar'],color:'#c084fc',evaluate:x=>Math.sign(x)*Math.pow(Math.abs(x),1/3)},
  {id:13,generation:'GX-03',family:'Radicales',kind:'root',name:'Raíz n-ésima',formula:'f(x) = ⁿ√x',description:'Generaliza las raíces; el dominio depende de si el índice es par o impar.',traits:['Índice n','Dominio según n','Inversa de una potencia'],color:'#c084fc',evaluate:x=>x<0?NaN:Math.sqrt(x)},
  // GX-04 · Racionales
  {id:14,generation:'GX-04',family:'Racionales',kind:'rational',name:'Inversa simple',formula:'f(x) = 1 / x',description:'Hipérbola con asíntotas en ambos ejes coordenados.',traits:['Dominio x ≠ 0','Asíntota vertical','Asíntota horizontal'],color:'#f472b6',evaluate:x=>x===0?NaN:1/x},
  {id:15,generation:'GX-04',family:'Racionales',kind:'rational',name:'Racional',formula:'f(x) = P(x) / Q(x)',description:'Cociente de polinomios; no está definida donde el denominador se anula.',traits:['Cociente de polinomios','Dominio restringido','Asíntotas posibles'],color:'#f472b6',evaluate:x=>x===1?NaN:(x*x+1)/(x-1)},
  {id:16,generation:'GX-04',family:'Racionales',kind:'rational',name:'Homográfica',formula:'f(x) = (ax + b) / (cx + d)',description:'Transformación de la función inversa: su gráfica suele ser una hipérbola.',traits:['Asíntota vertical','Asíntota horizontal','Centro de simetría'],color:'#f472b6',evaluate:(x,a,b)=>(a*x+b)/(x+1)},
  // GX-05 · Exponenciales y logarítmicas
  {id:17,generation:'GX-05',family:'Exponenciales y logarítmicas',kind:'exponential',name:'Exponencial',formula:'f(x) = aˣ',description:'La variable está en el exponente; la base determina si crece o decrece.',traits:['Base positiva distinta de 1','Pasa por (0, 1)','Asíntota horizontal'],color:'#38bdf8',evaluate:(x,a)=>Math.pow(Math.max(.1,a),x)},
  {id:18,generation:'GX-05',family:'Exponenciales y logarítmicas',kind:'exponential',name:'Exponencial general',formula:'f(x) = c · aˣ',description:'Escala verticalmente una función exponencial mediante el factor c.',traits:['Crecimiento multiplicativo','Factor de escala','Asíntota horizontal'],color:'#38bdf8',evaluate:(x,a,b)=>b*Math.pow(Math.max(.1,a),x)},
  {id:19,generation:'GX-05',family:'Exponenciales y logarítmicas',kind:'exponential',name:'Exponencial natural',formula:'f(x) = eˣ',description:'Exponencial de base e, fundamental en modelos de cambio continuo.',traits:['Base e','Derivada igual a sí misma','Siempre positiva'],color:'#38bdf8',evaluate:x=>Math.exp(x)},
  {id:20,generation:'GX-05',family:'Exponenciales y logarítmicas',kind:'logarithmic',name:'Logarítmica',formula:'f(x) = logₐ(x)',description:'Es la función inversa de la exponencial de base a.',traits:['Dominio x > 0','Asíntota vertical','Pasa por (1, 0)'],color:'#38bdf8',evaluate:(x,a)=>x<=0?NaN:Math.log(x)/Math.log(Math.max(.1,a))},
  {id:21,generation:'GX-05',family:'Exponenciales y logarítmicas',kind:'logarithmic',name:'Logaritmo natural',formula:'f(x) = ln(x)',description:'Logaritmo de base e, inverso de la exponencial natural.',traits:['Dominio x > 0','Base e','Creciente'],color:'#38bdf8',evaluate:x=>x<=0?NaN:Math.log(x)},
  // GX-06 · Trigonométricas
  {id:22,generation:'GX-06',family:'Trigonométricas',kind:'trigonometric',name:'Seno',formula:'f(x) = sen(x)',description:'Oscila periódicamente entre −1 y 1.',traits:['Período 2π','Amplitud 1','Función impar'],color:'#fbbf24',evaluate:x=>Math.sin(x)},
  {id:23,generation:'GX-06',family:'Trigonométricas',kind:'trigonometric',name:'Coseno',formula:'f(x) = cos(x)',description:'Onda periódica que comienza en su valor máximo.',traits:['Período 2π','Amplitud 1','Función par'],color:'#fbbf24',evaluate:x=>Math.cos(x)},
  {id:24,generation:'GX-06',family:'Trigonométricas',kind:'trigonometric',name:'Tangente',formula:'f(x) = tan(x)',description:'Función periódica con discontinuidades y asíntotas verticales.',traits:['Período π','Asíntotas verticales','No acotada'],color:'#fbbf24',evaluate:x=>Math.abs(Math.cos(x))<.025?NaN:Math.tan(x)},
  {id:25,generation:'GX-06',family:'Trigonométricas',kind:'trigonometric',name:'Cotangente',formula:'f(x) = cot(x)',description:'Cociente entre coseno y seno, con asíntotas donde el seno vale cero.',traits:['Período π','Dominio restringido','No acotada'],color:'#fbbf24',evaluate:x=>Math.abs(Math.sin(x))<.025?NaN:Math.cos(x)/Math.sin(x)},
  {id:26,generation:'GX-06',family:'Trigonométricas',kind:'trigonometric',name:'Secante',formula:'f(x) = sec(x)',description:'Es la función recíproca del coseno.',traits:['Período 2π','|f(x)| ≥ 1','Asíntotas verticales'],color:'#fbbf24',evaluate:x=>Math.abs(Math.cos(x))<.025?NaN:1/Math.cos(x)},
  {id:27,generation:'GX-06',family:'Trigonométricas',kind:'trigonometric',name:'Cosecante',formula:'f(x) = csc(x)',description:'Es la función recíproca del seno.',traits:['Período 2π','|f(x)| ≥ 1','Asíntotas verticales'],color:'#fbbf24',evaluate:x=>Math.abs(Math.sin(x))<.025?NaN:1/Math.sin(x)},
  // GX-07 · Trigonométricas inversas
  {id:28,generation:'GX-07',family:'Trigonométricas inversas',kind:'inverse-trigonometric',name:'Arcoseno',formula:'f(x) = arcsen(x)',description:'Devuelve el ángulo cuyo seno es x, en su intervalo principal.',traits:['Dominio [−1, 1]','Imagen [−π/2, π/2]','Creciente'],color:'#2dd4bf',evaluate:x=>Math.abs(x)>1?NaN:Math.asin(x)},
  {id:29,generation:'GX-07',family:'Trigonométricas inversas',kind:'inverse-trigonometric',name:'Arcocoseno',formula:'f(x) = arccos(x)',description:'Devuelve el ángulo cuyo coseno es x, en su intervalo principal.',traits:['Dominio [−1, 1]','Imagen [0, π]','Decreciente'],color:'#2dd4bf',evaluate:x=>Math.abs(x)>1?NaN:Math.acos(x)},
  {id:30,generation:'GX-07',family:'Trigonométricas inversas',kind:'inverse-trigonometric',name:'Arcotangente',formula:'f(x) = arctan(x)',description:'Devuelve el ángulo cuya tangente es x.',traits:['Dominio real','Imagen (−π/2, π/2)','Asíntotas horizontales'],color:'#2dd4bf',evaluate:x=>Math.atan(x)},
  // GX-08 · Especiales
  {id:31,generation:'GX-08',family:'Especiales',kind:'special',name:'Escalón',formula:'f(x) = ⌊x⌋',description:'Asigna a cada número el entero inmediatamente inferior o igual.',traits:['Por tramos','Discontinua','Valores enteros'],color:'#e879f9',evaluate:x=>Math.floor(x)},
  {id:32,generation:'GX-08',family:'Especiales',kind:'special',name:'Techo',formula:'f(x) = ⌈x⌉',description:'Asigna a cada número el entero inmediatamente superior o igual.',traits:['Por tramos','Discontinua','Valores enteros'],color:'#e879f9',evaluate:x=>Math.ceil(x)},
  {id:33,generation:'GX-08',family:'Especiales',kind:'special',name:'Signo',formula:'f(x) = sgn(x)',description:'Indica si un número es negativo, cero o positivo.',traits:['Tres valores posibles','Simetría impar','Salto en el origen'],color:'#e879f9',evaluate:x=>Math.sign(x)},
  {id:34,generation:'GX-08',family:'Especiales',kind:'special',name:'Parte fraccionaria',formula:'f(x) = x − ⌊x⌋',description:'Representa la parte decimal de un número y se repite cada unidad.',traits:['Período 1','Imagen [0, 1)','Por tramos'],color:'#e879f9',evaluate:x=>x-Math.floor(x)},
  {id:35,generation:'GX-08',family:'Especiales',kind:'special',name:'Definida por tramos',formula:'f(x) = { x² si x < 0; x si x ≥ 0 }',description:'Usa distintas expresiones según el intervalo al que pertenece x.',traits:['Regla por intervalos','Continuidad a estudiar','Dominio real'],color:'#e879f9',evaluate:x=>x<0?x*x:x},
  {id:36,generation:'GX-08',family:'Especiales',kind:'special',name:'Gaussiana',formula:'f(x) = e^(−x²)',description:'Curva con forma de campana, simétrica respecto del eje vertical.',traits:['Función par','Máximo en x = 0','Tiende a cero'],color:'#e879f9',evaluate:x=>Math.exp(-x*x)},
  {id:37,generation:'GX-08',family:'Especiales',kind:'special',name:'Logística',formula:'f(x) = 1 / (1 + e^(−x))',description:'Curva sigmoide que modela crecimientos con saturación.',traits:['Asíntotas 0 y 1','Punto de inflexión','Imagen (0, 1)'],color:'#e879f9',evaluate:x=>1/(1+Math.exp(-x))}
]
