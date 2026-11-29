/* Astera ✦ — idiomas, menu, formulário e animações. Sem dependências. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var WA_NUMBER = "5514988033974";
  var EMAIL = "suport0astera.store@gmail.com";
  var SUBJECT = "Parceria – Astera ✦";

  var EXTRA = {
    pt: {
      lang: "pt-BR",
      title: "Astera ✦ Estúdio de soluções digitais",
      desc: "A Astera é um estúdio independente de soluções digitais, 100% online. Sites, lojas virtuais, catálogos, identidade visual, sistemas e artes sob medida, do layout ao código.",
      wa: "Olá! Gostaria de saber mais sobre os serviços da Astera ✦",
      "menu.open": "Abrir menu", "menu.close": "Fechar menu",
      "f.err": "Preencha nome, um e-mail válido e a mensagem.",
      "f.ok": "Abrindo o seu e-mail… Se nada acontecer, escreva para " + EMAIL + ".",
      "b.nome": "Nome", "b.empresa": "Empresa", "b.email": "E-mail", "b.tipo": "Tipo", "b.msg": "Mensagem",
      "b.intro": "Olá, Astera! Vim pelo site.", "b.none": "(não informado)"
    },
    en: {
      lang: "en",
      title: "Astera ✦ Digital solutions studio",
      desc: "Astera is an independent, 100% online digital solutions studio. Custom websites, online stores, catalogs, brand identity, systems and design, from layout to code.",
      wa: "Hi! I'd like to know more about Astera's services ✦",
      "menu.open": "Open menu", "menu.close": "Close menu",
      "f.err": "Please fill in your name, a valid email and your message.",
      "f.ok": "Opening your email app… If nothing happens, write to " + EMAIL + ".",
      "b.nome": "Name", "b.empresa": "Company", "b.email": "Email", "b.tipo": "Type", "b.msg": "Message",
      "b.intro": "Hi, Astera! I found you through your website.", "b.none": "(not provided)"
    },
    es: {
      lang: "es",
      title: "Astera ✦ Estudio de soluciones digitales",
      desc: "Astera es un estudio independiente de soluciones digitales, 100 % online. Sitios web, tiendas online, catálogos, identidad visual, sistemas y diseño a medida, del diseño al código.",
      wa: "¡Hola! Me gustaría saber más sobre los servicios de Astera ✦",
      "menu.open": "Abrir menú", "menu.close": "Cerrar menú",
      "f.err": "Completa tu nombre, un correo válido y el mensaje.",
      "f.ok": "Abriendo tu correo… Si no pasa nada, escribe a " + EMAIL + ".",
      "b.nome": "Nombre", "b.empresa": "Empresa", "b.email": "Correo", "b.tipo": "Tipo", "b.msg": "Mensaje",
      "b.intro": "¡Hola, Astera! Los encontré por su sitio web.", "b.none": "(no indicado)"
    }
  };

  var T = {
    en: {
      "a.skip": "Skip to content", "a.home": "Astera, home", "menu": "Menu", "a.sections": "Sections", "a.lang": "Language",
      "a.newtab": "(opens in a new tab)", "a.top": "Back to top",
      "nav.sobre": "About", "nav.servicos": "Services", "nav.projetos": "Work", "nav.atendimento": "How we work", "nav.parcerias": "Partnerships", "nav.contato": "Contact",
      "hero.eyebrow": "Digital solutions studio",
      "hero.h1": "Custom digital solutions, <em>from layout to code.</em>",
      "hero.lede": "Astera creates websites, online stores, catalogs, brand identities and systems for brands that want to sell more, with custom design and technology that works.",
      "hero.cta1": "See our work", "hero.cta2": "Chat on WhatsApp",
      "hero.f1": "100% online", "hero.f2": "Brazil and abroad", "hero.f3": "Custom design",
      "m1": "Websites", "m2": "Online stores", "m3": "Catalogs", "m4": "Brand identity", "m5": "Systems", "m6": "Automations", "m7": "Design",
      "sobre.label": "About Astera", "sobre.h2": "An <em>independent</em> digital studio.",
      "sobre.p1": "Astera is an independent digital solutions studio, 100% online, working with clients in Brazil and abroad.",
      "sobre.p2": "We create custom websites, online stores, catalogs, brand identities, systems and graphic design, from layout to code. Every project starts with a tailored design and has one clear goal: to be a beautiful, functional solution that sells.",
      "sobre.p3": "No ready-made templates. Your brand, your audience and the way you sell guide every decision.",
      "sobre.p4": "Founded by a professional with a degree in Systems Analysis and Development, Astera brings together a designer's eye and a solid technical background.",
      "st1.t": "100% online", "st1.d": "Support via WhatsApp and email",
      "st2.t": "Brazil and abroad", "st2.d": "Projects in Portuguese and English",
      "st3.t": "From layout to code", "st3.d": "Design and development in one place",
      "serv.label": "Services", "serv.h2": "Four areas, <em>one vision</em>.",
      "sv1.t": "Websites & Stores", "sv1.1": "Business websites", "sv1.2": "Landing pages", "sv1.3": "Portfolios", "sv1.4": "Digital catalogs with WhatsApp ordering", "sv1.5": "Online stores (Nuvemshop or custom code)", "sv1.6": "Website redesign", "sv1.7": "Bilingual websites", "sv1.8": "Custom domain",
      "sv2.t": "Brand Identity", "sv2.1": "Logo", "sv2.2": "Visual identity", "sv2.3": "Brand guidelines", "sv2.4": "Instagram visual kit", "sv2.5": "Link in bio",
      "sv3.t": "Systems & Automations", "sv3.1": "Management spreadsheets", "sv3.2": "Catalog linked to Google Sheets", "sv3.3": "Booking systems", "sv3.4": "Automations", "sv3.5": "Custom systems", "sv3.6": "Online payments",
      "sv4.t": "Design & Graphics", "sv4.1": "Social media graphics", "sv4.2": "Graphic packages", "sv4.3": "Campaign catalogs", "sv4.4": "Sales presentations",
      "sup.t": "Monthly support plans", "sup.d": "Once your project is live, Astera can take care of maintenance and updates for your website, store or catalog every month.",
      "proj.label": "Work", "proj.h2": "<em>Delivered</em> projects.",
      "c1.type": "Online store · Women's fashion", "c1.desc": "A complete online store with online payments, shipping calculation and an exchange policy.",
      "c2.type": "Digital catalog · Boho fashion & natural cosmetics", "c2.desc": "A digital catalog with filters, WhatsApp ordering and a spreadsheet the client updates herself.",
      "c3.type": "Bilingual website · Artistic cake atelier (UK)", "c3.desc": "A Portuguese and English website with WhatsApp ordering and a custom domain.",
      "c4.type": "Online store · Young fashion", "c4.desc": "An online store with a cart, shipping calculation and online payments via Mercado Pago.",
      "c5.type": "Nuvemshop online store · Women's fashion", "c5.desc": "Store setup on Nuvemshop, with a custom theme and product listings.",
      "c6.type": "Website with catalog · Hand-embroidered flip-flops", "c6.desc": "A website with a catalog, WhatsApp ordering, online payments and a custom domain.",
      "c7.type": "Digital catalog · Perfumes & creams", "c7.desc": "A digital catalog of perfumes and creams with WhatsApp ordering.",
      "a.filter": "Filter projects", "fl.all": "All", "fl.lojas": "Stores", "fl.catalogos": "Catalogs", "fl.sites": "Websites",
      "case.swipe": "Swipe to see more",
      "case.cta": "Visit the site ↗",
      "proc.label": "Process", "proc.h2": "From first contact to <em>launch</em>.",
      "p1.t": "Conversation", "p1.d": "We get to know your business, your audience and what you need.",
      "p2.t": "Preview & proposal", "p2.d": "When it makes sense, you see a preview before committing and receive scope, timeline and investment.",
      "p3.t": "Creation", "p3.d": "Custom design and development for your brand.",
      "p4.t": "Adjustments", "p4.d": "We refine the details agreed in the proposal.",
      "p5.t": "Launch & support", "p5.d": "We put it live and stay close to answer your questions.",
      "pol.label": "How we work", "pol.h2": "How our service works <em>on WhatsApp</em>.",
      "pol.sub": "A simple, transparent process, from the first “hello” to delivery.", "pol.cta": "Message us on WhatsApp",
      "pol.1": "You send us a message telling us about your business and what you need.",
      "pol.2": "We reply within 1 business day.",
      "pol.3": "We get to know your project and, when it makes sense, send you a free preview before you commit.",
      "pol.4": "We send a proposal with scope, timeline and investment.",
      "pol.5": "Payment in two parts: a deposit to get started and the balance on delivery.",
      "pol.6": "Adjustments agreed in the proposal, launch and support.",
      "pol.7": "Online service only, via WhatsApp and email. We don't take unscheduled calls.",
      "tools.t": "Tools & technologies", "tools.g1": "Design", "tools.g2": "Development", "tools.g3": "Platforms & data",
      "dep.label": "Testimonials", "dep.h2": "What <em>our clients</em> say.",
      "q1": "“Sooo perfect! I loved it! It turned out exactly the way I imagined, with shades of pink and so delicate.”",
      "q2": "“Flawless work, very attentive and professional. Highly recommended!”",
      "q3": "“It exceeded all my expectations! Everything turned out beautiful and organized.”",
      "dep.who": "Astera client",
      "par.label": "Partnerships & companies", "par.h2": "Shall we build <em>together</em>?",
      "par.sub": "Agencies, companies, press and partners: fill in the form and it opens in your email app with the message ready to send.",
      "par.direct": "Or write directly to",
      "f.nome": "Name", "f.nome.ph": "Your name", "f.empresa": "Company", "f.empresa.ph": "Company name", "f.email": "Email", "f.email.ph": "you@company.com",
      "f.tipo": "Type of inquiry", "f.t1": "Partnership", "f.t2": "Project for a company", "f.t3": "Press", "f.t4": "Other",
      "f.msg": "Message", "f.msg.ph": "Tell us a bit about your proposal", "f.send": "Send by email", "f.hint": "Sending opens your email app.",
      "cont.label": "Contact", "cont.h2": "Ready to bring your project <em>to life</em>?",
      "cont.p": "Tell us about your business and what you need. We reply within 1 business day.",
      "cont.email": "Email", "cont.l1": "WhatsApp", "cont.l2": "Email",
      "foot": "Digital solutions studio"
    },
    es: {
      "a.skip": "Ir al contenido", "a.home": "Astera, inicio", "menu": "Menú", "a.sections": "Secciones", "a.lang": "Idioma",
      "a.newtab": "(se abre en una pestaña nueva)", "a.top": "Volver arriba",
      "nav.sobre": "Nosotros", "nav.servicos": "Servicios", "nav.projetos": "Proyectos", "nav.atendimento": "Atención", "nav.parcerias": "Alianzas", "nav.contato": "Contacto",
      "hero.eyebrow": "Estudio de soluciones digitales",
      "hero.h1": "Soluciones digitales a medida, <em>del diseño al código.</em>",
      "hero.lede": "Astera crea sitios web, tiendas online, catálogos, identidades visuales y sistemas para marcas que quieren vender más, con diseño personalizado y tecnología que funciona.",
      "hero.cta1": "Ver proyectos", "hero.cta2": "Hablar por WhatsApp",
      "hero.f1": "100 % online", "hero.f2": "Brasil y el exterior", "hero.f3": "Diseño a medida",
      "m1": "Sitios web", "m2": "Tiendas online", "m3": "Catálogos", "m4": "Identidad visual", "m5": "Sistemas", "m6": "Automatizaciones", "m7": "Diseño",
      "sobre.label": "Sobre Astera", "sobre.h2": "Un estudio digital <em>independiente</em>.",
      "sobre.p1": "Astera es un estudio independiente de soluciones digitales, 100 % online, que atiende a clientes en Brasil y en el exterior.",
      "sobre.p2": "Creamos sitios web, tiendas online, catálogos, identidades visuales, sistemas y diseños a medida, del diseño al código. Cada proyecto parte de un diseño personalizado y tiene un objetivo claro: ser una solución bonita, funcional y que vende.",
      "sobre.p3": "Nada de plantillas genéricas. Tu marca, tu público y tu forma de vender guían cada decisión.",
      "sobre.p4": "Fundada por una profesional titulada en Análisis y Desarrollo de Sistemas, Astera une mirada de diseño y base técnica.",
      "st1.t": "100 % online", "st1.d": "Atención por WhatsApp y correo",
      "st2.t": "Brasil y el exterior", "st2.d": "Proyectos en portugués e inglés",
      "st3.t": "Del diseño al código", "st3.d": "Diseño y desarrollo en un solo lugar",
      "serv.label": "Servicios", "serv.h2": "Cuatro áreas, <em>una sola visión</em>.",
      "sv1.t": "Sitios y Tiendas", "sv1.1": "Sitios institucionales", "sv1.2": "Landing pages", "sv1.3": "Portafolios", "sv1.4": "Catálogos digitales con pedido por WhatsApp", "sv1.5": "Tiendas online (Nuvemshop o código)", "sv1.6": "Rediseño de sitios", "sv1.7": "Sitios bilingües", "sv1.8": "Dominio propio",
      "sv2.t": "Identidad Visual", "sv2.1": "Logo", "sv2.2": "Identidad visual", "sv2.3": "Manual de marca", "sv2.4": "Kit visual para Instagram", "sv2.5": "Link en la bio",
      "sv3.t": "Sistemas y Automatizaciones", "sv3.1": "Hojas de cálculo de gestión", "sv3.2": "Catálogo conectado a Google Sheets", "sv3.3": "Sistemas de reservas", "sv3.4": "Automatizaciones", "sv3.5": "Sistemas a medida", "sv3.6": "Pagos online",
      "sv4.t": "Diseño y Artes", "sv4.1": "Artes para redes sociales", "sv4.2": "Paquetes de artes", "sv4.3": "Catálogos de campaña", "sv4.4": "Presentaciones comerciales",
      "sup.t": "Planes de soporte mensual", "sup.d": "Cuando tu proyecto ya está publicado, Astera puede encargarse cada mes del mantenimiento y las actualizaciones de tu sitio, tienda o catálogo.",
      "proj.label": "Proyectos", "proj.h2": "Proyectos <em>entregados</em>.",
      "c1.type": "Tienda online · Moda femenina", "c1.desc": "Tienda online completa, con pago online, cálculo de envío y política de cambios.",
      "c2.type": "Catálogo digital · Moda boho y cosmética natural", "c2.desc": "Catálogo digital con filtros, pedido por WhatsApp y una hoja de cálculo que la propia clienta actualiza.",
      "c3.type": "Sitio bilingüe · Taller de pasteles artísticos (Reino Unido)", "c3.desc": "Sitio en portugués e inglés, con pedidos por WhatsApp y dominio propio.",
      "c4.type": "Tienda online · Moda joven", "c4.desc": "Tienda online con carrito, cálculo de envío y pago online con Mercado Pago.",
      "c5.type": "Tienda online en Nuvemshop · Moda femenina", "c5.desc": "Montaje de la tienda en Nuvemshop, con tema personalizado y carga de productos.",
      "c6.type": "Sitio con catálogo · Chanclas bordadas a mano", "c6.desc": "Sitio con catálogo, pedidos por WhatsApp, pago online y dominio propio.",
      "c7.type": "Catálogo digital · Perfumes y cremas", "c7.desc": "Catálogo digital de perfumes y cremas con pedidos por WhatsApp.",
      "a.filter": "Filtrar proyectos", "fl.all": "Todos", "fl.lojas": "Tiendas", "fl.catalogos": "Catálogos", "fl.sites": "Sitios",
      "case.swipe": "Desliza para ver más",
      "case.cta": "Ver el sitio ↗",
      "proc.label": "Proceso", "proc.h2": "Del primer contacto al proyecto <em>publicado</em>.",
      "p1.t": "Conversación", "p1.d": "Conocemos tu negocio, tu público y lo que necesitas.",
      "p2.t": "Vista previa y propuesta", "p2.d": "Cuando tiene sentido, ves una vista previa antes de cerrar y recibes alcance, plazo e inversión.",
      "p3.t": "Creación", "p3.d": "Diseño y desarrollo a medida para tu marca.",
      "p4.t": "Ajustes", "p4.d": "Pulimos los detalles acordados en la propuesta.",
      "p5.t": "Publicación y soporte", "p5.d": "Lo publicamos y seguimos cerca para resolver tus dudas.",
      "pol.label": "Atención", "pol.h2": "Cómo funciona la atención <em>por WhatsApp</em>.",
      "pol.sub": "Un proceso simple y transparente, del primer “hola” a la entrega.", "pol.cta": "Escribir por WhatsApp",
      "pol.1": "Nos envías un mensaje contándonos sobre tu negocio y lo que necesitas.",
      "pol.2": "Respondemos en un plazo de 1 día hábil.",
      "pol.3": "Entendemos tu proyecto y, cuando tiene sentido, te enviamos una vista previa gratuita antes de cerrar.",
      "pol.4": "Enviamos la propuesta con alcance, plazo e inversión.",
      "pol.5": "Pago en dos partes: un anticipo para empezar y el resto en la entrega.",
      "pol.6": "Ajustes acordados en la propuesta, publicación y soporte.",
      "pol.7": "Atención solo online, por WhatsApp y correo. No hacemos llamadas sin cita previa.",
      "tools.t": "Herramientas y tecnologías", "tools.g1": "Diseño", "tools.g2": "Desarrollo", "tools.g3": "Plataformas y datos",
      "dep.label": "Testimonios", "dep.h2": "Lo que dicen <em>nuestros clientes</em>.",
      "q1": "“¡Qué perfectooo! ¡Me encantó! Quedó tal como lo imaginé, con tonos rosados y muy delicado.”",
      "q2": "“Un trabajo impecable, muy atenta y profesional. ¡Lo recomiendo muchísimo!”",
      "q3": "“¡Superó todas mis expectativas! Todo quedó precioso y organizado.”",
      "dep.who": "Cliente Astera",
      "par.label": "Alianzas y empresas", "par.h2": "¿Construimos <em>juntos</em>?",
      "par.sub": "Agencias, empresas, prensa y socios: completa el formulario y se abrirá en tu correo con el mensaje listo para enviar.",
      "par.direct": "O escribe directamente a",
      "f.nome": "Nombre", "f.nome.ph": "Tu nombre", "f.empresa": "Empresa", "f.empresa.ph": "Nombre de la empresa", "f.email": "Correo", "f.email.ph": "tu@empresa.com",
      "f.tipo": "Tipo de contacto", "f.t1": "Alianza", "f.t2": "Proyecto para empresa", "f.t3": "Prensa", "f.t4": "Otro",
      "f.msg": "Mensaje", "f.msg.ph": "Cuéntanos un poco sobre la propuesta", "f.send": "Enviar por correo", "f.hint": "El envío abre tu aplicación de correo.",
      "cont.label": "Contacto", "cont.h2": "¿Hacemos realidad <em>tu proyecto</em>?",
      "cont.p": "Cuéntanos sobre tu negocio y lo que necesitas. Respondemos en un plazo de 1 día hábil.",
      "cont.email": "Correo", "cont.l1": "WhatsApp", "cont.l2": "Correo",
      "foot": "Estudio de soluciones digitales"
    }
  };

  // Captura os textos em português direto do HTML
  T.pt = {};
  each("[data-i18n]", function (el) { T.pt[el.getAttribute("data-i18n")] = el.textContent; });
  each("[data-i18n-html]", function (el) { T.pt[el.getAttribute("data-i18n-html")] = el.innerHTML; });
  each("[data-i18n-attr]", function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":"); T.pt[p[1]] = el.getAttribute(p[0]);
    });
  });

  var current = "pt";
  function t(key) { var d = T[current] || T.pt; return d[key] != null ? d[key] : (T.pt[key] != null ? T.pt[key] : EXTRA[current][key]); }
  function x(key) { return EXTRA[current][key]; }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function waLink() { return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(x("wa")); }

  function apply(lang) {
    if (!T[lang]) lang = "pt";
    current = lang;
    document.documentElement.lang = EXTRA[lang].lang;
    document.title = x("title");
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", x("desc"));
    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-html]", function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    each("[data-i18n-attr]", function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); el.setAttribute(p[0], t(p[1]));
      });
    });
    each("[data-wa]", function (a) { a.href = waLink(); });
    each(".lang button", function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    setMenuLabel();
    try { localStorage.setItem("astera-lang", lang); } catch (e) {}
  }

  each(".lang button", function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); closeMenu(); });
  });

  // Menu mobile
  var btn = document.querySelector(".menubtn");
  var panel = document.getElementById("panel");
  function setMenuLabel() { if (btn) btn.setAttribute("aria-label", x(btn.getAttribute("aria-expanded") === "true" ? "menu.close" : "menu.open")); }
  function closeMenu() { if (!btn) return; btn.setAttribute("aria-expanded", "false"); panel.classList.remove("is-open"); setMenuLabel(); }
  if (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open)); panel.classList.toggle("is-open", open); setMenuLabel();
    });
    each(".nav a", function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  // Formulário de parcerias (mailto)
  var form = document.getElementById("partnerForm");
  var hint = document.getElementById("formHint");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = form.nome.value.trim(), empresa = form.empresa.value.trim(), email = form.email.value.trim(), msg = form.mensagem.value.trim();
      var tipo = form.tipo.options[form.tipo.selectedIndex].text;
      var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      form.nome.setAttribute("aria-invalid", String(!nome));
      form.email.setAttribute("aria-invalid", String(!okEmail));
      form.mensagem.setAttribute("aria-invalid", String(!msg));
      if (!nome || !okEmail || !msg) {
        hint.textContent = x("f.err"); hint.classList.add("is-error");
        (!nome ? form.nome : !okEmail ? form.email : form.mensagem).focus();
        return;
      }
      var body = [
        x("b.intro"), "",
        x("b.nome") + ": " + nome,
        x("b.empresa") + ": " + (empresa || x("b.none")),
        x("b.email") + ": " + email,
        x("b.tipo") + ": " + tipo, "",
        x("b.msg") + ":", msg
      ].join("\r\n");
      hint.textContent = x("f.ok"); hint.classList.remove("is-error");
      var url = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(SUBJECT) + "&body=" + encodeURIComponent(body);
      window.location.href = url;
    });
  }

  // Projetos: filtro e contador do carrossel (celular)
  var cases = document.getElementById("cases");
  var now = document.getElementById("caseNow"), total = document.getElementById("caseTotal");
  function visibleCases() { return Array.prototype.filter.call(cases.querySelectorAll(".case"), function (c) { return !c.hidden; }); }
  function updateCount() {
    if (!cases || !now) return;
    var list = visibleCases(), left = cases.getBoundingClientRect().left, idx = 0, best = Infinity;
    list.forEach(function (c, i) { var d = Math.abs(c.getBoundingClientRect().left - left - parseFloat(getComputedStyle(cases).paddingLeft || 0)); if (d < best) { best = d; idx = i; } });
    if (cases.scrollLeft + cases.clientWidth >= cases.scrollWidth - 4) idx = list.length - 1;
    now.textContent = String(list.length ? idx + 1 : 0); total.textContent = String(list.length);
  }
  if (cases) {
    var raf = 0;
    cases.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(updateCount); }, { passive: true });
    window.addEventListener("resize", updateCount);
    each(".filters button", function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-filter");
        each(".filters button", function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        each("#cases .case", function (c) { c.hidden = f !== "all" && c.getAttribute("data-cat") !== f; });
        cases.classList.toggle("is-filtered", f !== "all");
        cases.scrollLeft = 0; updateCount();
      });
    });
    updateCount();
  }

  // Animação ao rolar
  var targets = document.querySelectorAll(".sec__head, .about__body, .service, .cases, .steps li, .policy__list, .quote, .form, .contact__list");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(targets, function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  var saved = "pt";
  try { saved = localStorage.getItem("astera-lang") || "pt"; } catch (e) {}
  apply(T[saved] ? saved : "pt");
})();
