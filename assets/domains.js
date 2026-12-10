window.LAB_DOMAINS = [
  {
    "id": "A01",
    "title": "Broken Access Control",
    "es": "Control de acceso roto",
    "scenario": "Una persona autenticada consulta /api/orders/1042 cambiando el ID y obtiene el pedido de otra cuenta.",
    "endpoint": "GET /api/orders/1042",
    "focus": "Buscar una consulta por ID sin comprobar propietario o tenant.",
    "bad": "Vulnerable: return Ok(await db.Orders.FindAsync(id));",
    "fix": "Mitigación: filtrar por ID y por el principal autenticado en la misma consulta.",
    "dast": "GET /api/orders/1042 como Carlos y luego como Ana; comparar datos y códigos 200/404.",
    "request": "GET /api/orders/1042",
    "weak": "Consulta solo por ID; cualquier usuario autenticado podría leerlo.",
    "strong": "await db.Orders.Where(o => o.Id == id && o.OwnerId == user.Id).Select(o => OrderDto.From(o)).SingleOrDefaultAsync()",
    "refs": "OWASP A01; ASVS V8 Authorization.",
    "n": 1,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Vista: el control de acceso solo está en el cliente\nif (order.ownerId === currentUser.id) showOrderDetails(order);",
    "backendBad": "// API: obtiene el pedido sin comprobar propietario\nconst order = await db.orders.findById(req.params.id);\nres.json(order);",
    "uiTitle": "Portal de pedidos",
    "uiLabel": "ID del pedido",
    "uiValue": "1042",
    "uiHelp": "Cambia el ID y observa qué datos devuelve el servidor.",
    "requestTemplate": "GET /api/orders/{value}",
    "apiStatus": "200 OK",
    "apiBody": "{\"id\":\"{value}\",\"owner\":\"Ana\",\"total\":184.50,\"observacion\":\"pedido de otra cuenta\"}"
  },
  {
    "id": "A02",
    "title": "Security Misconfiguration",
    "es": "Configuración de seguridad incorrecta",
    "scenario": "La API de reportes expone stack traces y permite CORS desde cualquier origen.",
    "endpoint": "GET /api/reports/summary",
    "focus": "Inspeccionar CORS, cabeceras, errores y configuración por entorno.",
    "bad": "Vulnerable: app.UseCors(x => x.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());",
    "fix": "Mitigación: lista de orígenes explícita, errores genéricos y configuración segura.",
    "dast": "Solicitar OPTIONS con Origin externo; provocar error controlado y observar respuesta.",
    "request": "OPTIONS /api/reports/summary",
    "weak": "CORS abierto permite leer respuestas desde cualquier sitio web.",
    "strong": "services.AddCors(o => o.AddPolicy(\"web\", p => p.WithOrigins(\"https://portal.example.edu\").WithMethods(\"GET\").WithHeaders(\"Authorization\")));",
    "refs": "OWASP A02; ASVS V13 Configuration.",
    "n": 2,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Interfaz: muestra el detalle interno del error\ncatch (error) { errorPanel.textContent = error.stack; }",
    "backendBad": "// API: CORS abierto y errores detallados\napp.use(cors({ origin: '*' }));\napp.use(devExceptionPage());",
    "uiTitle": "Panel de reportes",
    "uiLabel": "Origin del navegador",
    "uiValue": "https://sitio-externo.example",
    "uiHelp": "Simula una solicitud preflight OPTIONS desde un origen externo.",
    "requestTemplate": "OPTIONS /api/reports/summary\\nOrigin: {value}",
    "apiStatus": "200 OK",
    "apiBody": "{\"access-control-allow-origin\":\"*\",\"error\":\"SqlException at ReportsController.cs:42\",\"riesgo\":\"origen externo permitido y detalle interno expuesto\"}"
  },
  {
    "id": "A03",
    "title": "Software Supply Chain Failures",
    "es": "Fallos en la cadena de suministro de software",
    "scenario": "Una dependencia vulnerable entra en producción sin revisión, inventario ni actualización.",
    "endpoint": "GET /api/catalog",
    "focus": "Revisar manifiestos, versiones, lockfile, SBOM y proceso de CI.",
    "bad": "Vulnerable: \"legacy-parser\": \"*\"",
    "fix": "Mitigación: versión fijada, lockfile verificado, análisis de dependencias y procedencia.",
    "dast": "Inspeccionar package.json/lock y artefactos; verificar si CI alerta por dependencia obsoleta.",
    "request": "GET /api/catalog",
    "weak": "El wildcard puede resolver versiones distintas y no demuestra origen ni revisión.",
    "strong": "\"legacy-parser\": \"4.2.1\" // versión revisada; mantener lockfile y escaneo CI/SBOM",
    "refs": "OWASP A03; ASVS V1 Architecture y V15 Secure Coding.",
    "n": 3,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: dependencia sin versión controlada\n// package.json: { \"legacy-parser\": \"*\" }",
    "backendBad": "// Build: descarga cualquier versión sin verificar procedencia\nexec('npm install legacy-parser@latest');\n// No verifica lockfile, firma ni procedencia.",
    "uiTitle": "Catálogo del laboratorio",
    "uiLabel": "Paquete consultado",
    "uiValue": "legacy-parser",
    "uiHelp": "Consulta la dependencia e identifica qué evidencia falta.",
    "requestTemplate": "GET /api/catalog?package={value}",
    "apiStatus": "200 OK",
    "apiBody": "{\"package\":\"{value}\",\"resolvedVersion\":\"latest\",\"lockfile\":null,\"sbom\":null,\"sourceVerified\":false}"
  },
  {
    "id": "A04",
    "title": "Cryptographic Failures",
    "es": "Fallos criptográficos",
    "scenario": "El perfil devuelve el número completo de tarjeta y guarda credenciales en texto plano.",
    "endpoint": "GET /api/profile",
    "focus": "Trazar datos sensibles desde entrada hasta almacenamiento y respuesta.",
    "bad": "Vulnerable: return Ok(new { user.CardNumber, user.Password });",
    "fix": "Mitigación: no retornar secretos, minimizar datos y usar cifrado/gestión de claves adecuados.",
    "dast": "Con usuario de laboratorio, solicitar perfil y comprobar exposición; nunca usar datos reales.",
    "request": "GET /api/profile",
    "weak": "Ocultar parcialmente un dato en pantalla no protege la copia almacenada ni los logs.",
    "strong": "return Ok(new ProfileDto(user.Id, user.DisplayName, Mask(user.CardLast4)));",
    "refs": "OWASP A04; ASVS V11 Cryptography, V12 Communications y V14 Data Protection.",
    "n": 4,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: persiste datos de pago y token\nlocalStorage.setItem('card', cardNumber);\nlocalStorage.setItem('token', accessToken);",
    "backendBad": "// API: devuelve información sensible del perfil\nres.json({ cardNumber: user.cardNumber, password: user.password });",
    "uiTitle": "Mi perfil",
    "uiLabel": "Cuenta de laboratorio",
    "uiValue": "carlos.demo",
    "uiHelp": "Carga el perfil de prueba y revisa si minimiza los datos sensibles.",
    "requestTemplate": "GET /api/profile\\nX-Lab-Account: {value}",
    "apiStatus": "200 OK",
    "apiBody": "{\"account\":\"{value}\",\"cardNumber\":\"4111111111111111\",\"password\":\"demo-plain-text\",\"accessToken\":\"visible\"}"
  },
  {
    "id": "A05",
    "title": "Injection",
    "es": "Inyección",
    "scenario": "El filtro de catálogo concatena el parámetro de búsqueda en una consulta SQL.",
    "endpoint": "GET /api/products?search=...",
    "focus": "Buscar concatenación de strings para SQL, NoSQL, shell o plantillas.",
    "bad": "Vulnerable: SQL concatenado con la entrada q en la cláusula LIKE",
    "fix": "Mitigación: consultas parametrizadas y validación contextual.",
    "dast": "Enviar comilla y texto de prueba inocuo; observar errores o cambios de resultados sin extraer datos.",
    "request": "GET /api/products?search=test%27",
    "weak": "La entrada cambia la estructura SQL en lugar de ser tratada como dato.",
    "strong": "cmd.Parameters.Add(new SqlParameter(\"@q\", \"%\" + q + \"%\"));",
    "refs": "OWASP A05; ASVS V5 Validation, Sanitization and Encoding.",
    "n": 5,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: inserta búsqueda como HTML sin codificar\nresults.innerHTML = `<p>${searchBox.value}</p>`;",
    "backendBad": "// API: concatena entrada en SQL\nconst sql = `SELECT * FROM Products WHERE Name LIKE '%${req.query.search}%'`;\nconst rows = await db.query(sql);",
    "uiTitle": "Búsqueda de productos",
    "uiLabel": "Término de búsqueda",
    "uiValue": "test'",
    "uiHelp": "Usa una comilla de prueba y observa el resultado o error.",
    "requestTemplate": "GET /api/products?search={value}",
    "apiStatus": "500 Internal Server Error",
    "apiBody": "{\"error\":\"SQL syntax error near test\",\"query\":\"SELECT ... LIKE %test%\",\"stack\":\"ProductsController.js:27\"}"
  },
  {
    "id": "A06",
    "title": "Insecure Design",
    "es": "Diseño inseguro",
    "scenario": "El cupón puede aplicarse varias veces en una carrera porque no existe una regla atómica de un uso por cuenta.",
    "endpoint": "POST /api/checkout",
    "focus": "Identificar abuso de lógica de negocio, límites y estados; requiere modelar amenazas.",
    "bad": "Vulnerable: if (coupon.Active) total -= coupon.Amount; await SaveAsync(order);",
    "fix": "Mitigación: regla de negocio del lado servidor, transacción y restricción única.",
    "dast": "Repetir el flujo con cupón de prueba y requests concurrentes; verificar solo un descuento.",
    "request": "POST /api/checkout",
    "weak": "Validar solo que el cupón esté activo no evita repetición o concurrencia.",
    "strong": "await tx.ExecuteAsync(\"UPDATE Coupons SET UsedBy=@u WHERE Id=@id AND UsedBy IS NULL\"); // confirmar filas afectadas",
    "refs": "OWASP A06; ASVS V1 Architecture y V2 Validation and Business Logic.",
    "n": 6,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: calcula el precio final y lo trata como confiable\nconst total = price - couponDiscount;\nfetch('/api/checkout', { body: JSON.stringify({ total }) });",
    "backendBad": "// API: acepta total del cliente y no bloquea uso concurrente\nif (coupon.active) order.total = req.body.total;\nawait save(order);",
    "uiTitle": "Finalizar compra",
    "uiLabel": "Código de cupón",
    "uiValue": "PROMO-ONCE",
    "uiHelp": "Envía dos veces el cupón y compara el descuento aplicado.",
    "requestTemplate": "POST /api/checkout\\nContent-Type: application/json\\n\\n{\"coupon\":\"{value}\",\"total\":1.00}",
    "apiStatus": "200 OK",
    "apiBody": "{\"order\":\"demo-501\",\"discountApplied\":true,\"couponUses\":2,\"total\":\"1.00\",\"risk\":\"descuento duplicado; total decidido por el cliente\"}"
  },
  {
    "id": "A07",
    "title": "Authentication Failures",
    "es": "Fallos de autenticación",
    "scenario": "El endpoint de inicio de sesión permite intentos ilimitados y tokens sin expiración.",
    "endpoint": "POST /api/auth/login",
    "focus": "Revisar validación de credenciales, límites, MFA, sesión y ciclo de tokens.",
    "bad": "Vulnerable: return Jwt(userId, expires: DateTimeOffset.MaxValue);",
    "fix": "Mitigación: controles contra abuso, expiración, revocación y almacenamiento seguro.",
    "dast": "Hacer pocos intentos con usuario ficticio; comprobar limitación y expiración de token.",
    "request": "POST /api/auth/login",
    "weak": "Un token de larga vida aumenta el impacto si se roba; no protege contra fuerza bruta.",
    "strong": "ApplyRateLimitByAccountAndIp(); return IssueShortLivedToken(userId, expiresIn: TimeSpan.FromMinutes(10));",
    "refs": "OWASP A07; ASVS V6 Authentication, V7 Sessions, V9 Tokens.",
    "n": 7,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: conserva el token en localStorage\nlocalStorage.setItem('accessToken', token);\n// Sin control de intentos en la interfaz.",
    "backendBad": "// API: token de vida indefinida y login sin límite\nreturn sign({ sub: user.id }, JWT_SECRET, { expiresIn: '3650d' });",
    "uiTitle": "Acceso al portal",
    "uiLabel": "Usuario de prueba",
    "uiValue": "alumno.demo",
    "uiHelp": "Usa la cuenta ficticia; revisa expiración y límites de intentos.",
    "requestTemplate": "POST /api/auth/login\\nContent-Type: application/json\\n\\n{\"username\":\"{value}\",\"password\":\"DEMO_ONLY\"}",
    "apiStatus": "200 OK",
    "apiBody": "{\"access_token\":\"eyJ...demo\",\"expires_in\":315360000,\"attemptLimit\":null,\"risk\":\"sesión de larga duración\"}"
  },
  {
    "id": "A08",
    "title": "Software or Data Integrity Failures",
    "es": "Fallos de integridad de software o datos",
    "scenario": "La API confía en un campo role enviado por el cliente y acepta webhooks sin verificar firma.",
    "endpoint": "POST /api/webhooks/payment",
    "focus": "Rastrear confianza en datos, firma, origen, deserialización y actualización.",
    "bad": "Vulnerable: if (body.role == \"admin\") user.IsAdmin = true;",
    "fix": "Mitigación: autoridad del servidor, firma verificable, anti-replay y validación del esquema.",
    "dast": "Enviar evento de prueba sin firma y repetir el mismo identificador; debe rechazarse.",
    "request": "POST /api/webhooks/payment",
    "weak": "La estructura del JSON no prueba que el emisor sea confiable.",
    "strong": "VerifyHmac(rawBody, signature, secret) && !await AlreadyProcessed(eventId);",
    "refs": "OWASP A08; ASVS V10 OAuth/OIDC y V15 Secure Coding.",
    "n": 8,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: cliente envía un rol definido por el usuario\nfetch('/api/profile/role', { method: 'POST', body: JSON.stringify({ role: form.role }) });",
    "backendBad": "// Webhook: procesa evento sin validar firma ni repetición\nconst event = req.body;\nawait applyPayment(event);",
    "uiTitle": "Recepción de evento de pago",
    "uiLabel": "ID del evento webhook",
    "uiValue": "evt-demo-1001",
    "uiHelp": "Envía el evento sin firma y evalúa si el backend lo acepta.",
    "requestTemplate": "POST /api/webhooks/payment\\nContent-Type: application/json\\n\\n{\"eventId\":\"{value}\",\"signature\":\"\"}",
    "apiStatus": "200 OK",
    "apiBody": "{\"accepted\":true,\"signatureVerified\":false,\"duplicateCheck\":false,\"paymentState\":\"paid\"}"
  },
  {
    "id": "A09",
    "title": "Security Logging and Alerting Failures",
    "es": "Fallos de registro y alerta",
    "scenario": "Los intentos de acceso denegado no generan evento y los errores registran tokens.",
    "endpoint": "POST /api/auth/login",
    "focus": "Comprobar eventos de seguridad, campos sensibles, correlación y alertas.",
    "bad": "Vulnerable: logger.LogError($\"Login failed token={token}\");",
    "fix": "Mitigación: eventos estructurados, redacción de secretos, alertas y retención.",
    "dast": "Provocar una denegación de prueba y revisar logs del laboratorio; no deben incluir secretos.",
    "request": "POST /api/auth/login",
    "weak": "Registrar el fallo sirve, pero el token expuesto crea otro riesgo.",
    "strong": "logger.LogWarning(\"LoginFailure {AccountHash} {RequestId}\", Hash(account), requestId);",
    "refs": "OWASP A09; ASVS V16 Security Logging and Error Handling.",
    "n": 9,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: oculta el fallo sin señal de diagnóstico\nfetch('/api/auth/login', options).catch(() => showMessage('Intenta de nuevo'));",
    "backendBad": "// API: registra token y contraseña en texto claro\nlogger.error(`Login failed token=${token} password=${password}`);\n// Sin alerta ante fallos repetidos.",
    "uiTitle": "Inicio de sesión de laboratorio",
    "uiLabel": "Usuario de prueba",
    "uiValue": "alumno.demo",
    "uiHelp": "Genera un intento fallido y revisa el evento seguro esperado.",
    "requestTemplate": "POST /api/auth/login\\nContent-Type: application/json\\n\\n{\"username\":\"{value}\",\"password\":\"DEMO_ONLY\"}",
    "apiStatus": "401 Unauthorized",
    "apiBody": "{\"error\":\"Credenciales inválidas\",\"requestId\":\"lab-7f2a\",\"securityEvent\":\"LoginFailure\",\"secretLogged\":true,\"alertTriggered\":false}"
  },
  {
    "id": "A10",
    "title": "Mishandling of Exceptional Conditions",
    "es": "Manejo incorrecto de condiciones excepcionales",
    "scenario": "Un fallo de pago deja la orden marcada como pagada o expone excepciones internas.",
    "endpoint": "POST /api/payments",
    "focus": "Revisar errores parciales, rollback, idempotencia, timeouts y mensajes externos.",
    "bad": "Vulnerable: catch(Exception e) { order.Paid=true; return Ok(e.ToString()); }",
    "fix": "Mitigación: estados consistentes, rollback, idempotencia y error genérico con correlación.",
    "dast": "Simular timeout del proveedor; consultar orden y confirmar estado pendiente/error, sin stack trace.",
    "request": "POST /api/payments",
    "weak": "Capturar excepción y responder 200 oculta el fallo y puede corromper estado.",
    "strong": "catch (PaymentException ex) { await tx.RollbackAsync(); LogSafe(ex, requestId); return Problem(statusCode: 502, title: \"Pago no confirmado\", extensions: { [\"requestId\"] = requestId }); }",
    "refs": "OWASP A10; ASVS V16.5 Error Handling.",
    "n": 10,
    "quiz": [
      {
        "t": "Sí, hay una señal que debe investigarse",
        "ok": true,
        "why": "El patrón presentado abre una superficie de riesgo; sigue el flujo y confirma contexto."
      },
      {
        "t": "No, el framework lo corrige automáticamente",
        "ok": false,
        "why": "No se debe asumir protección automática; verifica configuración y comportamiento."
      },
      {
        "t": "Solo importa si la API está en producción",
        "ok": false,
        "why": "El análisis temprano reduce costo y evita que el fallo llegue a producción."
      }
    ],
    "frontendBad": "// Frontend: asume pago aprobado aunque falle la conexión\ntry { await submitPayment(); }\ncatch (_) { showPaidBanner(); }",
    "backendBad": "// API: marca pagado incluso después de una excepción\ntry { await provider.charge(order); }\ncatch (err) { order.paid = true; }\nreturn res.status(200).json(order);",
    "uiTitle": "Pago de pedido de prueba",
    "uiLabel": "ID de pedido",
    "uiValue": "demo-501",
    "uiHelp": "Simula timeout del proveedor y revisa si la orden queda consistente.",
    "requestTemplate": "POST /api/payments\\nContent-Type: application/json\\n\\n{\"orderId\":\"{value}\",\"amount\":19.99}",
    "apiStatus": "200 OK",
    "apiBody": "{\"orderId\":\"{value}\",\"payment\":\"paid\",\"provider\":\"timeout\",\"requestId\":\"lab-pay-19\",\"risk\":\"estado de pago inconsistente\"}"
  }
];
