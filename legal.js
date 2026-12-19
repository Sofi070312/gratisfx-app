/* GratisFX · documentos legales (versión 1.0)
   Se usa en: dashboard.html, legal.html (repositorio de la página) y en el index.html de la app (repositorio de la app).
   Para actualizar un documento: edita este archivo, copia el mismo archivo en los dos repositorios y sube VERSION
   (también TERMS_VERSION en gfx-dash.js y gfx-api.js). Los textos entre [CORCHETES] se completan antes de publicar. */
window.GFX_LEGAL = {
  version: "1.0",
  fecha: "18 de diciembre de 2026",
  docs: {

terminos: { titulo: "Términos y Condiciones", html: `
<p><b>Versión 1.0 · Vigente desde el 18 de diciembre de 2026 · gratisfx.com</b></p>

<h3>1. Aceptación y alcance</h3>
<p>Estos Términos y Condiciones regulan el acceso y uso de GratisFX: su página web, su dashboard, su aplicación web, sus alertas de mercado, herramientas, recursos educativos y canales de comunicación.</p>
<p>Al marcar la casilla de aceptación y entrar, el usuario declara que tuvo acceso a estos Términos, a la <b>Divulgación de Riesgos</b> y a la <b>Política de Privacidad</b>, que los leyó y que los acepta como un solo conjunto. Si no está de acuerdo, no debe usar los servicios.</p>

<h3>2. Qué es GratisFX</h3>
<p>GratisFX es una plataforma tecnológica que ofrece información, alertas, herramientas y contenido educativo sobre los mercados financieros. Sus servicios pueden incluir señales de trading, escáneres de mercado, calculadoras, educación, notificaciones, funciones de ejecución asistida o automatización (cuando estén disponibles e identificadas) y acceso a canales como Telegram.</p>
<p>GratisFX <b>no es un broker</b>, no es una entidad financiera, no gestiona dinero de terceros y no presta asesoría financiera personalizada. El contenido es informativo y educativo.</p>

<h3>3. Requisitos de acceso</h3>
<ul>
<li>Ser mayor de edad y estar legalmente habilitado para operar en mercados financieros en su país de residencia.</li>
<li>Tener una cuenta de trading abierta con un broker aliado, vinculada a GratisFX, a nombre del propio usuario.</li>
<li>Proporcionar información veraz: el correo y el número de cuenta deben coincidir con los registrados en el broker.</li>
<li>Usar los servicios de forma personal: las credenciales y el PIN no se comparten.</li>
</ul>
<p>La disponibilidad del servicio puede depender del país del usuario, de restricciones regulatorias y de las condiciones de los brokers y proveedores.</p>

<h3>4. Cómo se valida el acceso</h3>
<p>Para entrar al dashboard, el usuario escribe su correo y su número de cuenta del broker. GratisFX los compara con el listado de cuentas vinculadas que recibe del broker aliado. GratisFX <b>nunca</b> pide la contraseña de la cuenta de trading ni credenciales que permitan mover fondos.</p>
<p>Para entrar a la aplicación de señales, el usuario crea un PIN de 6 dígitos y lo usa junto con su correo y su número de cuenta. El PIN es personal e intransferible; GratisFX no lo pedirá por mensaje. Solo puede haber una sesión activa de la aplicación por usuario: al entrar desde otro dispositivo se cierra la anterior.</p>
<p>La información de saldo proviene de los reportes periódicos del broker y puede tener retraso o diferencias frente al saldo real. El dashboard indica la fecha de la última actualización.</p>

<h3>5. Niveles de acceso y saldo</h3>
<p>Las herramientas y contenidos se desbloquean por niveles según el <b>saldo actual</b> de la cuenta de trading, no según el máximo alcanzado. El saldo que desbloquea cada nivel se muestra en el dashboard y puede modificarse; los cambios se informarán en la plataforma.</p>
<ul>
<li>Si el saldo baja de lo que exige un nivel, las herramientas de ese nivel se bloquean.</li>
<li>Antes de retirar el acceso o de remover al usuario de un canal por saldo insuficiente, GratisFX avisará y concederá un plazo razonable para actualizar el saldo.</li>
<li>Cuando el saldo vuelva a cumplir el requisito y se refleje en la siguiente actualización del listado, el acceso se restablece.</li>
</ul>
<p>El acceso a las señales gratuitas no implica una promesa de disponibilidad permanente ni genera derecho a compensación cuando un nivel se bloquea por saldo insuficiente.</p>

<h3>6. Independencia de los brokers aliados</h3>
<p>Los brokers aliados son entidades independientes de GratisFX. La relación entre el usuario y el broker se rige por los contratos, políticas y condiciones del broker.</p>
<p>GratisFX no es propietario, administrador, custodio ni depositario del capital de los usuarios y, por tanto, no recibe sus depósitos, no puede retirar ni transferir fondos, no controla la solvencia de los brokers, no garantiza la devolución de depósitos ni la ejecución o resultado de las operaciones.</p>
<p>Los depósitos, retiros, custodia de fondos, ejecución, comisiones, spreads, deslizamientos, bloqueos o suspensiones de cuentas, insolvencia y fallas atribuibles al broker corresponden al broker, conforme a su contrato con el usuario y la ley aplicable.</p>

<h3>7. Elección y verificación del broker</h3>
<p>La presencia de un broker en la plataforma no es una certificación de solvencia, seguridad, reputación ni cumplimiento regulatorio. Antes de abrir una cuenta o depositar, el usuario debe verificar por su cuenta: la identidad legal de la entidad, su país y licencias, las autoridades que la supervisan, sus advertencias regulatorias, las condiciones de depósito y retiro, las protecciones al cliente y sus contratos, y confirmar que puede prestarle servicios legalmente en su país.</p>

<h3>8. Modelo comercial y compensación por volumen</h3>
<p>GratisFX mantiene acuerdos comerciales con brokers aliados y puede recibir una compensación económica calculada exclusivamente sobre el volumen de operaciones de los usuarios vinculados. Esta compensación no representa propiedad ni participación sobre los fondos del usuario ni otorga control sobre su cuenta, pero es un interés económico que el usuario debe considerar al evaluar las referencias a brokers que presenta la plataforma. GratisFX no garantiza que usar un broker genere beneficios.</p>

<h3>9. Alertas, información y decisiones de operación</h3>
<p>Las alertas, señales y análisis son informativos y educativos. Pueden incluir niveles de entrada, objetivos y protección, pero no garantizan resultados ni constituyen una promesa de rentabilidad. Pueden presentar retrasos, diferencias de precio o errores técnicos, y cada broker puede mostrar cotizaciones distintas.</p>
<p>Salvo que el usuario haya activado expresamente una función de automatización o copia de operaciones y aceptado sus condiciones particulares, el usuario decide si opera y es el único responsable de cada operación. Recibir una señal no obliga a ejecutarla.</p>

<h3>10. Riesgos</h3>
<p>Operar en mercados financieros implica un riesgo elevado y puede causar la pérdida parcial o total del capital. Antes de usar los servicios, el usuario debe leer la <b>Divulgación de Riesgos</b>, que forma parte de estos Términos.</p>

<h3>11. Limitación de responsabilidad</h3>
<p>En la máxima medida permitida por la ley aplicable, GratisFX no responde por pérdidas derivadas exclusivamente de: decisiones u omisiones de brokers independientes; pérdida o indisponibilidad de fondos en custodia de terceros; movimientos imprevisibles del mercado; diferencias de ejecución entre plataformas; interrupciones atribuibles a proveedores externos; uso inadecuado de las herramientas; o decisiones de trading del propio usuario. Esta limitación no excluye las responsabilidades que la ley no permita limitar.</p>

<h3>12. Disponibilidad y cambios en los servicios</h3>
<p>GratisFX puede modificar, actualizar, suspender o retirar herramientas, funciones, niveles y canales por razones técnicas, comerciales, operativas o legales. No se garantiza disponibilidad ininterrumpida. Cuando un cambio afecte sustancialmente los servicios habilitados, se procurará informarlo.</p>

<h3>13. Uso adecuado y suspensión</h3>
<p>El usuario se compromete a usar la plataforma de forma legal; no acceder a cuentas ajenas; no compartir credenciales ni contenido privado sin autorización; no vulnerar la infraestructura; no usarla para actividades fraudulentas, y proporcionar información veraz. GratisFX puede restringir o cancelar el acceso cuando existan indicios razonables de fraude, abuso, acceso no autorizado o incumplimiento de estos Términos.</p>

<h3>14. Propiedad intelectual</h3>
<p>La marca GratisFX, su identidad visual, contenidos, herramientas, interfaces, materiales educativos y desarrollos están protegidos por los derechos de propiedad intelectual aplicables. El acceso a la plataforma no transfiere derechos de propiedad. No está permitido copiar, comercializar, reproducir o distribuir estos materiales sin autorización, salvo los usos que la ley permita.</p>

<h3>15. Cambios en estos Términos</h3>
<p>GratisFX puede actualizar estos Términos por cambios en sus servicios, su modelo comercial o la ley. Las nuevas versiones se publicarán en el sitio oficial y, cuando sea necesario, se pedirá una nueva aceptación para seguir usando los servicios.</p>

<h3>16. Legislación aplicable y jurisdicción</h3>
<p>Estos Términos se interpretan conforme a las normas imperativas de la jurisdicción que corresponda a la relación entre GratisFX y el usuario. Nada en ellos priva al usuario de los derechos irrenunciables que le reconozca la ley aplicable. La entidad operadora, su domicilio y el mecanismo de resolución de controversias son los indicados en la sección de contacto.</p>

<h3>17. Contacto</h3>
<p><b>GratisFX</b> · gratisfx.com<br>Entidad operadora: [NOMBRE LEGAL DE LA EMPRESA] · País: [PAÍS] · Domicilio: [DIRECCIÓN]<br>Soporte: [CORREO OFICIAL DE SOPORTE]</p>
` },

riesgos: { titulo: "Divulgación de Riesgos", html: `
<p><b>Versión 1.0 · Vigente desde el 18 de diciembre de 2026 · gratisfx.com</b></p>

<p><b>ADVERTENCIA GENERAL: operar en los mercados financieros implica un riesgo elevado de pérdida de capital.</b></p>
<p>Los mercados de Forex, CFD, materias primas, índices, criptomonedas y otros instrumentos pueden moverse de forma brusca e imprevisible. El apalancamiento puede aumentar tanto las ganancias como las pérdidas. El usuario puede perder parte o la totalidad del capital destinado a operar y, según el instrumento, el contrato y la protección aplicable, incluso podría perder más que su depósito inicial. No existe garantía de rentabilidad.</p>
<p>Los brokers regulados deben informar qué porcentaje de sus clientes minoristas pierde dinero con CFD: consúltalo en el sitio de tu broker antes de operar.</p>

<h3>1. Riesgo de mercado</h3>
<p>Los precios pueden cambiar rápidamente por noticias económicas, decisiones de bancos centrales, eventos políticos, conflictos internacionales, indicadores macroeconómicos, cambios de oferta y demanda o falta de liquidez. Una operación puede perder aun cuando el análisis previo pareciera razonable.</p>

<h3>2. Riesgo del apalancamiento</h3>
<p>El apalancamiento permite controlar una posición mayor que el capital usado como margen y amplifica la exposición: un movimiento pequeño del precio puede generar una pérdida importante respecto al capital disponible. El usuario debe entender las condiciones de margen, liquidación y cierre forzoso de su broker.</p>

<h3>3. Pérdida total del capital</h3>
<p>No debe usarse dinero destinado a alimentación, vivienda, educación, deudas u otras necesidades esenciales. Opera únicamente con capital cuya pérdida puedas asumir.</p>

<h3>4. Liquidez, ejecución, volatilidad y gaps</h3>
<ul>
<li>El precio ejecutado puede diferir del solicitado (deslizamiento) y los spreads pueden ampliarse.</li>
<li>Las órdenes pueden retrasarse, rechazarse o modificarse, y puede ser difícil cerrar posiciones.</li>
<li>Durante noticias, aperturas, cierres y eventos extraordinarios, los precios pueden saltar entre cotizaciones: un Stop Loss puede ejecutarse a un precio distinto del indicado y ninguna protección garantiza un precio exacto de salida.</li>
</ul>
<p>La ejecución final depende de las condiciones de cada broker y del mercado.</p>

<h3>5. Riesgo del broker y de la contraparte</h3>
<p>Los fondos están en el broker, no en GratisFX. Pueden presentarse riesgos de insolvencia, quiebra o liquidación, suspensión de operaciones, fallas administrativas o tecnológicas, restricciones de retiro, incumplimientos contractuales, fraude o actuaciones indebidas. GratisFX no custodia ni administra el capital depositado, y una alianza comercial no garantiza solvencia, seguridad, regulación ni devolución de fondos. Antes de depositar, el usuario debe investigar la entidad, sus licencias, su jurisdicción, sus contratos y sus mecanismos de reclamación.</p>

<h3>6. Alertas y señales</h3>
<ul>
<li>Una señal puede resultar incorrecta, y el mercado puede cambiar después de emitida.</li>
<li>El precio puede haber variado cuando llegue la notificación, y distintos brokers muestran cotizaciones distintas.</li>
<li>Una operación puede tocar el Stop Loss antes de alcanzar sus objetivos.</li>
<li>Los resultados de otros usuarios pueden ser distintos, y las señales anteriores no garantizan resultados futuros.</li>
<li>Recibir una alerta no es una obligación de operar. Verifica las condiciones actuales antes de ejecutar.</li>
</ul>

<h3>7. Retrasos y fallas tecnológicas</h3>
<p>Las alertas dependen de infraestructura, proveedores de datos, conexiones a internet y canales de mensajería. Pueden ocurrir retrasos, interrupciones, errores de transmisión o indisponibilidad. GratisFX no garantiza que cada alerta se reciba o pueda ejecutarse al instante.</p>

<h3>8. Automatización y copia de operaciones</h3>
<p>Las herramientas automáticas pueden ejecutar acciones sin intervención manual en cada operación. Entre sus riesgos: configuraciones incorrectas, diferencias de lotaje, errores o desconexión de plataformas, retrasos, diferencias entre la cuenta de origen y la de destino, ejecuciones parciales o duplicadas, cambios en el mercado y fallas de software. Revisa configuraciones, permisos y límites de riesgo antes de activarlas.</p>

<h3>9. Protecciones</h3>
<p>La protección de saldo negativo, la segregación de fondos, la compensación a clientes y los mecanismos de reclamación varían según el broker, el producto y la jurisdicción. No asumas que existen por usar un broker aliado: verifica en tu contrato qué protecciones te corresponden.</p>

<h3>10. Resultados históricos y simulados</h3>
<p>Los resultados publicados, estadísticas, ejemplos y simulaciones tienen limitaciones y no garantizan resultados futuros. Los resultados hipotéticos pueden diferir mucho de los reales por liquidez, deslizamiento, costos, ejecución y condiciones de mercado. No son una promesa de ingresos.</p>

<h3>11. Conflicto de interés</h3>
<p>GratisFX puede recibir compensaciones de brokers aliados calculadas sobre el volumen operado por los usuarios vinculados. Esa relación económica existe y debes considerarla al evaluar las referencias de brokers que presenta la plataforma. No garantiza que un broker sea adecuado para ti ni elimina la necesidad de verificarlo de forma independiente.</p>

<h3>12. Responsabilidad individual</h3>
<p>Cada usuario debe evaluar su experiencia, situación financiera, tolerancia al riesgo y conocimiento de los instrumentos. Antes de operar debe comprender el funcionamiento del instrumento, el apalancamiento, los requisitos de margen, los costos, las condiciones de liquidación, las protecciones aplicables y la posibilidad de perder el capital. Cuando sea necesario, debe buscar asesoramiento profesional independiente.</p>

<h3>13. Sin garantías</h3>
<p>GratisFX no garantiza rentabilidad, ingresos periódicos, resultados positivos, recuperación de pérdidas, precisión absoluta de las alertas, continuidad del mercado, disponibilidad ininterrumpida de los servicios ni la solvencia de los brokers aliados.</p>

<h3>14. Declaración de conocimiento</h3>
<p>Al aceptar esta divulgación, el usuario declara que:</p>
<ol>
<li>Comprende que operar en mercados financieros implica riesgos elevados y que puede perder parcial o totalmente su capital.</li>
<li>Comprende que el apalancamiento aumenta la exposición a pérdidas.</li>
<li>Entiende que las alertas no garantizan resultados.</li>
<li>Reconoce que los brokers son independientes de GratisFX y que GratisFX no custodia ni administra sus fondos.</li>
<li>Debe investigar y verificar al broker antes de depositar.</li>
<li>Comprende los riesgos tecnológicos, operativos y de ejecución.</li>
<li>Tuvo la oportunidad de leer esta divulgación antes de usar los servicios.</li>
</ol>
<p><b>Infórmate, verifica, comprende los riesgos y toma decisiones responsables.</b></p>
` },

privacidad: { titulo: "Política de Privacidad", html: `
<p><b>Versión 1.0 · Vigente desde el 18 de diciembre de 2026 · gratisfx.com</b></p>

<h3>1. Introducción</h3>
<p>Esta política explica qué datos personales trata GratisFX, para qué los usa, con quién los comparte, cuánto tiempo los conserva y qué derechos tiene el usuario. Está dirigida a usuarios de distintos países y se interpreta conforme a las normas de protección de datos aplicables en cada jurisdicción. Al marcar la casilla de aceptación, el usuario declara haberla leído.</p>

<h3>2. Responsable del tratamiento</h3>
<p>Marca comercial: GratisFX · Entidad: [NOMBRE LEGAL DE LA EMPRESA] · País: [PAÍS] · Domicilio: [DIRECCIÓN] · Sitio: gratisfx.com · Privacidad: [CORREO OFICIAL DE PRIVACIDAD].</p>
<p>GratisFX decide cómo y para qué trata los datos que recopila directamente. Los brokers aliados y otros proveedores pueden tratar, de forma independiente, los datos que ellos mismos recopilen.</p>

<h3>3. Datos que tratamos</h3>
<p><b>Datos de acceso:</b> correo electrónico y número de cuenta del broker; el resultado de la validación y los intentos de acceso que no pasaron (correo, cuenta, motivo, IP y fecha).</p>
<p><b>Datos de tu cuenta con el broker aliado:</b> saldo de la cuenta y fecha de actualización, y estado de la vinculación, provenientes de los reportes del broker. Cuando el broker lo comparta, también el volumen operado, para determinar la elegibilidad y verificar los acuerdos comerciales.</p>
<p><b>Seguridad de la aplicación:</b> tu PIN se guarda cifrado (no en texto legible) y GratisFX no puede verlo; también las sesiones activas y los intentos fallidos de PIN.</p>
<p><b>Aceptación de documentos:</b> versión aceptada, fecha y hora, dirección IP y navegador.</p>
<p><b>Preferencias y notificaciones:</b> mercados y activos elegidos, horarios de "no molestar" e identificador del dispositivo para enviar notificaciones push.</p>
<p><b>Datos técnicos:</b> dirección IP, tipo de dispositivo, sistema operativo, navegador, fecha y hora de acceso, registros de actividad y errores.</p>
<p><b>Comunicaciones:</b> consultas a soporte y, si te unes al canal de Telegram, tu identificador de Telegram. Si tú los proporcionas al contactarnos, también tu nombre, teléfono o país.</p>
<p>GratisFX <b>no</b> solicita ni almacena la contraseña de tu cuenta de trading ni credenciales que permitan mover tus fondos.</p>

<h3>4. Para qué usamos los datos</h3>
<ol>
<li>Validar tu cuenta y la vinculación con el broker aliado, y proteger tu acceso.</li>
<li>Determinar tu nivel y habilitar o bloquear herramientas, señales y educación según tu saldo.</li>
<li>Prestar soporte y enviar notificaciones y avisos relacionados con el servicio (alertas, cambios de acceso, avisos de saldo).</li>
<li>Guardar la prueba de aceptación de los documentos legales.</li>
<li>Prevenir fraudes, accesos no autorizados y usos indebidos.</li>
<li>Analizar y mejorar el funcionamiento de la plataforma.</li>
<li>Verificar el volumen operado y calcular las compensaciones comerciales que correspondan a GratisFX.</li>
<li>Cumplir obligaciones legales y atender requerimientos legítimos de autoridades.</li>
</ol>

<h3>5. Brokers aliados</h3>
<p>GratisFX mantiene acuerdos con brokers y puede recibir una compensación calculada exclusivamente sobre el volumen operado por los usuarios vinculados. Para ello recibimos o procesamos información limitada: identificación de la cuenta vinculada, su estado, su saldo y el volumen operado. Los brokers aliados pueden actuar como responsables independientes de los datos que recopilen al abrir y administrar tu cuenta y se rigen por sus propias políticas de privacidad.</p>

<h3>6. Bases del tratamiento</h3>
<p>Según el servicio y la jurisdicción, tratamos tus datos con base en: tu consentimiento; la ejecución de los servicios que solicitas; el cumplimiento de obligaciones legales; los intereses legítimos de GratisFX o de terceros que no prevalezcan sobre tus derechos; y la prevención de fraude y la seguridad de la plataforma. Cuando una actividad requiera un consentimiento específico, lo pediremos por separado.</p>

<h3>7. Con quién compartimos los datos</h3>
<p><b>Proveedores tecnológicos</b> que prestan servicios de alojamiento y bases de datos (por ejemplo, Wix), distribución del sitio, notificaciones push (por ejemplo, OneSignal), mensajería (Telegram), seguridad y analítica. <b>Brokers aliados</b>, solo lo estrictamente necesario para validar la vinculación, administrar beneficios o cumplir los acuerdos comerciales. <b>Autoridades competentes</b>, cuando exista una obligación legal u orden válida.</p>
<p>GratisFX no vende bases de datos personales.</p>

<h3>8. Transferencias internacionales</h3>
<p>Por la naturaleza internacional del servicio, tus datos pueden procesarse o almacenarse en países distintos al tuyo. Cuando ocurra, procuraremos aplicar las garantías que exijan las normas aplicables, como decisiones de adecuación o cláusulas contractuales.</p>

<h3>9. Conservación</h3>
<p>Conservamos los datos el tiempo necesario para mantener tu acceso y prestar los servicios; mantener registros de seguridad y actividad; acreditar la aceptación de documentos legales; administrar relaciones comerciales y verificar volúmenes; atender consultas, reclamaciones y controversias; y cumplir obligaciones legales. Los registros de intentos de acceso no validados se conservan el tiempo necesario para atender consultas de acceso y detectar abusos. Cuando dejen de ser necesarios, los eliminaremos, anonimizaremos o conservaremos de forma restringida si la ley lo exige.</p>

<h3>10. Seguridad</h3>
<p>Aplicamos medidas técnicas, administrativas y organizativas razonables contra accesos no autorizados, pérdida, alteración, divulgación o destrucción: controles de acceso, PIN cifrado, límites de intentos, sesiones controladas y monitoreo. Ningún sistema ofrece seguridad absoluta. Protege tu PIN, no lo compartas y avísanos de cualquier actividad sospechosa.</p>

<h3>11. Tus derechos</h3>
<p>Según la ley aplicable, puedes: conocer qué datos tratamos; acceder a ellos; corregirlos; solicitar su eliminación cuando proceda; limitar u oponerte a ciertos tratamientos; retirar tu consentimiento cuando el tratamiento se base en él; pedir la portabilidad cuando corresponda; y presentar una reclamación ante la autoridad de protección de datos competente. Estos derechos pueden tener excepciones y obligaciones de conservación. Escríbenos a [CORREO OFICIAL DE PRIVACIDAD].</p>

<h3>12. Almacenamiento en el navegador y cookies</h3>
<p>Usamos almacenamiento del navegador para mantener tu sesión, recordar preferencias y hacer funcionar la aplicación y las notificaciones. Si en el futuro incorporamos analítica o publicidad, lo informaremos y, cuando la ley lo exija, pediremos tu consentimiento antes de usar elementos no esenciales. Puedes administrar estos datos desde la configuración de tu navegador.</p>

<h3>13. Menores de edad</h3>
<p>Los servicios están dirigidos a personas legalmente habilitadas para usar servicios relacionados con los mercados financieros en su jurisdicción. No recopilamos deliberadamente datos de menores para habilitarles servicios de trading. Si detectamos que una cuenta no cumple los requisitos legales, podremos restringir o cancelar el acceso.</p>

<h3>14. Actualizaciones</h3>
<p>Podemos actualizar esta política por cambios tecnológicos, operativos, comerciales o legales. La versión vigente estará disponible en nuestro sitio con su fecha, y si el cambio lo requiere, pediremos una nueva aceptación.</p>

<h3>15. Contacto</h3>
<p><b>GratisFX</b> · gratisfx.com · Entidad responsable: [NOMBRE LEGAL DE LA EMPRESA] · Privacidad: [CORREO OFICIAL DE PRIVACIDAD]</p>
` }

  }
};
