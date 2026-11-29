# Plan de afiliación y nuevos productos

Estado a 29 de noviembre de 2026. Documento vivo: se actualiza según avanzamos.

## Objetivo

Añadir más productos a cosasquesi.com con enlace de afiliado, sacándolos de
las guías de regalos de Claves, y dar enlace de afiliado a los productos ya
publicados que no lo tienen.

## Dónde está cada cosa

- Tabla de candidatos (47 productos de las guías de Claves):
  https://app.notion.com/p/f5b9d8add2554430987cd7c6bea8d6a5
- Base de productos de la web ("Productos — Cosas que sí"):
  https://app.notion.com/p/00c704accd9e45c9a1c29f0cc90b67bd
- Voz y reglas de las fichas: `VOZ.md`
- Contexto técnico del proyecto: `CLAUDE.md`

## Lo que ya está hecho

- `CLAUDE.md`: sección de trabajo entre Lobo y Playa, variable de afiliado
  corregida (`NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`) y nota de que Fecha
  publicación define el orden.
- Tabla de candidatos en Notion, en cuatro grupos:
  - A: con enlace de Amazon en los textos.
  - B: libros (Amazon casi seguro, falta el ASIN).
  - C: probable Amazon, por comprobar.
  - D: solo en la web de la marca.
- 5 fichas del grupo A creadas en la base de productos, **sin publicar**:
  Despertador BC02, Para los míos, Mona, The Country Diary of an Edwardian
  Lady y Gallery Soft Oil Pastel (Mungyo).
- Auditoría de la web: hay 4 productos publicados sin enlace de afiliado
  (Frédéric Malle, lámpara Setago en Nordic Nest, Zubi y Raventós).
- Awin: cuenta de la SC activa. Solo Sézane, Dyson, Fnac y Casa del Libro
  tienen programa en España; no cubre la mayoría de las marcas.
- ShopMy: aceptado como creador, tarjeta completa e Instagram conectado.
  Cobros sin configurar.

## Pendiente, por orden

1. **Tradedoubler.** Cuenta creada (el registro dice que el usuario ya
   existe) pero nunca llegó el email de activación. Se escribió a
   publisher@tradedoubler.com y no hay respuesta. Insistir.
2. **Modo borrador local.** Cambio pequeño de código para ver en
   `npm run dev` también los productos sin publicar, solo en local y con el
   diseño real. Nunca en producción. Necesita las imágenes.
3. **Terminar las 5 fichas.** Falta, en cada una:
   - Imagen URL (copiar desde Amazon).
   - Subtitular, que escribe Jesús.
   - Confirmar el precio (el de las guías es de 2021 a 2023).
   - Fecha publicación, y marcar Publicado.
4. **Probar las marcas en ShopMy.** Pegar la URL de cada producto y apuntar
   si tiene comisión y de cuánto. Primero los 4 publicados sin afiliación,
   luego las del grupo D.
5. **Elegir más productos.** Marcar "Elegido" en la tabla de candidatos. Para
   los grupos B y C hay que sacar primero el ASIN.
6. **Limpieza.** Setago está duplicada en la tabla de candidatos: ya está
   publicada en la web.

## Decisiones abiertas (de Jesús)

- Cómo contar la afiliación. En la guía de 2023 se dijo que ninguno de esos
  regalos eran enlaces de afiliación. La web ya tiene aviso de afiliación.
- Showroom: Laconicum, Hola Coffee, Zubi, Formaje y Círculo de Tiza son
  descuentos para suscriptores de pago. Por ahora, fuera de la web.
- ShopMy está a nombre de Jesús, no de la SC. Consultar con el gestor antes
  de configurar los cobros.

## Reglas que seguimos

- Descripción: neutra, a partir de los textos de Jesús y contrastada con la
  web del fabricante o la editorial.
- Subtitular: siempre lo escribe Jesús. Si está vacío, no se muestra.
- No se publica nada sin revisar imagen, precio y fecha.
- Contraseñas, datos bancarios y aceptación de contratos los hace Jesús.
- Para trabajar entre Lobo y Playa: pull al empezar, commit y push para acabar.
