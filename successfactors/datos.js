/* flowDev · SAP SuccessFactors: contenido de la plataforma (Employee Central, ausencias, objetivos y selección) */
(() => {
const { eq, match, numEq, row, rows, all, photo, n } = window.FD;
const APP = 'SAP SuccessFactors';
const POS = [['50001021', '50001021 · Analista de datos jr. (Finanzas)'], ['50001034', '50001034 · Analista de integración jr. (Sistemas)'], ['50001040', '50001040 · Supervisor/a de depósito (Logística)'], ['50001052', '50001052 · Analista de RRHH (Personas)']];
const RAZON_ALTA = ['Nueva contratación', 'Recontratación', 'Transferencia entre empresas'];
const RAZON_CAMBIO = ['Promoción', 'Transferencia lateral', 'Cambio de jefe', 'Reorganización'];
const BIEN = [{ k: 'gen', label: 'Género', type: 'select', opts: ['Femenino', 'Masculino', 'No binario', 'Prefiere no decirlo'] }];
window.FD_PLAT = {
  id: 'successfactors', name: 'SAP SuccessFactors', mark: 'sf', vendor: 'SAP', area: 'Personas y RRHH', role: 'Analista de RRHH · HRIS jr.', hours: 9,
  roles: ['Analista de RRHH', 'Analista HRIS', 'Consultor/a SuccessFactors jr.'],
  blurb: 'Gestionás personas en la suite de RRHH de SAP: altas, cambios de puesto, ausencias, objetivos de desempeño y búsquedas. Cada pedido llega de un jefe o de RRHH como en el día a día.',
  context: 'SuccessFactors es la suite de RRHH en la nube de SAP y la usan muchas empresas grandes de la región. Saber registrar eventos de personal con la fecha y el motivo correctos es la base de un puesto de analista de RRHH o HRIS: de eso dependen la liquidación de sueldos, los reportes y las auditorías.',
  photo: photo('1573497620053-ea5300f94f21', 'Dos personas conversando en una entrevista de trabajo'),
  lessons: [
    // ---------- Fundamentos ----------
    { t: 'Qué hace el área de Recursos Humanos', body: [
      '<p>El área de <b>Recursos Humanos</b> (RRHH, o “Personas”) acompaña a cada empleado durante toda su vida en la empresa. A ese recorrido se lo llama <b>ciclo de vida del empleado</b>:</p><ol><li><b>Búsqueda y selección</b>: se abre una vacante, se publican avisos y se entrevista.</li><li><b>Ingreso</b> (onboarding): se da de alta a la persona y se la incorpora.</li><li><b>Administración</b>: legajo, sueldo, vacaciones, licencias.</li><li><b>Desarrollo</b>: objetivos, evaluaciones de desempeño, capacitaciones, promociones.</li><li><b>Egreso</b>: renuncias, despidos, jubilaciones.</li></ol>',
      '<p>El <b>legajo</b> es la ficha de cada empleado: datos personales, puesto, jefe, sueldo, fechas. De ese legajo sale la <b>liquidación de sueldos</b> (el cálculo del recibo de sueldo de cada mes), así que un dato mal cargado puede terminar en alguien que cobra mal.</p>',
      '<p>Por eso los puestos de <b>analista de RRHH</b> y <b>analista HRIS</b> (el que maneja el sistema de RRHH) piden prolijidad: cargar el dato correcto, con la fecha correcta.</p>'],
      quiz: [
        ['¿Qué es el ciclo de vida del empleado?', ['El recorrido desde la búsqueda hasta el egreso', 'El horario de trabajo', 'El sueldo', 'Un tipo de contrato'], 'Selección, ingreso, administración, desarrollo, egreso.'],
        ['¿Qué es el legajo?', ['La ficha de cada empleado con sus datos y su historia', 'Un aviso de empleo', 'Una evaluación', 'Un recibo'], 'De ahí sale la liquidación.'],
        ['¿Qué es la liquidación de sueldos?', ['El cálculo del recibo de sueldo de cada mes', 'Una renuncia', 'Una búsqueda', 'Un objetivo'], 'Usa los datos del legajo.'],
        ['¿Qué pasa si un dato del legajo está mal?', ['Puede terminar en que alguien cobre mal', 'Nada', 'Se corrige solo', 'Mejora el sueldo'], 'Por eso se pide prolijidad.'],
      ] },
    { t: 'Qué es un HRIS y qué es SAP SuccessFactors', body: [
      '<p>Un <b>HRIS</b> (en inglés <i>Human Resources Information System</i>) es el sistema donde RRHH registra todo el ciclo de vida del empleado. Reemplaza las carpetas de papel y las planillas sueltas.</p>',
      '<p><b>SAP SuccessFactors</b> es el HRIS en la nube de SAP. Se usa desde el navegador y se divide en módulos que la empresa contrata por separado:</p><ul><li><b>Employee Central</b>: el legajo, la estructura de la empresa y los cambios de cada persona. Es el centro de todo.</li><li><b>Time Off</b>: vacaciones y licencias.</li><li><b>Performance &amp; Goals</b>: objetivos y evaluaciones.</li><li><b>Recruiting</b> y <b>Onboarding</b>: búsquedas e incorporación.</li><li><b>Learning</b>: capacitaciones.</li></ul>',
      '<p>Los otros módulos toman de Employee Central quién es cada persona, su puesto y su jefe. Si el legajo está mal, el error aparece en las ausencias, en las evaluaciones y en los reportes.</p>'],
      quiz: [
        ['¿Qué es un HRIS?', ['El sistema donde RRHH registra el ciclo de vida del empleado', 'Un tipo de contrato', 'Un aviso de empleo', 'Un recibo'], 'Reemplaza carpetas y planillas.'],
        ['¿Qué módulo guarda el legajo y la estructura?', ['Employee Central', 'Learning', 'Recruiting', 'Time Off'], 'Es el núcleo de la suite.'],
        ['¿Qué módulo maneja vacaciones y licencias?', ['Time Off', 'Performance & Goals', 'Onboarding', 'Learning'], 'Se integra con Employee Central.'],
        ['¿De dónde toman los otros módulos el puesto y el jefe de cada persona?', ['De Employee Central', 'De Excel', 'De Recruiting', 'De Learning'], 'Por eso el legajo tiene que estar bien.'],
      ] },
    { t: 'Cómo es la pantalla de SuccessFactors', body: [
      '<p>Al entrar se ve la <b>página de inicio</b>, con tarjetas de tareas pendientes (“tenés 2 aprobaciones”) y accesos rápidos. Arriba hay un <b>buscador de personas</b> y un menú para cambiar de módulo.</p>',
      '<p>Al buscar a alguien se abre su <b>perfil del empleado</b>, dividido en secciones: información personal, información del puesto, compensación, ausencias. Para cambiar algo del puesto se usa el botón <b>Tomar acción</b> (<i>Take Action</i>): ahí se elige qué tipo de cambio se hace.</p>',
      '<p>Muchos cambios pasan por un <b>workflow de aprobación</b>: el cambio queda pendiente hasta que lo aprueban, por ejemplo, el jefe del jefe y RRHH. La persona que aprueba lo ve en sus tareas pendientes.</p>',
      '<p>Lo que cada persona ve depende de sus <b>permisos por rol</b>: un empleado ve su perfil, un jefe ve a su equipo y RRHH ve a toda la empresa. En flowDev trabajás con perfil de analista de RRHH, que puede cargar altas y cambios.</p>'],
      quiz: [
        ['¿Qué botón se usa para cambiar algo del puesto de una persona?', ['Tomar acción (Take Action)', 'Imprimir', 'Cerrar sesión', 'Ninguno'], 'Ahí se elige el tipo de cambio.'],
        ['¿Qué es un workflow de aprobación?', ['Un circuito donde otros aprueban un cambio antes de que quede registrado', 'Un tipo de contrato', 'Un reporte', 'Un aviso'], 'Por ejemplo, jefe y RRHH.'],
        ['¿Qué controla lo que ve cada persona?', ['Los permisos por rol', 'El navegador', 'El horario', 'Nada, todos ven todo'], 'Role-Based Permissions.'],
        ['¿Dónde ve una aprobación pendiente quien tiene que aprobar?', ['En sus tareas pendientes de la página de inicio', 'En su email personal', 'No la ve', 'En Excel'], 'Aparecen como tarjetas.'],
      ] },
    { t: 'Los datos de una persona y su privacidad', body: [
      '<p>El legajo separa dos tipos de datos:</p><ul><li><b>Datos personales</b>: nombre, documento, fecha de nacimiento, dirección, contacto de emergencia.</li><li><b>Datos del puesto</b>: empresa, posición, departamento, jefe, tipo de jornada, fecha de ingreso, sueldo.</li></ul>',
      '<p>Los datos personales son <b>sensibles</b>. En Argentina los protege la <b>Ley 25.326 de Protección de Datos Personales</b>, y en otros países hay leyes parecidas. En la práctica significa:</p><ul><li>Ver solo lo que tu tarea necesita.</li><li>No exportar legajos a planillas ni mandarlos por chat.</li><li>Corregir un dato cuando la persona lo pide.</li></ul>',
      '<p>Un consejo de trabajo: cargá los nombres <b>tal como figuran en el documento</b>, con tildes y mayúsculas correctas. Un nombre mal escrito termina en un recibo de sueldo o un certificado con errores, y corregirlo después lleva más trabajo que hacerlo bien de entrada.</p>'],
      quiz: [
        ['¿Cuál es un dato del puesto?', ['La posición y el jefe', 'La fecha de nacimiento', 'El contacto de emergencia', 'La dirección'], 'Los otros son datos personales.'],
        ['¿Qué ley protege los datos personales en Argentina?', ['Ley 25.326', 'Ley de Contrato de Trabajo', 'Ley de Sociedades', 'Ninguna'], 'Protección de Datos Personales.'],
        ['¿Qué NO conviene hacer con los legajos?', ['Exportarlos a planillas o mandarlos por chat', 'Consultarlos para tu tarea', 'Corregir datos a pedido de la persona', 'Mantenerlos actualizados'], 'Son datos sensibles.'],
        ['¿Cómo se carga el nombre de una persona?', ['Tal como figura en su documento', 'Como suena', 'En minúsculas', 'Con un apodo'], 'Evita errores en recibos y certificados.'],
      ] },
    // ---------- Lo que piden los tickets ----------
    { t: 'Estructura de la empresa y posiciones', body: [
      '<p>SuccessFactors refleja cómo está armada la empresa con <b>objetos de fundación</b>: <b>empresa</b> (la entidad legal, como Distribuidora Andina SA), <b>división</b>, <b>departamento</b> (Finanzas, Logística, Sistemas…) y <b>ubicación</b> (Rosario, Córdoba).</p>',
      '<p>Muchas empresas trabajan con <b>posiciones</b>: cada posición es un lugar en el organigrama, por ejemplo “Analista de datos jr. de Finanzas”, y existe aunque esté <b>vacante</b>. Tiene un número, como <code>50001021</code>.</p>',
      '<p>Cuando contratás a alguien y lo asignás a una posición, la persona <b>hereda</b> los datos de la posición: departamento, ubicación, jefe y <b>clasificación del puesto</b> (que agrupa puestos parecidos y suele definir la banda salarial). Así no se cargan a mano y no hay errores.</p>',
      '<p>Para elegir bien, leé el nombre completo de la posición: “Analista de integración jr. (Sistemas)” y “Analista de RRHH (Personas)” son posiciones distintas aunque las dos digan “analista”.</p>'],
      quiz: [
        ['¿Qué es una posición?', ['Un lugar del organigrama que existe aunque esté vacante', 'Un empleado', 'Un sueldo', 'Una ausencia'], 'La persona se asigna a la posición.'],
        ['Al contratar a alguien en una posición, ¿qué hereda?', ['Departamento, ubicación, jefe y clasificación', 'Nada', 'Solo el nombre', 'El sueldo del anterior'], 'Evita cargar datos a mano.'],
        ['¿Qué suele definir la clasificación del puesto?', ['La banda salarial', 'El horario', 'El género', 'La contraseña'], 'Agrupa puestos similares.'],
        ['¿Cuál es un objeto de fundación?', ['Departamento', 'Objetivo de desempeño', 'Candidato', 'Vacaciones'], 'También empresa, división y ubicación.'],
      ] },
    { t: 'Eventos y fecha de vigencia', body: [
      '<p>Todo cambio en la vida laboral de alguien se registra como un <b>evento</b>, con un <b>motivo</b> y una <b>fecha de vigencia</b>:</p><table><tr><th>Evento</th><th>Motivos típicos</th></tr><tr><td>Contratación</td><td>Nueva contratación, recontratación</td></tr><tr><td>Cambio de datos del puesto</td><td>Promoción, transferencia lateral, cambio de jefe</td></tr><tr><td>Baja</td><td>Renuncia, despido, jubilación</td></tr></table>',
      '<p>La <b>fecha de vigencia</b> es desde cuándo rige el cambio, no el día en que lo cargás. SuccessFactors guarda la <b>historia</b>: si una promoción rige desde el 1 de marzo y la cargás el 20 de febrero, hasta el 28 de febrero el sistema sigue mostrando el puesto anterior. A eso se lo llama <i>effective dating</i>.</p>',
      '<p><b>Ejemplo.</b> Laura pasa a otro equipo desde el lunes 1 de junio, sin cambiar de nivel ni de sueldo. Evento: cambio de datos del puesto. Motivo: <b>transferencia lateral</b> (no es promoción, porque no sube de nivel). Vigencia: 01/06.</p>',
      '<p>El motivo correcto importa para los reportes: rotación, promociones del año, antigüedad.</p>'],
      quiz: [
        ['¿Qué fecha se carga en un cambio de puesto?', ['La fecha desde la que rige el cambio', 'La fecha en que se tipea', 'El 1 de enero', 'Cualquiera'], 'Es la fecha de vigencia.'],
        ['Alguien cambia de equipo sin subir de nivel ni de sueldo. ¿Qué motivo es?', ['Transferencia lateral', 'Promoción', 'Nueva contratación', 'Renuncia'], 'La promoción implica subir.'],
        ['¿Qué es el effective dating?', ['Guardar la historia de cada dato con sus fechas de vigencia', 'Borrar datos viejos', 'Cambiar la zona horaria', 'Una evaluación'], 'Permite ver el legajo en cualquier fecha.'],
        ['¿Por qué importa elegir el motivo correcto?', ['Porque alimenta reportes como rotación y promociones', 'No importa', 'Por el color', 'Porque cambia el sueldo solo'], 'Los reportes salen de los motivos.'],
      ] },
    { t: 'Dar de alta a un empleado, paso a paso', body: [
      '<p>El alta se hace en Employee Central con <b>Agregar empleado nuevo</b>. La pantalla tiene pestañas; las que importan en los tickets:</p><ul><li><b>Identidad</b>: empresa, fecha de ingreso, motivo del evento, nombre y apellido.</li><li><b>Información del puesto</b>: posición y tipo de empleo (tiempo completo, parcial, pasantía).</li></ul>',
      '<p>El <b>motivo</b> tiene una trampa común: si la persona <b>ya trabajó</b> en la empresa antes, no es una nueva contratación sino una <b>recontratación</b>. Elegir bien mantiene su historia y su antigüedad correctas.</p>',
      '<p><b>Ejemplo resuelto.</b> Ingresa Martín Gómez como supervisor de depósito el lunes 2 de marzo, jornada completa, primera vez en la empresa:</p><ol><li>Empresa: Distribuidora Andina SA.</li><li>Fecha de ingreso: 02/03, la del primer día de trabajo.</li><li>Motivo: Nueva contratación.</li><li>Nombre “Martín”, apellido “Gómez”, como en el documento.</li><li>Pestaña Información del puesto: la posición de supervisor de depósito y tiempo completo.</li></ol>',
      '<p>Si la fecha de ingreso cae en un mes ya liquidado, avisá a Liquidación: puede que haya que hacer un ajuste.</p>'],
      quiz: [
        ['Una persona que ya trabajó en la empresa vuelve a entrar. ¿Qué motivo se usa?', ['Recontratación', 'Nueva contratación', 'Promoción', 'Transferencia lateral'], 'Mantiene su historia y antigüedad.'],
        ['¿Qué fecha de ingreso se carga?', ['La del primer día de trabajo', 'La del día en que se carga', 'La de la entrevista', 'Cualquiera'], 'Es la fecha de vigencia del alta.'],
        ['¿En qué pestaña se elige la posición?', ['Información del puesto', 'Identidad', 'Ausencias', 'Objetivos'], 'Junto al tipo de empleo.'],
        ['¿Qué tipos de empleo aparecen?', ['Tiempo completo, parcial y pasantía', 'Solo tiempo completo', 'Mañana y tarde', 'Ninguno'], 'Se elige según la oferta.'],
      ] },
    { t: 'Cambios de puesto: promociones y aumentos', body: [
      '<p>Los cambios sobre alguien que ya trabaja en la empresa se hacen desde su perfil, con <b>Tomar acción</b>. Se elige el evento <b>Cambio de datos del puesto</b> y el motivo que corresponda.</p>',
      '<p>Para una <b>promoción</b> se completa:</p><ul><li><b>ID de empleado</b>: el número único de la persona. Verificalo siempre: hay gente con el mismo nombre.</li><li><b>Motivo</b>: Promoción.</li><li><b>Fecha de vigencia</b>: desde cuándo rige, aunque lo cargues antes.</li><li><b>Nueva posición</b>.</li><li><b>Sueldo base</b> nuevo, si cambia.</li></ul>',
      '<p><b>Ejemplo resuelto.</b> Paula (ID 10233) pasa de analista a analista sr. desde el 1 de abril, con sueldo de $1.200.000. Evento cambio de datos del puesto, motivo Promoción, vigencia 01/04, la nueva posición y sueldo 1200000. Si la aprobación de la gerencia todavía no llegó, no se carga: el workflow de aprobación existe para eso.</p>',
      '<p>Un error típico es poner como vigencia el día en que se carga. Si la promoción rige desde el mes que viene, el sistema mostraría el puesto nuevo antes de tiempo.</p>'],
      quiz: [
        ['¿Qué evento se usa para una promoción?', ['Cambio de datos del puesto', 'Contratación', 'Baja', 'Ausencia'], 'Con motivo Promoción.'],
        ['¿Por qué verificar el ID de empleado?', ['Porque puede haber personas con el mismo nombre', 'Por estética', 'No hace falta', 'Porque cambia el sueldo'], 'El ID es único.'],
        ['Una promoción rige desde el mes que viene. ¿Qué fecha de vigencia va?', ['El primer día del mes que viene', 'Hoy', 'El 1 de enero', 'Ninguna'], 'La fecha desde que rige.'],
        ['Sueldo de $1.200.000. ¿Cómo se carga el número?', ['1200000', '1,2', '1.200', '12'], 'Sin separadores o con puntos de miles.'],
      ] },
    { t: 'Ausencias: vacaciones y licencias', body: [
      '<p>En <b>Time Off</b>, cada persona tiene <b>cuentas</b> por tipo de ausencia (vacaciones, día de estudio…) con su <b>saldo</b> disponible. Una solicitud lleva el <b>tipo</b>, el <b>desde</b> y el <b>hasta</b>, y el sistema descuenta los días según el calendario de trabajo y los feriados.</p>',
      '<p><b>Cómo contar días hábiles.</b> Si alguien se toma del lunes 7 al viernes 18:</p><ul><li>Semana 1: lunes 7 a viernes 11 = 5 días hábiles.</li><li>Semana 2: lunes 14 a viernes 18 = 5 días hábiles.</li><li>Total: <b>10 días hábiles</b> (los sábados y domingos no cuentan; si hubiera un feriado en el medio, se resta).</li></ul>',
      '<p>En Argentina, la ley cuenta las vacaciones en días corridos, pero muchas empresas las gestionan en días hábiles por política interna. La regla se configura en el sistema, y el analista tiene que saber cuál usa su empresa.</p>',
      '<p>Algunas ausencias requieren aprobación del jefe; otras, como una licencia por enfermedad, requieren un certificado adjunto. Y una buena práctica: dejar en el comentario quién queda <b>a cargo</b> mientras la persona no está.</p>'],
      quiz: [
        ['¿Qué controla el saldo de vacaciones disponible?', ['La cuenta de ausencias del empleado', 'El jefe a mano', 'Outlook', 'Nada'], 'Cada tipo de ausencia tiene su cuenta.'],
        ['Del lunes 7 al viernes 18, sin feriados, ¿cuántos días hábiles son?', ['10', '12', '14', '5'], 'Dos semanas de 5 días.'],
        ['¿Qué suele pedir una licencia por enfermedad?', ['Un certificado adjunto', 'Una entrevista', 'Un objetivo', 'Nada'], 'Depende de la configuración.'],
        ['¿Qué conviene dejar en el comentario de unas vacaciones?', ['Quién queda a cargo', 'El sueldo', 'La contraseña', 'Nada'], 'Ayuda al equipo.'],
      ] },
    { t: 'Objetivos y desempeño', body: [
      '<p>En <b>Performance &amp; Goals</b>, cada persona tiene un <b>plan de objetivos</b> por año. Un buen objetivo es <b>SMART</b>:</p><ul><li><b>S</b>pecific (específico): dice qué, sin ambigüedad.</li><li><b>M</b>easurable (medible): tiene una <b>métrica</b> para saber si se cumplió.</li><li><b>A</b>chievable (alcanzable).</li><li><b>R</b>elevant (relevante para el área).</li><li><b>T</b>ime-bound (con fecha límite).</li></ul>',
      '<p>“Mejorar los reportes” no es SMART. “Automatizar 3 reportes mensuales con Power BI antes del 31/12” sí: dice qué, cuántos y para cuándo.</p>',
      '<p>Cada objetivo tiene un <b>peso</b> según su importancia, y los pesos del plan <b>suman 100</b>. Ejemplo: cierre contable 50, automatización 30, capacitación 20. Al final del año, la evaluación pondera cada objetivo por su peso.</p>',
      '<p>En el simulador, cada fila del plan lleva el objetivo, la métrica y el peso, y el plan tiene una fecha límite común.</p>'],
      quiz: [
        ['¿Cuánto deben sumar los pesos de un plan de objetivos?', ['100', '50', 'Lo que se quiera', '10'], 'Cada objetivo tiene su peso.'],
        ['¿Qué significa que un objetivo sea medible?', ['Que tiene una métrica para saber si se cumplió', 'Que es largo', 'Que lo aprueba RRHH', 'Que no tiene fecha'], 'La M de SMART.'],
        ['¿Cuál de estos objetivos es SMART?', ['Automatizar 3 reportes mensuales con Power BI antes del 31/12', 'Mejorar los reportes', 'Trabajar más', 'Ser mejor'], 'Tiene qué, cuánto y cuándo.'],
        ['Pesos 50, 30 y ¿cuánto falta para sumar 100?', ['20', '10', '30', '0'], '50 + 30 + 20 = 100.'],
      ] },
    { t: 'Búsqueda de personal: la requisición', body: [
      '<p>Cuando un área necesita sumar a alguien, la búsqueda empieza en <b>Recruiting</b> con una <b>requisición</b> (<i>job requisition</i>): la solicitud formal de cubrir una posición. Lleva:</p><ul><li>La <b>posición</b> a cubrir y la cantidad de <b>vacantes</b>.</li><li>El <b>hiring manager</b>: el jefe que decide a quién se contrata (normalmente, el futuro jefe de la persona).</li><li>El <b>reclutador/a</b>: quien gestiona la búsqueda (publicar, filtrar CV, coordinar entrevistas), normalmente de RRHH.</li><li>La <b>modalidad</b>: presencial, híbrida o remota.</li><li>Dónde se <b>publica</b>: solo interna (para empleados), portal externo o las dos.</li></ul>',
      '<p>No confundir los roles: el hiring manager <b>decide</b>, el reclutador <b>gestiona</b>. Si alguien “hace las entrevistas técnicas y elige”, es el hiring manager.</p>',
      '<p>Una vez aprobada la requisición, se publica el aviso y llegan los candidatos. Cuando se elige a alguien, sus datos pasan a Onboarding y Employee Central: por eso conviene cargar la requisición completa y prolija desde el principio.</p>'],
      quiz: [
        ['¿Con qué empieza una búsqueda en Recruiting?', ['Con una requisición', 'Con la contratación', 'Con el onboarding', 'Con la evaluación'], 'Es la solicitud de cubrir una posición.'],
        ['¿Quién es el hiring manager?', ['El jefe que decide la contratación', 'El candidato', 'El reclutador', 'El sistema'], 'El reclutador gestiona el proceso.'],
        ['¿Qué hace el reclutador?', ['Gestiona la búsqueda: avisos, CV y entrevistas', 'Decide a quién contratar', 'Paga los sueldos', 'Nada'], 'Suele ser de RRHH.'],
        ['¿Qué publicación llega solo a empleados de la empresa?', ['Solo interna', 'Portal externo', 'Interna y externa', 'Ninguna'], 'Útil para búsquedas internas.'],
      ] },
    // ---------- Para la entrevista ----------
    { t: 'El ciclo completo y cómo contarlo en una entrevista', body: [
      '<p>Una incorporación completa en SuccessFactors sigue este orden, el mismo del proyecto final:</p><ol><li><b>Requisición</b> en Recruiting: posición, vacantes, hiring manager, reclutador, modalidad y publicación.</li><li><b>Alta</b> en Employee Central: empresa, fecha de ingreso, motivo correcto (nueva contratación o recontratación), datos y posición.</li><li><b>Objetivos</b> en Performance &amp; Goals: un plan SMART con pesos que suman 100.</li></ol>',
      '<p>Errores comunes: cargar la fecha del día en lugar de la de vigencia, confundir nueva contratación con recontratación, confundir hiring manager con reclutador, objetivos sin métrica y pesos que no suman 100.</p>',
      '<p><b>Cómo contarlo:</b> “En un simulador de SAP SuccessFactors gestioné la incorporación completa de una analista: abrí la requisición con los roles de la búsqueda, cargué el alta como recontratación con su fecha de vigencia y armé su plan de objetivos SMART del primer año con pesos que suman 100.”</p>',
      '<p>Para seguir: el proyecto final de esta plataforma y los recorridos gratuitos de SAP Learning sobre Employee Central, en la sección de cursos gratis.</p>'],
      quiz: [
        ['¿Cuál es el orden de una incorporación completa?', ['Requisición → alta → objetivos', 'Objetivos → alta → requisición', 'Alta → requisición', 'Cualquiera'], 'Es el del proyecto final.'],
        ['¿Cuál es un error común?', ['Cargar la fecha del día en lugar de la de vigencia', 'Usar el motivo correcto', 'Pesos que suman 100', 'Verificar el ID'], 'La vigencia es desde cuándo rige.'],
        ['¿Qué diferencia hay entre hiring manager y reclutador?', ['El hiring manager decide; el reclutador gestiona', 'Son lo mismo', 'El reclutador decide', 'Ninguno participa'], 'No confundir los roles.'],
        ['¿Qué hace SMART a un objetivo?', ['Ser específico, medible, alcanzable, relevante y con fecha', 'Ser largo', 'Tener muchas palabras', 'Ser fácil'], 'Las cinco letras.'],
      ] },
  ],
  tickets: [
    { id: 'alta', read: [5, 6], num: '7101', title: 'Alta de la nueva analista de datos', from: 'Sofía Herrera · Jefa de RRHH', prio: 'Prioridad alta', level: 'Inicial',
      desc: 'Ingresa Valentina Ruiz como analista de datos jr. en Finanzas el martes 1 de diciembre. La posición ya existe y está vacante. Cargá la contratación para que entre en la liquidación de diciembre.',
      reqs: ['Empresa <code>Distribuidora Andina SA</code>.', 'Motivo <b>Nueva contratación</b>, fecha de ingreso 01/12/2026.', 'Nombre <code>Valentina</code>, apellido <code>Ruiz</code>.', 'Posición <code>50001021</code>.', 'Tipo de empleo: tiempo completo.'],
      data: [{ name: 'oferta-aceptada.txt', body: 'Candidata: Valentina Ruiz\nPuesto: Analista de datos jr. · Finanzas\nPosición: 50001021\nIngreso: 01/12/2026\nJornada: completa (9 a 18 h)' }],
      hints: ['La fecha es la de ingreso, no la de hoy.', 'Al elegir la posición, el departamento y el jefe se completan solos.'],
      ws: { type: 'form', app: APP, screen: 'Employee Central · Agregar empleado nuevo', tabs: [
        { label: 'Identidad', fields: [{ k: 'emp', label: 'Empresa', type: 'select', opts: ['Distribuidora Andina SA', 'Andina Logística SRL'] }, { k: 'fecha', label: 'Fecha de ingreso', type: 'date' }, { k: 'mot', label: 'Motivo del evento', type: 'select', opts: RAZON_ALTA }, { k: 'nom', label: 'Nombre' }, { k: 'ape', label: 'Apellido' }, ...BIEN] },
        { label: 'Información del puesto', fields: [{ k: 'pos', label: 'Posición', type: 'select', opts: POS }, { k: 'tipo', label: 'Tipo de empleo', type: 'select', opts: ['Tiempo completo', 'Tiempo parcial', 'Pasantía'] }] } ] },
      checks: [
        { t: 'Empresa y motivo de alta', ok: all(eq('emp', 'Distribuidora Andina SA'), eq('mot', 'Nueva contratación')) },
        { t: 'Fecha de ingreso 01/12/2026', ok: eq('fecha', '2026-12-01'), why: 'Se carga la fecha en que rige el ingreso.' },
        { t: 'Nombre y apellido', ok: all(eq('nom', 'Valentina'), eq('ape', 'Ruiz')) },
        { t: 'Posición y jornada', ok: all(eq('pos', '50001021'), eq('tipo', 'Tiempo completo')) },
      ],
      solve: { v: { emp: 'Distribuidora Andina SA', fecha: '2026-12-01', mot: 'Nueva contratación', nom: 'Valentina', ape: 'Ruiz', pos: '50001021', tipo: 'Tiempo completo' } } },
    { id: 'promocion', read: [7], num: '7102', title: 'Promoción de Tomás a supervisor', from: 'Javier Sosa · Encargado de depósito', prio: 'Prioridad media', level: 'Intermedio',
      desc: 'Tomás Acuña (ID 10458) pasa a supervisor de depósito desde el 1 de enero, con un aumento a $1.450.000 brutos mensuales. Ya lo aprobó la gerencia.',
      reqs: ['Empleado <code>10458</code>.', 'Evento <b>cambio de datos del puesto</b>, motivo <b>Promoción</b>.', 'Vigencia 01/01/2027.', 'Nueva posición <code>50001040</code>.', 'Sueldo base mensual <code>1450000</code>.'],
      hints: ['La vigencia es el 1 de enero de 2027, aunque lo cargues hoy.'],
      ws: { type: 'form', app: APP, screen: 'Employee Central · Tomás Acuña · Tomar acción', fields: [
        { k: 'id', label: 'ID de empleado' }, { k: 'ev', label: 'Evento', type: 'select', opts: ['Cambio de datos del puesto', 'Contratación', 'Baja'] },
        { k: 'mot', label: 'Motivo', type: 'select', opts: RAZON_CAMBIO }, { k: 'fecha', label: 'Fecha de vigencia', type: 'date' },
        { k: 'pos', label: 'Nueva posición', type: 'select', opts: POS }, { k: 'sueldo', label: 'Sueldo base mensual (ARS)', type: 'number' } ] },
      checks: [
        { t: 'Empleado correcto', ok: eq('id', '10458') },
        { t: 'Cambio de puesto por promoción', ok: all(eq('ev', 'Cambio de datos del puesto'), eq('mot', 'Promoción')) },
        { t: 'Vigencia 01/01/2027', ok: eq('fecha', '2027-01-01') },
        { t: 'Posición y sueldo nuevos', ok: all(eq('pos', '50001040'), numEq('sueldo', 1450000)) },
      ],
      solve: { v: { id: '10458', ev: 'Cambio de datos del puesto', mot: 'Promoción', fecha: '2027-01-01', pos: '50001040', sueldo: '1450000' } } },
    { id: 'vacaciones', read: [8], num: '7103', title: 'Cargar las vacaciones de Marina', from: 'Marina Ríos · Jefa de Compras', prio: 'Prioridad baja', level: 'Inicial',
      desc: 'Me tomo vacaciones del lunes 4 al viernes 15 de enero y no puedo entrar al portal desde el celular. ¿Me las cargás? Queda a cargo Laura Gómez.',
      reqs: ['Tipo <b>Vacaciones</b>.', 'Desde 04/01/2027 hasta 15/01/2027.', 'Días hábiles: 10.', 'Comentario: <code>Reemplazo: Laura Gómez</code>.'],
      hints: ['Del lunes 4 al viernes 15 hay dos semanas laborales.'],
      ws: { type: 'form', app: APP, screen: 'Time Off · Marina Ríos · Solicitar ausencia', fields: [
        { k: 'tipo', label: 'Tipo de ausencia', type: 'select', opts: ['Vacaciones', 'Día de estudio', 'Licencia por enfermedad', 'Licencia por mudanza'] },
        { k: 'desde', label: 'Desde', type: 'date' }, { k: 'hasta', label: 'Hasta', type: 'date' },
        { k: 'dias', label: 'Días hábiles solicitados', type: 'number' }, { k: 'com', label: 'Comentario', wide: true } ] },
      checks: [
        { t: 'Tipo vacaciones', ok: eq('tipo', 'Vacaciones') },
        { t: 'Período correcto', ok: all(eq('desde', '2027-01-04'), eq('hasta', '2027-01-15')) },
        { t: '10 días hábiles', ok: numEq('dias', 10) },
        { t: 'Reemplazo indicado', ok: match('com', /laura g[oó]mez/i) },
      ],
      solve: { v: { tipo: 'Vacaciones', desde: '2027-01-04', hasta: '2027-01-15', dias: '10', com: 'Reemplazo: Laura Gómez' } } },
    { id: 'objetivos', read: [9], num: '7104', title: 'Plan de objetivos de un analista', from: 'Sofía Herrera · Jefa de RRHH', prio: 'Prioridad media', level: 'Intermedio',
      desc: 'Arranca el ciclo de desempeño 2027. Cargá el plan de objetivos que acordó Laura Gómez con su jefe. Los pesos tienen que sumar 100.',
      reqs: ['Objetivo “Cierre mensual en 5 días hábiles”, métrica <code>días de cierre</code>, peso 50.', 'Objetivo “Automatizar 3 reportes con Power BI”, métrica <code>reportes automatizados</code>, peso 30.', 'Objetivo “Completar curso de SQL”, métrica <code>certificado obtenido</code>, peso 20.', 'Fecha límite de todos: 31/12/2027.'],
      hints: ['50 + 30 + 20 = 100.'],
      ws: { type: 'form', app: APP, screen: 'Performance & Goals · Plan de objetivos 2027 · Laura Gómez', fields: [{ k: 'plan', label: 'Plan', type: 'select', opts: ['Objetivos 2026', 'Objetivos 2027'] }, { k: 'venc', label: 'Fecha límite', type: 'date' }],
        grid: { label: 'Objetivos', cols: [{ k: 'obj', label: 'Objetivo' }, { k: 'met', label: 'Métrica' }, { k: 'peso', label: 'Peso %', type: 'number' }], start: [{ obj: '', met: '', peso: '' }] } },
      checks: [
        { t: 'Plan 2027 con fecha límite', ok: all(eq('plan', 'Objetivos 2027'), eq('venc', '2027-12-31')) },
        { t: 'Objetivo de cierre (50%)', ok: row({ obj: /cierre mensual/i, met: /d[ií]as de cierre/i, peso: 50 }) },
        { t: 'Objetivo de Power BI (30%)', ok: row({ obj: /power bi/i, met: /reportes automatizados/i, peso: 30 }) },
        { t: 'Objetivo de SQL (20%)', ok: row({ obj: /sql/i, met: /certificado/i, peso: 20 }) },
        { t: 'Pesos suman 100', ok: s => Math.round(s.grid.reduce((a, r) => a + (Number(r.peso) || 0), 0)) === 100 && rows(3)(s) },
      ],
      solve: { v: { plan: 'Objetivos 2027', venc: '2027-12-31' }, grid: [{ obj: 'Cierre mensual en 5 días hábiles', met: 'días de cierre', peso: '50' }, { obj: 'Automatizar 3 reportes con Power BI', met: 'reportes automatizados', peso: '30' }, { obj: 'Completar curso de SQL', met: 'certificado obtenido', peso: '20' }] } },
    { id: 'requisicion', read: [10], num: '7105', title: 'Abrir la búsqueda de analista de integración', from: 'Diego Paz · Jefe de Sistemas', prio: 'Prioridad alta', level: 'Avanzado',
      desc: 'Necesito sumar una persona al equipo de integración (posición 50001034). Yo hago las entrevistas técnicas; la búsqueda la lleva Sofía de RRHH. Publicalo solo en el portal externo, es remoto con presencialidad un día por semana.',
      reqs: ['Posición <code>50001034</code>, 1 vacante.', 'Hiring manager: <b>Diego Paz</b>; reclutadora: <b>Sofía Herrera</b>.', 'Modalidad <b>Híbrida</b>.', 'Publicación: <b>Portal externo</b>.'],
      hints: ['El hiring manager es quien decide; el reclutador gestiona.'],
      ws: { type: 'form', app: APP, screen: 'Recruiting · Crear requisición', fields: [
        { k: 'pos', label: 'Posición', type: 'select', opts: POS }, { k: 'vac', label: 'Cantidad de vacantes', type: 'number' },
        { k: 'hm', label: 'Hiring manager', type: 'select', opts: ['Diego Paz', 'Sofía Herrera', 'Marina Ríos'] }, { k: 'rec', label: 'Reclutador/a', type: 'select', opts: ['Diego Paz', 'Sofía Herrera', 'Marina Ríos'] },
        { k: 'mod', label: 'Modalidad', type: 'select', opts: ['Presencial', 'Híbrida', 'Remota'] }, { k: 'pub', label: 'Publicación', type: 'select', opts: ['Solo interna', 'Portal externo', 'Interna y externa'] } ] },
      checks: [
        { t: 'Posición y vacantes', ok: all(eq('pos', '50001034'), numEq('vac', 1)) },
        { t: 'Roles de la búsqueda', ok: all(eq('hm', 'Diego Paz'), eq('rec', 'Sofía Herrera')), why: 'Diego decide (hiring manager); Sofía gestiona (reclutadora).' },
        { t: 'Híbrida', ok: eq('mod', 'Híbrida') },
        { t: 'Publicada en el portal externo', ok: eq('pub', 'Portal externo') },
      ],
      solve: { v: { pos: '50001034', vac: '1', hm: 'Diego Paz', rec: 'Sofía Herrera', mod: 'Híbrida', pub: 'Portal externo' } } },
  ],
  final: {
    num: '7190', company: 'Distribuidora Andina', from: 'Sofía Herrera · Jefa de RRHH', title: 'Incorporar a la nueva analista de RRHH',
    certTitle: 'Proyecto final de SAP SuccessFactors: ciclo de incorporación de una posición',
    brief: '“Se libera la posición de analista de RRHH. Quiero el ciclo completo en el sistema: la búsqueda, el alta de quien quede seleccionada y su plan de objetivos del primer año. Sin pasos manuales por fuera.”',
    why: 'Es el recorrido completo de una incorporación: Recruiting, Employee Central y Performance & Goals. Podés contarlo como “gestioné en SuccessFactors el ciclo requisición → contratación → objetivos de una posición”.',
    parts: [
      { read: [10], title: 'Requisición de la búsqueda', structure: 'Recruiting: posición, vacantes, hiring manager, reclutador, modalidad y publicación', from: 'Sofía Herrera · Jefa de RRHH',
        desc: 'Posición 50001052. La decisión final la toma Sofía (es su equipo) y la búsqueda la lleva Marina Ríos, que está colaborando con RRHH. Presencial, publicada interna y externamente.',
        reqs: ['Posición <code>50001052</code>, 1 vacante.', 'Hiring manager Sofía Herrera, reclutadora Marina Ríos.', 'Presencial; publicación interna y externa.'],
        why: 'Una requisición completa evita volver a cargar datos al contratar.',
        ws: { type: 'form', app: APP, screen: 'Recruiting · Crear requisición', fields: [
          { k: 'pos', label: 'Posición', type: 'select', opts: POS }, { k: 'vac', label: 'Cantidad de vacantes', type: 'number' },
          { k: 'hm', label: 'Hiring manager', type: 'select', opts: ['Diego Paz', 'Sofía Herrera', 'Marina Ríos'] }, { k: 'rec', label: 'Reclutador/a', type: 'select', opts: ['Diego Paz', 'Sofía Herrera', 'Marina Ríos'] },
          { k: 'mod', label: 'Modalidad', type: 'select', opts: ['Presencial', 'Híbrida', 'Remota'] }, { k: 'pub', label: 'Publicación', type: 'select', opts: ['Solo interna', 'Portal externo', 'Interna y externa'] } ] },
        checks: [
          { t: 'Posición 50001052 · 1 vacante', ok: all(eq('pos', '50001052'), numEq('vac', 1)) },
          { t: 'Hiring manager y reclutadora', ok: all(eq('hm', 'Sofía Herrera'), eq('rec', 'Marina Ríos')) },
          { t: 'Presencial, interna y externa', ok: all(eq('mod', 'Presencial'), eq('pub', 'Interna y externa')) } ],
        solve: { v: { pos: '50001052', vac: '1', hm: 'Sofía Herrera', rec: 'Marina Ríos', mod: 'Presencial', pub: 'Interna y externa' } } },
      { read: [6], title: 'Contratación', structure: 'Employee Central: empresa, motivo, fecha de vigencia, datos y posición', from: 'Sofía Herrera · Jefa de RRHH',
        desc: 'Quedó seleccionada Camila Ortiz. Ya había trabajado en la empresa hasta 2024. Ingresa el 2 de febrero de 2027, jornada completa.',
        reqs: ['Distribuidora Andina SA.', 'Motivo correcto para alguien que vuelve a la empresa.', 'Ingreso 02/02/2027.', 'Camila Ortiz en la posición 50001052, tiempo completo.'],
        why: 'El motivo correcto mantiene la antigüedad y los reportes de rotación bien calculados.',
        ws: { type: 'form', app: APP, screen: 'Employee Central · Agregar empleado nuevo', tabs: [
          { label: 'Identidad', fields: [{ k: 'emp', label: 'Empresa', type: 'select', opts: ['Distribuidora Andina SA', 'Andina Logística SRL'] }, { k: 'fecha', label: 'Fecha de ingreso', type: 'date' }, { k: 'mot', label: 'Motivo del evento', type: 'select', opts: RAZON_ALTA }, { k: 'nom', label: 'Nombre' }, { k: 'ape', label: 'Apellido' }, ...BIEN] },
          { label: 'Información del puesto', fields: [{ k: 'pos', label: 'Posición', type: 'select', opts: POS }, { k: 'tipo', label: 'Tipo de empleo', type: 'select', opts: ['Tiempo completo', 'Tiempo parcial', 'Pasantía'] }] } ] },
        checks: [
          { t: 'Recontratación en Distribuidora Andina', ok: all(eq('emp', 'Distribuidora Andina SA'), eq('mot', 'Recontratación')), why: 'Camila ya trabajó en la empresa: es una recontratación.' },
          { t: 'Ingreso 02/02/2027', ok: eq('fecha', '2027-02-02') },
          { t: 'Camila Ortiz', ok: all(eq('nom', 'Camila'), eq('ape', 'Ortiz')) },
          { t: 'Posición 50001052 a tiempo completo', ok: all(eq('pos', '50001052'), eq('tipo', 'Tiempo completo')) } ],
        solve: { v: { emp: 'Distribuidora Andina SA', fecha: '2027-02-02', mot: 'Recontratación', nom: 'Camila', ape: 'Ortiz', pos: '50001052', tipo: 'Tiempo completo' } } },
      { read: [9], title: 'Objetivos del primer año', structure: 'Performance & Goals: plan, fecha límite y objetivos con métrica y peso (suman 100)', from: 'Sofía Herrera · Jefa de RRHH',
        desc: 'Acordamos tres objetivos para Camila en 2027: reducir el tiempo de alta de empleados, digitalizar legajos y armar el tablero de rotación.',
        reqs: ['Plan Objetivos 2027, fecha límite 31/12/2027.', '“Alta de empleados en 48 h”, métrica <code>horas promedio de alta</code>, peso 40.', '“Digitalizar el 100% de los legajos”, métrica <code>% de legajos digitales</code>, peso 35.', '“Tablero de rotación mensual”, métrica <code>tablero publicado</code>, peso 25.'],
        why: 'Objetivos medibles desde el ingreso hacen justa la evaluación de fin de año.',
        ws: { type: 'form', app: APP, screen: 'Performance & Goals · Plan de objetivos 2027 · Camila Ortiz', fields: [{ k: 'plan', label: 'Plan', type: 'select', opts: ['Objetivos 2026', 'Objetivos 2027'] }, { k: 'venc', label: 'Fecha límite', type: 'date' }],
          grid: { label: 'Objetivos', cols: [{ k: 'obj', label: 'Objetivo' }, { k: 'met', label: 'Métrica' }, { k: 'peso', label: 'Peso %', type: 'number' }], start: [{ obj: '', met: '', peso: '' }] } },
        checks: [
          { t: 'Plan 2027 con fecha límite', ok: all(eq('plan', 'Objetivos 2027'), eq('venc', '2027-12-31')) },
          { t: 'Alta en 48 h (40%)', ok: row({ obj: /48\s*h/i, met: /horas promedio/i, peso: 40 }) },
          { t: 'Legajos digitales (35%)', ok: row({ obj: /legajos/i, met: /% de legajos|legajos digitales/i, peso: 35 }) },
          { t: 'Tablero de rotación (25%)', ok: row({ obj: /rotaci[oó]n/i, met: /tablero publicado/i, peso: 25 }) },
          { t: 'Tres objetivos que suman 100', ok: s => rows(3)(s) && Math.round(s.grid.reduce((a, r) => a + (Number(r.peso) || 0), 0)) === 100 } ],
        solve: { v: { plan: 'Objetivos 2027', venc: '2027-12-31' }, grid: [{ obj: 'Alta de empleados en 48 h', met: 'horas promedio de alta', peso: '40' }, { obj: 'Digitalizar el 100% de los legajos', met: '% de legajos digitales', peso: '35' }, { obj: 'Tablero de rotación mensual', met: 'tablero publicado', peso: '25' }] } },
    ],
  },
};
})();
