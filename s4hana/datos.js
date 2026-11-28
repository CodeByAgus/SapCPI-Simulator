/* flowDev · SAP S/4HANA: contenido de la plataforma (clases, tickets en pantallas tipo Fiori y proyecto final) */
(() => {
const { eq, match, filled, numEq, row, rows, all, photo } = window.FD;
const APP = 'SAP Fiori · S/4HANA';
const ORG = [
  { k: 'soc', label: 'Sociedad', type: 'select', opts: [['AR10', 'AR10 · Distribuidora Andina SA'], ['AR20', 'AR20 · Andina Logística SRL']] },
  { k: 'orgc', label: 'Organización de compras', type: 'select', opts: [['AR10', 'AR10 · Compras Andina'], ['AR20', 'AR20 · Compras Logística']] },
  { k: 'gc', label: 'Grupo de compras', type: 'select', opts: [['001', '001 · Insumos'], ['002', '002 · Mercadería de reventa']] },
];
const ITEMS = { label: 'Posiciones', cols: [
  { k: 'mat', label: 'Material', type: 'select', opts: [['MAT-101', 'MAT-101 · Yerba 1 kg'], ['MAT-102', 'MAT-102 · Café 500 g'], ['MAT-205', 'MAT-205 · Azúcar 1 kg'], ['MAT-310', 'MAT-310 · Aceite 900 ml']] },
  { k: 'cant', label: 'Cantidad', type: 'number' },
  { k: 'precio', label: 'Precio neto (ARS)', type: 'number' },
  { k: 'centro', label: 'Centro', type: 'select', opts: [['AR01', 'AR01 · Depósito Rosario'], ['AR02', 'AR02 · Depósito Córdoba']] } ], start: [{ mat: '', cant: '', precio: '', centro: '' }] };
window.FD_PLAT = {
  id: 's4hana', name: 'SAP S/4HANA', mark: 's4', vendor: 'SAP', area: 'Finanzas y operaciones', role: 'Usuario/a clave de Compras y Ventas', hours: 10,
  roles: ['Analista contable', 'Analista de compras', 'Consultor/a funcional SAP jr.'],
  blurb: 'Operás el ERP de SAP como en una empresa: alta de proveedores, pedidos de compra, entrada de mercancías, facturas y pedidos de venta. Entendés cómo cada paso genera documentos y asientos.',
  context: 'S/4HANA es el ERP de miles de empresas medianas y grandes. Saber recorrer los procesos de compras (Procure to Pay) y ventas (Order to Cash) es la base para puestos de analista contable, compras, logística y consultoría funcional SAP (MM, SD, FI).',
  photo: photo('1554224154-22dec7ec8818', 'Escritorio con documentos impresos y una taza de café'),
  lessons: [
    // ---------- Fundamentos: sin dar nada por sabido ----------
    { t: 'Cómo funciona una empresa por dentro', body: [
      '<p>Antes de hablar de sistemas, pensemos en una empresa real. <b>Distribuidora Andina</b> compra yerba, café, azúcar y aceite a fabricantes, los guarda en sus depósitos y los vende a almacenes y kioscos. Para que eso funcione trabajan varias áreas:</p>',
      '<ul><li><b>Compras</b>: elige proveedores, negocia precios y hace los pedidos.</li><li><b>Depósito (logística)</b>: recibe la mercadería, la guarda y la despacha.</li><li><b>Ventas</b>: toma los pedidos de los clientes.</li><li><b>Finanzas y contabilidad</b>: paga a los proveedores, cobra a los clientes y registra todo en los libros contables.</li></ul>',
      '<p>Cada área depende de las otras. Si Compras pide 500 paquetes de yerba, el depósito tiene que saber que van a llegar, y Contabilidad tiene que saber cuánto se va a pagar. Si Ventas vende algo, el depósito tiene que tenerlo.</p>',
      '<p>Sin un sistema común, cada área anota en su propia planilla de Excel. Aparecen los problemas clásicos: datos repetidos, versiones distintas del mismo número, mercadería que “figura” pero no está, facturas que nadie controla. <b>Ese es el problema que resuelve un ERP.</b></p>'],
      quiz: [
        ['¿Qué área recibe la mercadería y la guarda?', ['Depósito (logística)', 'Ventas', 'Contabilidad', 'Recursos humanos'], 'Ventas toma pedidos de clientes; Contabilidad registra.'],
        ['¿Por qué las planillas sueltas por área traen problemas?', ['Porque cada área tiene su versión de los datos y no coinciden', 'Porque Excel es caro', 'Porque no se pueden imprimir', 'No traen problemas'], 'El dato se repite y se desactualiza.'],
        ['Si Compras pide mercadería, ¿qué otras áreas necesitan enterarse?', ['Depósito y Contabilidad', 'Solo Ventas', 'Ninguna', 'Solo Recursos humanos'], 'El depósito la recibe y Contabilidad la paga.'],
        ['¿Qué hace el área de Finanzas y contabilidad?', ['Paga, cobra y registra todo en los libros', 'Despacha mercadería', 'Elige qué productos vender', 'Atiende a los clientes en el local'], 'Es la que lleva la plata y los registros.'],
      ] },
    { t: 'Qué es un ERP y qué es SAP S/4HANA', body: [
      '<p>Un <b>ERP</b> (en inglés, <i>Enterprise Resource Planning</i>) es un sistema donde todas las áreas de la empresa trabajan sobre <b>los mismos datos</b>. Cuando el depósito registra que llegó mercadería, el stock sube para Ventas y Contabilidad ve la deuda con el proveedor, al instante y sin copiar nada.</p>',
      '<p><b>SAP</b> es una empresa alemana que hace el ERP más usado por empresas grandes y medianas. Su versión actual se llama <b>SAP S/4HANA</b>. “HANA” es la base de datos sobre la que funciona, muy rápida.</p>',
      '<p>S/4HANA se divide en <b>módulos</b>, uno por área. Los más comunes:</p><table><tr><th>Módulo</th><th>Área</th><th>Ejemplos de tareas</th></tr><tr><td>MM</td><td>Compras e inventario</td><td>Pedidos a proveedores, entradas al depósito</td></tr><tr><td>SD</td><td>Ventas y distribución</td><td>Pedidos de clientes, entregas, facturas de venta</td></tr><tr><td>FI</td><td>Finanzas</td><td>Asientos contables, pagos, cobros, impuestos</td></tr><tr><td>CO</td><td>Costos</td><td>Cuánto cuesta cada producto o área</td></tr></table>',
      '<p>En el trabajo vas a escuchar “trabajo en SAP MM” o “soy consultor SD”: se refiere a esos módulos. Los puestos de entrada más comunes son <b>usuario clave</b> (alguien del área que domina el sistema), <b>analista</b> y <b>consultor funcional jr.</b></p>'],
      quiz: [
        ['¿Qué ventaja central tiene un ERP?', ['Todas las áreas trabajan sobre los mismos datos', 'Reemplaza a los empleados', 'Solo sirve para contabilidad', 'Funciona sin internet'], 'Lo que hace un área impacta en las otras al instante.'],
        ['¿Qué módulo cubre compras e inventario?', ['MM', 'FI', 'SD', 'CO'], 'SD es ventas; FI es finanzas.'],
        ['¿Qué es HANA?', ['La base de datos sobre la que funciona S/4HANA', 'Un módulo de ventas', 'Una empresa competidora', 'Un tipo de factura'], 'Por eso el nombre S/4HANA.'],
        ['¿Qué es un usuario clave?', ['Alguien de un área que domina el sistema y ayuda a los demás', 'El dueño de SAP', 'Una contraseña', 'Un proveedor'], 'Es un puesto de entrada muy común.'],
      ] },
    { t: 'Cómo es la pantalla: SAP Fiori y SAP GUI', body: [
      '<p>A S/4HANA se entra de dos maneras, y en muchas empresas conviven:</p><ul><li><b>SAP Fiori</b>: se usa desde el navegador. La pantalla de inicio se llama <b>launchpad</b> y muestra <b>apps</b> como mosaicos: “Crear pedido de compra”, “Gestionar socios de negocio”.</li><li><b>SAP GUI</b>: el programa clásico. Cada pantalla se abre escribiendo un <b>código de transacción</b> en la caja de arriba a la izquierda, por ejemplo <code>ME21N</code> (crear pedido de compra) o <code>MIGO</code> (movimientos de mercancías).</li></ul>',
      '<p>Cosas que se repiten en cualquier pantalla:</p><ul><li>Los <b>campos obligatorios</b> están marcados (en Fiori, con un asterisco). Sin ellos no se puede guardar.</li><li>Junto a muchos campos hay una <b>ayuda de búsqueda</b> (en SAP GUI, la tecla <b>F4</b>) que lista los valores posibles, por ejemplo todos los proveedores.</li><li>Al guardar aparece un <b>mensaje</b> abajo: verde si salió bien, amarillo si es una advertencia y rojo si hay un error que hay que corregir.</li><li>Casi todo lo que se guarda recibe un <b>número de documento</b>, por ejemplo <code>4500001234</code> para un pedido de compra. Con ese número se lo vuelve a buscar.</li></ul>',
      '<p>En los tickets de flowDev vas a ver pantallas tipo Fiori con el código de transacción arriba, para que te acostumbres a los dos nombres.</p>'],
      quiz: [
        ['¿Qué es el launchpad de SAP Fiori?', ['La pantalla de inicio con las apps como mosaicos', 'Un módulo de ventas', 'Un tipo de proveedor', 'El cierre contable'], 'Desde ahí se abren las apps.'],
        ['En SAP GUI, ¿cómo se abre una pantalla?', ['Escribiendo su código de transacción, como ME21N', 'Mandando un email', 'Con un Excel', 'No se puede'], 'Cada pantalla tiene su código.'],
        ['¿Qué color tiene un mensaje de error al guardar?', ['Rojo', 'Verde', 'Azul', 'Amarillo'], 'Amarillo es advertencia; verde, éxito.'],
        ['¿Para qué sirve el número de documento?', ['Para volver a encontrar lo que se guardó', 'Para pagar menos impuestos', 'Para ingresar al sistema', 'Para elegir el idioma'], 'Por ejemplo, el número del pedido de compra.'],
      ] },
    { t: 'Datos maestros, documentos y estructura de la empresa', body: [
      '<p>En SAP hay dos tipos de información, y conviene distinguirlos desde el principio:</p><ul><li><b>Datos maestros</b>: lo que se carga una vez y se usa muchas veces. Por ejemplo, un proveedor con su CUIT y su dirección, un cliente o un material con su descripción.</li><li><b>Documentos</b> (o transacciones): cada hecho del día a día. Un pedido de compra, una entrada al depósito, una factura. Cada uno <b>usa</b> datos maestros.</li></ul>',
      '<p>Si el dato maestro está mal (por ejemplo, el CUIT de un proveedor), el error se repite en cada pedido y cada factura. Por eso muchas empresas tienen personas dedicadas solo a cargarlos y controlarlos.</p>',
      '<p>La <b>estructura organizativa</b> le cuenta a SAP cómo está armada la empresa. Casi todos los documentos te van a pedir alguno de estos datos:</p><table><tr><th>Dato</th><th>Qué representa</th><th>En Distribuidora Andina</th></tr><tr><td>Sociedad</td><td>La empresa legal que presenta balances</td><td>AR10 · Distribuidora Andina SA</td></tr><tr><td>Centro</td><td>Una planta o depósito físico</td><td>AR01 Rosario · AR02 Córdoba</td></tr><tr><td>Almacén</td><td>Un sector dentro del centro</td><td>0001 general · 0002 reventa</td></tr><tr><td>Organización de compras</td><td>Quién negocia con proveedores</td><td>AR10 · Compras Andina</td></tr><tr><td>Organización de ventas</td><td>Quién vende a clientes</td><td>AR10</td></tr></table>',
      '<p>No hace falta memorizarlos: en los tickets vas a elegirlos de una lista. Lo importante es entender qué significa cada uno para elegir bien.</p>'],
      quiz: [
        ['¿Cuál de estos es un dato maestro?', ['Un proveedor con su CUIT y dirección', 'Un pedido de compra', 'Una entrada al depósito', 'Una factura'], 'Los otros son documentos del día a día.'],
        ['¿Por qué importa tanto cargar bien un dato maestro?', ['Porque se usa en todos los documentos posteriores', 'Porque se borra solo', 'Porque solo lo ve Sistemas', 'No importa'], 'Un error en el maestro se repite en cada pedido.'],
        ['¿Qué es un centro en SAP?', ['Una planta o depósito físico', 'La empresa legal', 'Un cliente', 'Un tipo de impuesto'], 'La sociedad es la empresa legal.'],
        ['¿Qué es la sociedad?', ['La empresa legal que presenta balances', 'Un sector del depósito', 'Un proveedor', 'Un módulo'], 'Por ejemplo AR10 · Distribuidora Andina SA.'],
      ] },
    // ---------- Lo que piden los tickets ----------
    { t: 'Socios de negocio: proveedores y clientes', body: [
      '<p>En S/4HANA, proveedores y clientes se cargan como <b>socios de negocio</b> (en inglés <i>Business Partner</i>, transacción <code>BP</code>). Una misma empresa puede ser proveedora y clienta a la vez: se carga una sola vez y se le agregan <b>roles</b>.</p>',
      '<ul><li><code>FLVN01</code>: proveedor para <b>Compras</b> (permite hacerle pedidos).</li><li><code>FLVN00</code>: proveedor para <b>Finanzas</b> (permite pagarle).</li><li><code>FLCU01</code> y <code>FLCU00</code>: cliente para Ventas y para Finanzas.</li></ul>',
      '<p><b>Ejemplo resuelto.</b> Llega el formulario de alta de “Café Puerto SRL”, CUIT 30-70000000-1, que cobra a 60 días. Los pasos:</p><ol><li>Abrir la app “Gestionar socios de negocio” (o la transacción <code>BP</code>) y elegir <b>Crear organización</b>, porque es una empresa y no una persona.</li><li>Elegir la <b>agrupación</b> (Proveedor nacional) y el <b>rol</b> que necesitamos: FLVN01 si Compras le va a hacer pedidos.</li><li>Completar la razón social <b>tal como figura</b> en el formulario, el país y el CUIT con guiones.</li><li>Elegir la <b>condición de pago</b> acordada: Z060 (60 días).</li><li>Guardar y anotar el número de socio que asigna SAP.</li></ol>',
      '<p>Un consejo de trabajo real: antes de crear, buscá si ya existe (por CUIT o por nombre). Los proveedores duplicados son uno de los errores más comunes y más molestos de corregir.</p>'],
      quiz: [
        ['¿Cómo se llaman clientes y proveedores en S/4HANA?', ['Socios de negocio', 'Materiales', 'Centros', 'Asientos'], 'Se crean con la transacción BP.'],
        ['¿Qué rol se necesita para hacerle pedidos de compra a un proveedor?', ['FLVN01', 'FLCU01', 'FLCU00', 'Ninguno'], 'FLVN00 es para Finanzas.'],
        ['¿Qué conviene hacer antes de crear un proveedor nuevo?', ['Buscar si ya existe por CUIT o nombre', 'Crear dos por las dudas', 'Pedirle una factura', 'Nada'], 'Los duplicados traen problemas en pagos y reportes.'],
        ['Una empresa es proveedora y también clienta. ¿Cómo se carga?', ['Un solo socio de negocio con los dos roles', 'Dos socios distintos', 'No se puede', 'Solo como cliente'], 'Esa es la idea del socio de negocio.'],
      ] },
    { t: 'Materiales: qué se compra y qué se vende', body: [
      '<p>Un <b>material</b> es cualquier cosa que la empresa compra, guarda o vende: la yerba, el café, el aceite. Es un dato maestro, así que se carga una vez con su información y después se usa en pedidos, entradas y ventas.</p>',
      '<ul><li><b>Código</b>: en Distribuidora Andina, por ejemplo <code>MAT-101</code> (Yerba 1 kg).</li><li><b>Tipo de material</b>: dice para qué se usa. <code>HAWA</code> es mercadería de reventa (se compra y se vende sin transformar), <code>ROH</code> es materia prima y <code>FERT</code> es producto terminado.</li><li><b>Unidad de medida base</b>: en qué se cuenta el stock: unidades, kilos, cajas.</li><li><b>Grupo de artículos</b>: una clasificación para reportes, como “almacén” o “bebidas”.</li></ul>',
      '<p>El precio que se paga al proveedor no vive en el material: se negocia y se escribe en el <b>pedido de compra</b> (o en un acuerdo previo). Por eso en los tickets vas a cargar el precio en cada posición del pedido.</p>',
      '<p>Distribuidora Andina revende todo lo que compra, así que sus materiales son de tipo HAWA. Una fábrica de alfajores, en cambio, tendría harina como ROH y alfajores como FERT.</p>'],
      quiz: [
        ['¿Qué tipo de material es la mercadería de reventa?', ['HAWA', 'ROH', 'FERT', 'DIEN'], 'ROH es materia prima; FERT, producto terminado.'],
        ['¿Dónde se escribe el precio pagado al proveedor en los tickets?', ['En cada posición del pedido de compra', 'En el material', 'En el centro', 'En la sociedad'], 'El precio se negocia por compra.'],
        ['¿Qué indica la unidad de medida base?', ['En qué se cuenta el stock del material', 'El precio', 'El proveedor', 'El depósito'], 'Unidades, kilos, cajas…'],
        ['En una fábrica de alfajores, ¿qué es la harina?', ['Materia prima (ROH)', 'Producto terminado (FERT)', 'Mercadería de reventa (HAWA)', 'Un servicio'], 'Se transforma para hacer el producto.'],
      ] },
    { t: 'El pedido de compra, paso a paso', body: [
      '<p>El <b>pedido de compra</b> es el compromiso formal con el proveedor: qué le compramos, cuánto, a qué precio y dónde lo tiene que entregar. Se crea en la app “Crear pedido de compra” o con la transacción <code>ME21N</code>.</p>',
      '<p>Tiene dos partes:</p><ul><li><b>Cabecera</b>: lo que vale para todo el pedido. Clase de pedido (<code>NB</code> es el estándar), proveedor, sociedad, organización y grupo de compras.</li><li><b>Posiciones</b>: una línea por cada material, con cantidad, precio neto (sin IVA) y centro de entrega.</li></ul>',
      '<p><b>Ejemplo resuelto.</b> Compras necesita 200 paquetes de café (MAT-102) a $3.400 cada uno, entregados en Córdoba:</p><ol><li>Clase de pedido NB y proveedor Café Puerto SRL.</li><li>Sociedad AR10, organización de compras AR10 y el grupo de compras que corresponde a la mercadería (002 · reventa).</li><li>Posición 10: MAT-102, cantidad 200, precio 3.400, centro AR02.</li><li>Guardar: SAP muestra en verde “Pedido estándar creado con el número 4500001310”.</li></ol>',
      '<p>Errores típicos: cargar el precio <b>con IVA</b> (en el pedido va neto), equivocar el centro (la mercadería llega a otro depósito) o dejar posiciones vacías.</p>'],
      quiz: [
        ['¿Qué es el pedido de compra?', ['El compromiso formal con el proveedor de qué, cuánto y a qué precio se compra', 'La factura del proveedor', 'La entrada al depósito', 'Un dato maestro'], 'Es la base del resto del proceso.'],
        ['¿Qué va en la cabecera del pedido?', ['Clase de pedido, proveedor y datos organizativos', 'Cada material con su cantidad', 'El IVA de cada línea', 'Nada'], 'Las posiciones llevan los materiales.'],
        ['¿El precio de la posición va con o sin IVA?', ['Sin IVA (neto)', 'Con IVA', 'Da igual', 'No lleva precio'], 'El IVA se calcula en la factura.'],
        ['¿Qué clase de pedido es la estándar?', ['NB', 'OR', '101', 'ZZ'], 'OR es la clase estándar de pedido de cliente.'],
      ] },
    { t: 'Entrada de mercancías: lo que llegó de verdad', body: [
      '<p>Cuando el camión llega al depósito, alguien tiene que registrar lo que <b>realmente entró</b>. Eso es la <b>entrada de mercancías</b>, en la app “Registrar movimiento de mercancías” o la transacción <code>MIGO</code>.</p>',
      '<p>Cada movimiento tiene una <b>clase de movimiento</b>, un número que dice qué pasó. Los que más vas a ver:</p><table><tr><th>Clase</th><th>Qué registra</th></tr><tr><td>101</td><td>Entrada de mercancías por un pedido de compra</td></tr><tr><td>102</td><td>Anulación de una entrada 101 (se cargó por error)</td></tr><tr><td>122</td><td>Devolución al proveedor</td></tr><tr><td>601</td><td>Salida de mercancías por una venta</td></tr></table>',
      '<p><b>Ejemplo resuelto.</b> Se pidieron 200 paquetes de café y llegaron 180: 20 vinieron rotos y se rechazaron en la puerta. En MIGO se elige “Entrada de mercancías”, referencia “Pedido”, se escribe el número del pedido y SAP trae las posiciones. Se carga <b>180</b> en la posición, el almacén y la clase 101. Los 20 que faltan quedan pendientes en el pedido.</p>',
      '<p>Al guardar, el stock sube y, sin que nadie haga nada más, se genera un asiento contable. Eso es el ERP integrado funcionando.</p>'],
      quiz: [
        ['¿Qué clase de movimiento registra la entrada por un pedido de compra?', ['101', '201', '601', '311'], '601 es salida por venta.'],
        ['Llegaron 180 de 200 pedidos. ¿Qué se registra?', ['180, lo que entró de verdad', '200, lo pedido', '0 hasta que llegue todo', '220'], 'Se registra lo recibido físicamente.'],
        ['¿Qué clase de movimiento anula una entrada 101 cargada por error?', ['102', '122', '601', '101'], '122 es devolución al proveedor.'],
        ['¿Qué pasa automáticamente al guardar la entrada?', ['Sube el stock y se genera un asiento contable', 'Se paga al proveedor', 'Se borra el pedido', 'Nada'], 'Es la integración entre áreas.'],
      ] },
    { t: 'La factura del proveedor y la verificación de tres vías', body: [
      '<p>Después llega la factura del proveedor. Se registra en la app “Crear factura de proveedor” o la transacción <code>MIRO</code>, siempre <b>referida al pedido</b>, para que SAP pueda compararla.</p>',
      '<p>SAP hace la <b>verificación de tres vías</b>: compara el <b>pedido</b> (qué se acordó), la <b>entrada de mercancías</b> (qué llegó) y la <b>factura</b> (qué se cobra). Si la factura cobra más unidades de las que llegaron, o a otro precio, la <b>bloquea para pago</b> hasta que alguien lo revise.</p>',
      '<p><b>Cómo se calcula el importe con IVA, paso a paso.</b> Si llegaron 180 paquetes a $3.400:</p><ol><li>Neto: 180 × 3.400 = <b>612.000</b>.</li><li>IVA 21%: 612.000 × 0,21 = <b>128.520</b>.</li><li>Total (importe bruto): 612.000 + 128.520 = <b>740.520</b>. Es lo mismo que 612.000 × 1,21.</li></ol>',
      '<p>En la factura se carga ese <b>bruto</b>, la fecha y el número que figura en el papel (referencia), y el <b>indicador de impuesto</b> que corresponde, por ejemplo <code>C1</code> = IVA compras 21%. Con “calcular impuesto” marcado, SAP separa solo el IVA del neto.</p>'],
      quiz: [
        ['¿Qué compara la verificación de tres vías?', ['Pedido, entrada de mercancías y factura', 'Tres facturas', 'Tres proveedores', 'Tres sociedades'], 'Si no coinciden, la factura se bloquea.'],
        ['¿Con qué transacción se registra la factura del proveedor?', ['MIRO', 'MIGO', 'ME21N', 'VA01'], 'MIGO es para movimientos de mercancías.'],
        ['Neto 100.000 con IVA 21%. ¿Cuál es el bruto?', ['121.000', '100.000', '79.000', '121'], '100.000 × 1,21.'],
        ['¿Para qué sirve el indicador de impuesto?', ['Para que SAP calcule y registre el IVA', 'Para elegir el proveedor', 'Para crear el material', 'Para anular la factura'], 'Ejemplo: C1 = IVA compras 21%.'],
      ] },
    { t: 'Ventas: el pedido de cliente', body: [
      '<p>Del otro lado está Ventas. Cuando un cliente compra, se registra un <b>pedido de cliente</b> en la app “Crear pedido de cliente” o la transacción <code>VA01</code>.</p>',
      '<p>El pedido de cliente siempre pide el <b>área de ventas</b>, que son tres datos juntos:</p><ul><li><b>Organización de ventas</b>: quién vende (AR10).</li><li><b>Canal de distribución</b>: por dónde se vende. En Distribuidora Andina, 10 es mayorista, 20 minorista y 30 tienda web.</li><li><b>Sector</b>: la línea de productos (00 si la empresa no los separa).</li></ul>',
      '<p>Además lleva la <b>clase de pedido</b> (<code>OR</code> es la estándar), el cliente (llamado “solicitante”), una <b>referencia del cliente</b> (por ejemplo, el número de su orden o del mensaje donde pidió) y las posiciones con material y cantidad. El precio suele salir solo de la lista de precios.</p>',
      '<p>Al guardar, SAP controla si hay <b>stock</b> disponible y si el cliente no supera su <b>límite de crédito</b>. Si lo supera, el pedido queda bloqueado hasta que Finanzas lo libere. Después vienen la <b>entrega</b> (sale la mercadería, movimiento 601) y la <b>factura</b> al cliente.</p>'],
      quiz: [
        ['¿Qué forma el área de ventas?', ['Organización de ventas, canal de distribución y sector', 'Sociedad y centro', 'Cliente y material', 'Precio y cantidad'], 'Es obligatoria en el pedido.'],
        ['¿Qué clase de pedido de cliente es la estándar?', ['OR', 'NB', '101', 'ZZ'], 'NB es la clase estándar de pedido de compra.'],
        ['¿Qué pasa si el cliente supera su límite de crédito?', ['El pedido queda bloqueado hasta que Finanzas lo libere', 'Se borra', 'Se factura igual', 'Se manda al proveedor'], 'Lo controla Finanzas.'],
        ['¿Qué movimiento registra la salida de mercancías por venta?', ['601', '101', '561', '122'], 'Baja el stock y registra el costo.'],
      ] },
    { t: 'Contabilidad sin miedo: asientos e IVA', body: [
      '<p>No hace falta ser contador para trabajar con SAP, pero sí entender la idea básica. Todo hecho con dinero se registra en un <b>asiento</b>: una lista de cuentas con importes en el <b>debe</b> (columna izquierda) y en el <b>haber</b> (columna derecha). Las dos columnas siempre suman lo mismo.</p>',
      '<p>Una forma simple de leerlo: el debe muestra <b>a dónde fue</b> el valor y el haber <b>de dónde salió</b>. Cuando llega mercadería, el valor “fue” al stock; cuando llega la factura, “salió” de una deuda con el proveedor.</p>',
      '<p>Ejemplo, la factura de un proveedor por $121.000 con IVA:</p><table><tr><th>Cuenta</th><th>Debe</th><th>Haber</th></tr><tr><td>Mercadería recibida (cuenta puente GR/IR)</td><td>100.000</td><td></td></tr><tr><td>IVA crédito fiscal 21%</td><td>21.000</td><td></td></tr><tr><td>Proveedor (lo que le debemos)</td><td></td><td>121.000</td></tr></table>',
      '<p>La cuenta <b>GR/IR</b> es una cuenta puente: la entrada de mercancías la carga y la factura la cancela. Si queda con saldo, algo no cerró: llegó mercadería sin factura o factura sin mercadería. En S/4HANA todos los asientos quedan en una sola tabla, el <b>Universal Journal</b> (<code>ACDOCA</code>), que usan tanto Finanzas como Costos.</p>'],
      quiz: [
        ['En un asiento, ¿qué tiene que pasar con el debe y el haber?', ['Tienen que sumar lo mismo', 'El debe es siempre mayor', 'El haber es siempre cero', 'Nada en particular'], 'Es la regla de la partida doble.'],
        ['En la factura de un proveedor, ¿dónde va la deuda con el proveedor?', ['En el haber', 'En el debe', 'No se registra', 'En el centro'], 'Es lo que le debemos.'],
        ['¿Para qué sirve la cuenta GR/IR?', ['Es una cuenta puente entre la entrada de mercancías y la factura', 'Para pagar sueldos', 'Para ventas', 'Para guardar el stock'], 'Si queda con saldo, algo no cerró.'],
        ['Una factura neta de 50.000 con IVA 21%, ¿cuánto suma el total?', ['60.500', '50.000', '71.000', '10.500'], '50.000 × 1,21.'],
      ] },
    // ---------- Para la entrevista ----------
    { t: 'El proceso completo y cómo contarlo en una entrevista', body: [
      '<p>Todo lo que viste forma dos procesos que se preguntan en casi cualquier entrevista de SAP:</p><ul><li><b>Procure to Pay</b> (de la compra al pago): pedido de compra (<code>ME21N</code>) → entrada de mercancías (<code>MIGO</code>, 101) → factura del proveedor (<code>MIRO</code>) → pago.</li><li><b>Order to Cash</b> (del pedido al cobro): pedido de cliente (<code>VA01</code>) → entrega y salida de mercancías (601) → factura al cliente → cobro.</li></ul>',
      '<p>Errores comunes que conviene conocer (y que los tickets te hacen evitar): cargar precios con IVA en el pedido, registrar en la entrada lo pedido en vez de lo recibido, facturar sin referir al pedido, crear proveedores duplicados y equivocar el centro o el área de ventas.</p>',
      '<p><b>Cómo contarlo.</b> Usá la estructura situación → qué hiciste → resultado: “En un simulador de S/4HANA resolví el circuito de compras completo de una distribuidora: alta del proveedor, pedido con dos posiciones, entrada parcial porque llegó mercadería rota y la factura con IVA que pasó la verificación de tres vías.” Es concreto y muestra que entendés el porqué de cada paso.</p>',
      '<p>Siguiente paso recomendado: el proyecto final de esta plataforma y, si querés profundizar, los recorridos gratuitos de SAP Learning que están en la sección de cursos gratis.</p>'],
      quiz: [
        ['¿Cuál es el orden de Procure to Pay?', ['Pedido de compra → entrada de mercancías → factura → pago', 'Factura → pedido → pago → entrada', 'Pago → factura → pedido', 'Entrada → pago → pedido'], 'Es el circuito de compras.'],
        ['¿Qué proceso empieza con VA01?', ['Order to Cash', 'Procure to Pay', 'El cierre contable', 'La carga de materiales'], 'Es el circuito de ventas.'],
        ['¿Cuál de estos es un error común?', ['Cargar el precio con IVA en el pedido de compra', 'Referir la factura al pedido', 'Registrar lo que llegó de verdad', 'Buscar el proveedor antes de crearlo'], 'El pedido va con precio neto.'],
        ['¿Qué estructura conviene para contar tu experiencia en una entrevista?', ['Situación → qué hiciste → resultado', 'Solo nombrar transacciones', 'Decir que sabés todo', 'Leer el manual'], 'Muestra contexto, acción y resultado.'],
      ] },
  ],
  tickets: [
    { id: 'proveedor', read: [4], num: '4101', title: 'Alta del proveedor Molinos del Sur', from: 'Marina Ríos · Jefa de Compras', prio: 'Prioridad media', level: 'Inicial',
      desc: 'Empezamos a comprarle a un proveedor nuevo y no está en el sistema. Dalo de alta para que Compras pueda hacerle pedidos y Finanzas pagarle. Los datos están en el formulario de alta que mandó.',
      reqs: ['Agrupación <b>Proveedor nacional</b>, rol <code>FLVN01</code> (Compras).', 'Razón social <code>Molinos del Sur SA</code>, país AR.', 'CUIT <code>30-71234567-9</code>.', 'Condición de pago <code>Z030</code> (30 días).'],
      data: [{ name: 'formulario-alta.pdf (texto)', body: 'Razón social: Molinos del Sur SA\nCUIT: 30-71234567-9\nDomicilio: Av. Pellegrini 1500, Rosario, Santa Fe\nCondición de pago acordada: 30 días fecha factura' }],
      hints: ['FLVN01 es el rol de proveedor para Compras.', 'El CUIT va con guiones, tal como figura en el formulario.'],
      ws: { type: 'form', app: APP, screen: 'Gestionar socios de negocio · Crear organización', code: 'BP', fields: [
        { k: 'agr', label: 'Agrupación', type: 'select', opts: ['Cliente nacional', 'Proveedor nacional', 'Proveedor del exterior'] },
        { k: 'rol', label: 'Rol', type: 'select', opts: [['FLVN00', 'FLVN00 · Proveedor (Finanzas)'], ['FLVN01', 'FLVN01 · Proveedor (Compras)'], ['FLCU01', 'FLCU01 · Cliente (Ventas)']] },
        { k: 'nom', label: 'Nombre (razón social)', wide: true }, { k: 'pais', label: 'País', type: 'select', opts: [['AR', 'AR · Argentina'], ['UY', 'UY · Uruguay'], ['CL', 'CL · Chile']] },
        { k: 'cuit', label: 'Nº de identificación fiscal (CUIT)' }, { k: 'cp', label: 'Condición de pago', type: 'select', opts: [['Z000', 'Z000 · Contado'], ['Z030', 'Z030 · 30 días'], ['Z060', 'Z060 · 60 días']] } ] },
      checks: [
        { t: 'Proveedor nacional con rol de Compras', ok: all(eq('agr', 'Proveedor nacional'), eq('rol', 'FLVN01')) },
        { t: 'Razón social y país', ok: all(eq('nom', 'Molinos del Sur SA'), eq('pais', 'AR')) },
        { t: 'CUIT correcto', ok: eq('cuit', '30-71234567-9') },
        { t: 'Pago a 30 días', ok: eq('cp', 'Z030') },
      ],
      solve: { v: { agr: 'Proveedor nacional', rol: 'FLVN01', nom: 'Molinos del Sur SA', pais: 'AR', cuit: '30-71234567-9', cp: 'Z030' } } },
    { id: 'pedido-compra', read: [5, 6], num: '4102', title: 'Pedido de compra de yerba y azúcar', from: 'Marina Ríos · Jefa de Compras', prio: 'Prioridad alta', level: 'Inicial',
      desc: 'Nos quedamos sin stock en Rosario. Cargá el pedido a Molinos del Sur según la cotización que nos pasaron (precios netos, sin IVA).',
      reqs: ['Clase de pedido <code>NB</code> (estándar), proveedor <code>100245 · Molinos del Sur SA</code>.', 'Sociedad AR10, organización de compras AR10, grupo 001.', '500 unidades de <code>MAT-101</code> a $2.150 y 300 de <code>MAT-205</code> a $980, las dos para el centro AR01.'],
      data: [{ name: 'cotizacion-molinos.txt', body: 'MAT-101 Yerba 1 kg ........ $2.150 + IVA\nMAT-205 Azúcar 1 kg ........ $980 + IVA\nEntrega: depósito Rosario' }],
      hints: ['NB es la clase estándar de pedido de compra.', 'Cada material va en su propia posición.'],
      ws: { type: 'form', app: APP, screen: 'Crear pedido de compra', code: 'ME21N', fields: [
        { k: 'clase', label: 'Clase de pedido', type: 'select', opts: [['NB', 'NB · Pedido estándar'], ['UB', 'UB · Pedido de traslado'], ['FO', 'FO · Pedido marco']] },
        { k: 'prov', label: 'Proveedor', type: 'select', opts: [['100245', '100245 · Molinos del Sur SA'], ['100110', '100110 · Café Puerto SRL']] }, ...ORG ], grid: ITEMS },
      checks: [
        { t: 'Pedido estándar a Molinos del Sur', ok: all(eq('clase', 'NB'), eq('prov', '100245')) },
        { t: 'Datos organizativos', ok: all(eq('soc', 'AR10'), eq('orgc', 'AR10'), eq('gc', '001')) },
        { t: 'Yerba: 500 a $2.150 en AR01', ok: row({ mat: 'MAT-101', cant: 500, precio: 2150, centro: 'AR01' }) },
        { t: 'Azúcar: 300 a $980 en AR01', ok: row({ mat: 'MAT-205', cant: 300, precio: 980, centro: 'AR01' }) },
        { t: 'Solo esas dos posiciones', ok: rows(2) },
      ],
      solve: { v: { clase: 'NB', prov: '100245', soc: 'AR10', orgc: 'AR10', gc: '001' }, grid: [{ mat: 'MAT-101', cant: '500', precio: '2150', centro: 'AR01' }, { mat: 'MAT-205', cant: '300', precio: '980', centro: 'AR01' }] } },
    { id: 'migo', read: [7], num: '4103', title: 'Registrar la mercadería recibida', from: 'Javier Sosa · Encargado de depósito', prio: 'Prioridad alta', level: 'Intermedio',
      desc: 'Llegó el camión de Molinos del Sur por el pedido <code>4500001234</code>. Vino toda la yerba, pero de azúcar solo 250 bolsas: el resto llega la semana que viene. Registrá lo que entró.',
      reqs: ['Operación: Entrada de mercancías, referencia Pedido <code>4500001234</code>.', 'Clase de movimiento <code>101</code>.', 'Posición 10 (MAT-101): 500. Posición 20 (MAT-205): 250.', 'Almacén <code>0001</code> en las dos.'],
      hints: ['101 = entrada de mercancías por pedido.', 'Se registra lo que llegó físicamente, no lo pedido.'],
      ws: { type: 'form', app: APP, screen: 'Registrar movimiento de mercancías', code: 'MIGO', fields: [
        { k: 'op', label: 'Operación', type: 'select', opts: ['Entrada de mercancías', 'Salida de mercancías', 'Traslado'] },
        { k: 'ref', label: 'Documento de referencia', type: 'select', opts: ['Pedido', 'Entrega', 'Orden de fabricación'] },
        { k: 'ped', label: 'Nº de pedido' }, { k: 'cm', label: 'Clase de movimiento', type: 'select', opts: ['101', '102', '122', '201', '601'] } ],
        grid: { label: 'Posiciones recibidas', cols: [{ k: 'pos', label: 'Posición', type: 'select', opts: ['10', '20'] }, { k: 'mat', label: 'Material', type: 'select', opts: ['MAT-101', 'MAT-205'] }, { k: 'cant', label: 'Cantidad recibida', type: 'number' }, { k: 'alm', label: 'Almacén', type: 'select', opts: ['0001', '0002'] }], start: [{ pos: '10', mat: 'MAT-101', cant: '', alm: '' }, { pos: '20', mat: 'MAT-205', cant: '', alm: '' }] } },
      checks: [
        { t: 'Entrada contra el pedido', ok: all(eq('op', 'Entrada de mercancías'), eq('ref', 'Pedido'), eq('ped', '4500001234')) },
        { t: 'Movimiento 101', ok: eq('cm', '101'), why: '102 es la anulación; 122 es la devolución al proveedor.' },
        { t: 'Yerba: 500 al almacén 0001', ok: row({ pos: '10', mat: 'MAT-101', cant: 500, alm: '0001' }) },
        { t: 'Azúcar: solo lo recibido (250)', ok: row({ pos: '20', mat: 'MAT-205', cant: 250, alm: '0001' }) },
      ],
      solve: { v: { op: 'Entrada de mercancías', ref: 'Pedido', ped: '4500001234', cm: '101' }, grid: [{ pos: '10', mat: 'MAT-101', cant: '500', alm: '0001' }, { pos: '20', mat: 'MAT-205', cant: '250', alm: '0001' }] } },
    { id: 'miro', read: [8, 10], num: '4104', title: 'Cargar la factura del proveedor', from: 'Laura Gómez · Analista de Finanzas', prio: 'Prioridad media', level: 'Intermedio',
      desc: 'Llegó la factura A de Molinos del Sur por lo que ya recibimos (500 de yerba y 250 de azúcar). Registrala para que entre en el próximo pago. Ojo: la factura incluye IVA 21%.',
      reqs: ['Fecha de factura 25/11/2026, referencia <code>0003-00001587</code>.', 'Pedido <code>4500001234</code>.', 'Importe bruto con IVA calculado sobre lo recibido.', 'Indicador de impuesto <code>C1</code> (IVA compras 21%).'],
      data: [{ name: 'factura-0003-00001587.txt', body: 'Molinos del Sur SA · Factura A 0003-00001587 · 25/11/2026\n500 x MAT-101 x $2.150 = $1.075.000\n250 x MAT-205 x $980   = $245.000\nNeto gravado: $1.320.000\nIVA 21%: $277.200\nTotal: $1.597.200' }],
      hints: ['El importe va con IVA: neto × 1,21.', 'Neto = 500 × 2.150 + 250 × 980.'],
      ws: { type: 'form', app: APP, screen: 'Crear factura de proveedor', code: 'MIRO', fields: [
        { k: 'fecha', label: 'Fecha de factura', type: 'date' }, { k: 'ref', label: 'Referencia' }, { k: 'ped', label: 'Pedido de compra' },
        { k: 'imp', label: 'Importe bruto (ARS)', type: 'number', help: 'Total de la factura con impuestos' },
        { k: 'ind', label: 'Indicador de impuesto', type: 'select', opts: [['C0', 'C0 · Exento'], ['C1', 'C1 · IVA compras 21%'], ['C2', 'C2 · IVA compras 10,5%']] },
        { k: 'calc', label: 'Calcular impuesto', type: 'select', opts: ['Sí', 'No'] } ] },
      checks: [
        { t: 'Fecha y referencia de la factura', ok: all(eq('fecha', '2026-11-25'), eq('ref', '0003-00001587')) },
        { t: 'Contra el pedido correcto', ok: eq('ped', '4500001234') },
        { t: 'Importe bruto 1.597.200', ok: numEq('imp', 1597200), why: 'Neto 1.320.000 + IVA 277.200.' },
        { t: 'IVA 21% calculado por SAP', ok: all(eq('ind', 'C1'), eq('calc', 'Sí')) },
      ],
      solve: { v: { fecha: '2026-11-25', ref: '0003-00001587', ped: '4500001234', imp: '1597200', ind: 'C1', calc: 'Sí' } } },
    { id: 'pedido-venta', read: [9], num: '4105', title: 'Pedido de un cliente mayorista', from: 'Pablo Ibarra · Ejecutivo de ventas', prio: 'Prioridad alta', level: 'Avanzado',
      desc: 'Almacén Sur nos pidió por WhatsApp para el lunes. Cargá el pedido de cliente por el canal mayorista. Los precios salen de la lista, no hace falta escribirlos.',
      reqs: ['Clase <code>OR</code>, cliente <code>200310 · Almacén Sur</code>.', 'Área de ventas: organización AR10, canal <code>10</code> (mayorista), sector <code>00</code>.', 'Referencia del cliente: <code>WA-2611</code>.', '120 de <code>MAT-101</code> y 60 de <code>MAT-310</code>.'],
      hints: ['El área de ventas son tres datos: organización, canal y sector.'],
      ws: { type: 'form', app: APP, screen: 'Crear pedido de cliente', code: 'VA01', fields: [
        { k: 'clase', label: 'Clase de pedido', type: 'select', opts: [['OR', 'OR · Pedido estándar'], ['RE', 'RE · Devolución'], ['CR', 'CR · Nota de crédito']] },
        { k: 'cli', label: 'Solicitante', type: 'select', opts: [['200310', '200310 · Almacén Sur'], ['200455', '200455 · Kiosco Norte']] },
        { k: 'ov', label: 'Organización de ventas', type: 'select', opts: ['AR10', 'AR20'] },
        { k: 'can', label: 'Canal de distribución', type: 'select', opts: [['10', '10 · Mayorista'], ['20', '20 · Minorista'], ['30', '30 · Tienda web']] },
        { k: 'sec', label: 'Sector', type: 'select', opts: ['00', '01'] }, { k: 'refc', label: 'Referencia del cliente' } ],
        grid: { label: 'Posiciones', cols: [{ k: 'mat', label: 'Material', type: 'select', opts: ['MAT-101', 'MAT-102', 'MAT-205', 'MAT-310'] }, { k: 'cant', label: 'Cantidad', type: 'number' }], start: [{ mat: '', cant: '' }] } },
      checks: [
        { t: 'Pedido estándar para Almacén Sur', ok: all(eq('clase', 'OR'), eq('cli', '200310')) },
        { t: 'Área de ventas mayorista', ok: all(eq('ov', 'AR10'), eq('can', '10'), eq('sec', '00')) },
        { t: 'Referencia del cliente', ok: eq('refc', 'WA-2611') },
        { t: 'Posiciones pedidas', ok: all(row({ mat: 'MAT-101', cant: 120 }), row({ mat: 'MAT-310', cant: 60 }), rows(2)) },
      ],
      solve: { v: { clase: 'OR', cli: '200310', ov: 'AR10', can: '10', sec: '00', refc: 'WA-2611' }, grid: [{ mat: 'MAT-101', cant: '120' }, { mat: 'MAT-310', cant: '60' }] } },
  ],
  final: {
    num: '4190', company: 'Distribuidora Andina', from: 'Laura Gómez · Analista de Finanzas', title: 'Compra de café para la temporada',
    certTitle: 'Proyecto final de SAP S/4HANA: proceso de compras completo (Procure to Pay)',
    brief: '“Cerramos con Café Puerto la compra de temporada. Necesito todo el circuito en el sistema: el pedido, lo que realmente entre al depósito de Córdoba y la factura, que tiene que coincidir con lo recibido para que pase la verificación.”',
    why: 'Es el proceso Procure to Pay completo, el más pedido en entrevistas de analista de compras, contable o consultor MM. Podés contarlo como “registré el circuito pedido → entrada de mercancías → factura con verificación de tres vías en S/4HANA”.',
    parts: [
      { read: [6], title: 'Pedido de compra', structure: 'ME21N: clase NB, proveedor, datos organizativos y posiciones', from: 'Marina Ríos · Jefa de Compras',
        desc: 'Pedido a Café Puerto SRL (100110) para el depósito de Córdoba, grupo de mercadería de reventa.',
        reqs: ['Clase NB, proveedor 100110.', 'Sociedad AR10, org. de compras AR10, grupo <code>002</code>.', '800 de <code>MAT-102</code> a $3.400 en el centro <code>AR02</code>.'],
        why: 'El pedido es el compromiso con el proveedor y la base de la verificación.',
        ws: { type: 'form', app: APP, screen: 'Crear pedido de compra', code: 'ME21N', fields: [
          { k: 'clase', label: 'Clase de pedido', type: 'select', opts: [['NB', 'NB · Pedido estándar'], ['UB', 'UB · Pedido de traslado']] },
          { k: 'prov', label: 'Proveedor', type: 'select', opts: [['100245', '100245 · Molinos del Sur SA'], ['100110', '100110 · Café Puerto SRL']] }, ...ORG ], grid: ITEMS },
        checks: [
          { t: 'NB a Café Puerto', ok: all(eq('clase', 'NB'), eq('prov', '100110')) },
          { t: 'Organización y grupo de reventa', ok: all(eq('soc', 'AR10'), eq('orgc', 'AR10'), eq('gc', '002')) },
          { t: 'Café: 800 a $3.400 en AR02', ok: all(row({ mat: 'MAT-102', cant: 800, precio: 3400, centro: 'AR02' }), rows(1)) } ],
        solve: { v: { clase: 'NB', prov: '100110', soc: 'AR10', orgc: 'AR10', gc: '002' }, grid: [{ mat: 'MAT-102', cant: '800', precio: '3400', centro: 'AR02' }] } },
      { read: [7], title: 'Entrada de mercancías', structure: 'MIGO: entrada contra pedido, 101, cantidad real', from: 'Javier Sosa · Encargado de depósito',
        desc: 'El pedido quedó como <code>4500001300</code>. Llegaron 760 paquetes en buen estado: 40 vinieron rotos y se rechazaron en la puerta (no se registran).',
        reqs: ['Entrada de mercancías contra el pedido 4500001300.', 'Movimiento 101.', 'Posición 10 (MAT-102): solo lo aceptado, almacén 0002.'],
        why: 'El stock y la cuenta GR/IR tienen que reflejar lo que entró de verdad.',
        ws: { type: 'form', app: APP, screen: 'Registrar movimiento de mercancías', code: 'MIGO', fields: [
          { k: 'op', label: 'Operación', type: 'select', opts: ['Entrada de mercancías', 'Salida de mercancías', 'Traslado'] }, { k: 'ref', label: 'Documento de referencia', type: 'select', opts: ['Pedido', 'Entrega'] },
          { k: 'ped', label: 'Nº de pedido' }, { k: 'cm', label: 'Clase de movimiento', type: 'select', opts: ['101', '102', '122', '201'] } ],
          grid: { label: 'Posiciones recibidas', cols: [{ k: 'pos', label: 'Posición', type: 'select', opts: ['10'] }, { k: 'mat', label: 'Material', type: 'select', opts: ['MAT-102'] }, { k: 'cant', label: 'Cantidad recibida', type: 'number' }, { k: 'alm', label: 'Almacén', type: 'select', opts: ['0001', '0002'] }], start: [{ pos: '10', mat: 'MAT-102', cant: '', alm: '' }] } },
        checks: [
          { t: 'Entrada contra el pedido 4500001300', ok: all(eq('op', 'Entrada de mercancías'), eq('ref', 'Pedido'), eq('ped', '4500001300')) },
          { t: 'Movimiento 101', ok: eq('cm', '101') },
          { t: 'Solo lo aceptado: 760 en 0002', ok: row({ pos: '10', cant: 760, alm: '0002' }) } ],
        solve: { v: { op: 'Entrada de mercancías', ref: 'Pedido', ped: '4500001300', cm: '101' }, grid: [{ pos: '10', mat: 'MAT-102', cant: '760', alm: '0002' }] } },
      { read: [8], title: 'Factura del proveedor', structure: 'MIRO: referencia, pedido, bruto con IVA sobre lo recibido', from: 'Laura Gómez · Analista de Finanzas',
        desc: 'Café Puerto facturó solo lo recibido. Registrala para que no quede bloqueada por diferencias.',
        reqs: ['Fecha 27/11/2026, referencia <code>0001-00004410</code>.', 'Pedido 4500001300.', 'Bruto = 760 × 3.400 × 1,21.', 'Indicador C1 con cálculo de impuesto.'],
        data: [{ name: 'factura-0001-00004410.txt', body: 'Café Puerto SRL · Factura A 0001-00004410 · 27/11/2026\n760 x MAT-102 x $3.400 = $2.584.000\nIVA 21%: $542.640\nTotal: $3.126.640' }],
        why: 'Si la factura coincide con pedido y entrada, pasa la verificación de tres vías y se puede pagar.',
        ws: { type: 'form', app: APP, screen: 'Crear factura de proveedor', code: 'MIRO', fields: [
          { k: 'fecha', label: 'Fecha de factura', type: 'date' }, { k: 'ref', label: 'Referencia' }, { k: 'ped', label: 'Pedido de compra' },
          { k: 'imp', label: 'Importe bruto (ARS)', type: 'number' }, { k: 'ind', label: 'Indicador de impuesto', type: 'select', opts: [['C0', 'C0 · Exento'], ['C1', 'C1 · IVA compras 21%'], ['C2', 'C2 · IVA compras 10,5%']] },
          { k: 'calc', label: 'Calcular impuesto', type: 'select', opts: ['Sí', 'No'] } ] },
        checks: [
          { t: 'Fecha y referencia', ok: all(eq('fecha', '2026-11-27'), eq('ref', '0001-00004410')) },
          { t: 'Pedido 4500001300', ok: eq('ped', '4500001300') },
          { t: 'Bruto 3.126.640 (coincide con lo recibido)', ok: numEq('imp', 3126640) },
          { t: 'IVA 21% calculado', ok: all(eq('ind', 'C1'), eq('calc', 'Sí')) } ],
        solve: { v: { fecha: '2026-11-27', ref: '0001-00004410', ped: '4500001300', imp: '3126640', ind: 'C1', calc: 'Sí' } } },
    ],
  },
};
})();
