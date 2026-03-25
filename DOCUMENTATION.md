# DOCUMENTATION

## Resumen
Se implemento una aplicacion web simple (sin frameworks) para un bolillero de ideas de TIF en psicologia conductual-contextual. La herramienta genera combinaciones de categorias academicas para disparar creatividad, sin entregar ideas resueltas.

## Actualizacion visual y de densidad (iteracion 2)
- Se compacto la interfaz para reducir lectura inicial y facilitar uso rapido.
- Se elimino texto extenso en cabecera y se reemplazo por guia minima de 3 pasos.
- Se oculto por defecto el detalle de categorias para despejar el foco de escritura.
- En escritorio, el layout ahora ocupa la altura del viewport para evitar scroll de pagina durante el uso principal.
- Se migro a una paleta rosada en modo oscuro tenue (no negro puro), manteniendo contraste y legibilidad.

## Ajustes de usabilidad (iteracion 3)
- Reorden de secciones en flujo lineal: Bolillero TIF, Categorias del bolillero, Tirada actual, Tus ideas.
- Se removio el boton Ver/Ocultar categorias para evitar confusion operativa.
- Las categorias ahora muestran solo el nombre de categoria (sin contadores de obligatorios/opcionales).
- Se amplio el ancho maximo de trabajo para pantallas grandes.
- Se elimino el bloqueo de alto fijo del viewport, priorizando que la UI se vea completa a zoom normal.
- Se redujo la cantidad de categorias opcionales por tirada para que el disparador sea mas manejable.

## Ajustes esteticos y de foco (iteracion 4)
- Se removio la accion "Copiar combinacion" para simplificar la barra de acciones de tirada.
- Se mantuvo la accion "Usar en idea" para pasar rapido la tirada al campo de redaccion.
- Se elimino la leyenda "Complejidad: libre" para liberar espacio visual.
- Se reposicionaron las guias "Tirar / Escribir / Guardar" junto al titulo para lectura mas directa.
- Se actualizo la paleta a un rosa oscuro mas plano, con menor sensacion neon/violeta.

## Ajustes de UX funcional (iteracion 5)
- Se adopto layout de 3 columnas para escritorio: categorias, tirada actual y tus ideas.
- En pantallas intermedias pasa a 2 columnas; en moviles a 1 columna.
- Se removieron efectos visuales decorativos para reducir ruido y mejorar foco en tareas.

## Validacion conceptual con internet (sintesis breve)
- Fuentes ACT/CBS (ACBS) sostienen un enfoque transdiagnostico y contextual, util para distintas poblaciones y ambitos.
- La estructura de categorias actual (poblacion, contexto, tema, proceso, intervencion, variable, complejidad) es adecuada para lluvia de ideas en TIF conductual-contextual porque fuerza delimitacion sin cerrar una respuesta final.
- Recomendacion de uso academico: partir con 4 categorias nucleo (poblacion, contexto, tema, proceso) y agregar 1 opcional para mantener viabilidad metodologica.

## Ajustes de coherencia y control de tirada (iteracion 6)
- Se incorporo seleccion manual de categorias por checkbox para decidir cuantas usar en cada tirada.
- Se corrigieron textos con tildes y la forma "Niños".
- Se agrego filtro basico para evitar combinaciones claramente inconsistentes entre poblacion y contexto.
- Se separo "Ideas guardadas" en una fila inferior para evitar inconsistencias de scroll en el bloque de escritura.
- Se cambio la guia superior a texto plano "Tirar - Escribir - Guardar".
- Se retoco la estetica a rosa pastel semi-oscuro, con menos contraste agresivo.

## Ajustes de producto (iteracion 7)
- Se migro a un tema claro rosado armonioso (semi noche eliminado por preferencia de uso).
- Los checks de categorias se redisenaron para verse mas limpios e integrados al estilo visual.
- Al guardar una idea, tambien se guarda la tirada asociada y las categorias activas.
- Se agrego exportacion total a archivo .txt con lista completa de ideas, categorias seleccionadas y combinacion.
- La edicion ya no usa alert/prompt: ahora se edita desde el editor principal y se confirma con "Actualizar".

## Ajustes de pulido (iteracion 8)
- Se bloqueo "Usar en idea" despues de insertarse una vez por tirada para evitar duplicados involuntarios.
- Se agrega una validacion extra para no insertar la misma linea de disparador dos veces.
- Se actualizo naming principal a "Lluvia de ideas Lulu ❤".
- Se suavizo la gama rosa para una lectura mas descansada en sesiones largas.

## Microajustes finales (iteracion 9)
- Se elimino la duplicacion visual del titulo principal en la cabecera.
- Se fijo mejor la estructura del bloque de tirada para que el boton principal conserve posicion estable.
- Se re-activa "Usar en idea" al presionar "Limpiar texto" cuando hay una tirada vigente.
- Se incremento levemente el contraste del boton principal para evitar apariencia de estado deshabilitado.

## Ajuste conceptual de categoria (iteracion 10)
- La categoria "Tipo de intervencion / recurso" se reemplazo por "Herramienta de medicion".
- Se actualizaron sus opciones para priorizar instrumentos, escalas y registros observables (por ejemplo PHQ-9, GAD-7, AAQ-II, CFQ y autorregistros).
- El objetivo es alinear mejor la tirada con diseno metodologico y evaluacion de resultados en TIF.

## Archivos
- index.html: estructura de la vista unica, secciones de categorias, tirada y gestion de ideas.
- styles.css: sistema visual moderno y academico, layout responsivo, estados de foco y microinteracciones.
- script.js: logica de datos, tirada aleatoria, guardado en localStorage y acciones sobre ideas.

## Criterios funcionales cubiertos
1. Visualizacion de categorias del bolillero.
2. Campo de texto para redactar idea propia.
3. Boton Guardar para almacenar ideas.
4. Soporte de multiples ideas.
5. Lista de ideas guardadas.
6. Eliminacion individual de ideas.
7. Boton Tirar para nueva combinacion aleatoria.
8. Resultado claro en formato combinacion util como disparador.

## Reglas de combinacion implementadas
- Siempre incluye como minimo:
  - 1 poblacion
  - 1 contexto
  - 1 tema
  - 1 proceso conductual-contextual
- Puede incluir de forma opcional (aleatoria):
  - 1 herramienta de medicion
  - 1 variable observable
  - 1 nivel de dificultad
- No muestra siempre todas las categorias opcionales; la seleccion varia por tirada.

## Persistencia
- localStorage con clave bolillero_tif_ideas_v1.
- Carga inicial segura con validacion de formato.
- Manejo de errores en lectura/escritura con mensajes de estado.

## Accesibilidad y UX
- Contraste alto y foco visible en botones/campos.
- Etiquetas claras y mensajes de estado.
- Diseno responsive para escritorio y celular.
- Jerarquia visual fuerte con zona de resultado protagonista.
- Microinteraccion de aparicion en cada nueva tirada.

## Funciones extra utiles
- Copiar combinacion.
- Insertar combinacion en textarea de idea.
- Editar y copiar ideas guardadas.
- Vaciado total de ideas con confirmacion.

## Notas de enfoque conceptual
- Se mantiene enfoque ACT/CBS, analisis funcional, flexibilidad psicologica y conducta en contexto.
- Se evita lenguaje psicoanalitico.
- Se evita presentar respuestas cerradas; la web actua como disparador de redaccion propia.

## Apoyo de busqueda web (sintesis)
- Se revisaron fuentes generales y de divulgacion cientifica sobre ACT/CBS para sostener que los procesos elegidos (aceptacion, defusion, valores, accion comprometida, etc.) son coherentes con marco conductual-contextual.
- Se tomo como criterio que ACT/CBS puede aplicarse en distintos contextos (escuela, trabajo, atencion primaria, comunidad, salud) y en poblaciones diversas, por eso el bolillero habilita combinaciones amplias sin cerrar en una sola poblacion.
- Se priorizo lenguaje operacional y medible (variables observables) para facilitar el pasaje de idea a posible analisis funcional sin entregar una propuesta final prearmada.
