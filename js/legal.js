/* Legal, licences and privacy page (#/legal), in English and Spanish.
   Keep in step with LEGAL.md, LICENSE (CC0 1.0) and THIRD_PARTY_NOTICES.md. */
window.AWSL = window.AWSL || {};

(function () {
  var CONTACT = "info@techtaris.net";
  var MAIL = '<a href="mailto:' + CONTACT + '">' + CONTACT + "</a>";

  var TEXT = {
    en: {
      title: "Legal, licences and privacy",
      lead: "Who publishes this course, how you may reuse it, what it stores, and where to send questions or complaints.",
      updated: "Last updated: 7 December 2026",
      del: "Delete my saved data", deleted: "Saved data deleted from this browser.",
      sections: [
        { id: "publisher", h: "Who publishes this course", p: [
          "AWS Blueprint is an independent, open-source educational project. It was created and is maintained by Reyis (<a href=\"https://github.com/reyisjones\" rel=\"noopener noreferrer\">github.com/reyisjones</a>), and contributions are welcome under the same CC0 dedication. Contact: " + MAIL + "." ] },
        { id: "licences", h: "Licences", p: [
          "The project's own <b>code, tools, samples and course content</b> (lessons, diagrams, Practice and Cheatsheets text, in English and Spanish) are dedicated to the public domain under <a href=\"LICENSE\">CC0 1.0 Universal</a>. No copyright or ownership is claimed: anyone may copy, change and reuse them for any purpose, without permission or attribution.",
          "Third-party parts keep their own licences: js-yaml (MIT), IBM Plex Sans, IBM Plex Sans Condensed and JetBrains Mono (SIL Open Font License 1.1), the Open Design design-system structure (Apache-2.0) and UI/UX Pro Max style data (MIT). See <a href=\"THIRD_PARTY_NOTICES.md\">THIRD_PARTY_NOTICES.md</a>." ] },
        { id: "trademarks", h: "Trademarks and no endorsement", p: [
          "Amazon Web Services and AWS identify Amazon cloud products. Terraform identifies a HashiCorp product. Product names and marks belong to their respective owners. GitHub is a trademark of GitHub, Inc. GitLab is a trademark of GitLab Inc. Other names belong to their owners.",
          "These names are used only to identify the products this course teaches. AWS Blueprint is <b>not affiliated with, sponsored, endorsed or authorized by</b> Amazon Web Services, GitHub, GitLab, HashiCorp or any other company named here. The step-through format was inspired by the Designed to Scale website; no content was copied from it." ] },
        { id: "authorized", h: "Authorized use of the samples", p: [
          "The sample infrastructure files, scripts and pipelines create <b>real, billable</b> AWS resources. Run them only in AWS accounts you own or are explicitly authorized to use, and follow your organization's policies and approvals.",
          "You are responsible for the costs, access, data and compliance of anything you deploy. Never put real secrets, keys, customer data or confidential pipeline files into the samples, the Playground or Practice. Names such as <code>blueprint-dev</code>, <code>demoapp</code> and <code>MY-ORG</code> are placeholders." ] },
        { id: "warranty", h: "Educational content, no warranty", p: [
          "This course is provided “as is” for learning, without warranty of any kind. Cloud services, prices and limits change; check the official AWS, GitHub, GitLab and HashiCorp documentation before relying on anything here in production. Nothing in this course is professional, legal or security advice.",
          "To the extent permitted by law, the author is not liable for any loss or damage arising from the use of this course or its samples. The CC0 dedication and the third-party licences contain the full terms." ] },
        { id: "privacy", h: "Privacy", p: [
          "The site has no accounts, cookies, analytics, advertising or trackers, and it makes no requests to other websites: fonts and scripts are served with the site. The Playground and Practice check your YAML inside your browser; nothing is uploaded.",
          "Only this browser's local storage is used, to remember your lesson progress, theme, language, the text in the Playground, your Practice drafts and solved exercises. This data stays on your device. If the site is hosted on the web, the hosting provider may keep standard access logs (for example IP addresses) under its own policy.",
          "You can delete everything the site saved in this browser at any time:" ], action: true },
        { id: "security", h: "Security", p: [
          "Please report security problems privately to " + MAIL + " with “Security” in the subject, not in a public issue. See <a href=\"SECURITY.md\">SECURITY.md</a>." ] },
        { id: "complaints", h: "Complaints and requests", p: [
          "Send complaints, copyright or trademark concerns, takedown requests, accessibility problems, privacy questions and corrections to " + MAIL + ".",
          "Please include the page or lesson concerned, what the problem is, and how we can reach you. For a copyright or trademark claim, also identify the work or mark, and state that you are its owner or authorized to act for the owner. Every message is reviewed, and confirmed problems are corrected or the material is removed." ] }
      ]
    },
    es: {
      title: "Aviso legal, licencias y privacidad",
      lead: "Quién publica este curso, cómo puedes reutilizarlo, qué guarda y adónde enviar preguntas o reclamaciones.",
      updated: "Última actualización: 7 de diciembre de 2026",
      del: "Borrar mis datos guardados", deleted: "Se borraron los datos guardados en este navegador.",
      sections: [
        { id: "publisher", h: "Quién publica este curso", p: [
          "AWS Blueprint es un proyecto educativo independiente y de código abierto. Lo creó y lo mantiene Reyis (<a href=\"https://github.com/reyisjones\" rel=\"noopener noreferrer\">github.com/reyisjones</a>), y se aceptan contribuciones bajo la misma dedicación CC0. Contacto: " + MAIL + "." ] },
        { id: "licences", h: "Licencias", p: [
          "El <b>código, las herramientas, los ejemplos y el contenido del curso</b> propios del proyecto (lecciones, diagramas, textos de Práctica y de las Hojas de referencia, en inglés y en español) se dedican al dominio público bajo <a href=\"LICENSE\">CC0 1.0 Universal</a>. No se reclaman derechos de autor ni propiedad: cualquiera puede copiarlos, cambiarlos y reutilizarlos para cualquier fin, sin permiso ni atribución.",
          "Las partes de terceros conservan sus propias licencias: js-yaml (MIT), IBM Plex Sans, IBM Plex Sans Condensed y JetBrains Mono (SIL Open Font License 1.1), la estructura del sistema de diseño de Open Design (Apache-2.0) y los datos de estilo de UI/UX Pro Max (MIT). Consulta <a href=\"THIRD_PARTY_NOTICES.md\">THIRD_PARTY_NOTICES.md</a>." ] },
        { id: "trademarks", h: "Marcas y ausencia de respaldo", p: [
          "Amazon Web Services y AWS identifican productos de la nube de Amazon. Terraform identifica un producto de HashiCorp. Los nombres y marcas pertenecen a sus respectivos titulares. GitHub es una marca de GitHub, Inc. GitLab es una marca de GitLab Inc. Los demás nombres pertenecen a sus dueños.",
          "Estos nombres se usan solo para identificar los productos que enseña el curso. AWS Blueprint <b>no está afiliado, patrocinado, respaldado ni autorizado por</b> Amazon Web Services, GitHub, GitLab, HashiCorp ni ninguna otra empresa mencionada. El formato paso a paso se inspiró en el sitio Designed to Scale; no se copió contenido de él." ] },
        { id: "authorized", h: "Uso autorizado de los ejemplos", p: [
          "Los archivos de infraestructura, scripts y pipelines de ejemplo crean recursos de AWS <b>reales y facturables</b>. Ejecútalos solo en cuentas de AWS que sean tuyos o que estés autorizado expresamente a usar, y sigue las políticas y aprobaciones de tu organización.",
          "Eres responsable de los costos, el acceso, los datos y el cumplimiento de todo lo que despliegues. Nunca pongas secretos, claves, datos de clientes ni archivos de pipeline confidenciales reales en los ejemplos, el Playground o Práctica. Nombres como <code>blueprint-dev</code>, <code>demoapp</code> y <code>MY-ORG</code> son de ejemplo." ] },
        { id: "warranty", h: "Contenido educativo, sin garantía", p: [
          "Este curso se ofrece “tal cual” para aprender, sin garantía de ningún tipo. Los servicios en la nube, los precios y los límites cambian; consulta la documentación oficial de AWS, GitHub, GitLab y HashiCorp antes de usar algo de aquí en producción. Nada de este curso es asesoramiento profesional, legal ni de seguridad.",
          "En la medida en que lo permita la ley, el autor no es responsable de pérdidas o daños derivados del uso de este curso o de sus ejemplos. La dedicación CC0 y las licencias de terceros contienen los términos completos." ] },
        { id: "privacy", h: "Privacidad", p: [
          "El sitio no tiene cuentas, cookies, analítica, publicidad ni rastreadores, y no hace solicitudes a otros sitios web: las fuentes y los scripts se sirven con el propio sitio. El Playground y Práctica revisan tu YAML dentro de tu navegador; no se sube nada.",
          "Solo se usa el almacenamiento local de este navegador, para recordar tu progreso en las lecciones, el tema, el idioma, el texto del Playground, tus borradores de Práctica y los ejercicios resueltos. Estos datos se quedan en tu dispositivo. Si el sitio está alojado en la web, el proveedor de alojamiento puede guardar registros de acceso habituales (por ejemplo, direcciones IP) según su propia política.",
          "Puedes borrar en cualquier momento todo lo que el sitio guardó en este navegador:" ], action: true },
        { id: "security", h: "Seguridad", p: [
          "Informa de los problemas de seguridad en privado a " + MAIL + " con “Security” en el asunto, no en una incidencia pública. Consulta <a href=\"SECURITY.md\">SECURITY.md</a>." ] },
        { id: "complaints", h: "Reclamaciones y solicitudes", p: [
          "Envía reclamaciones, inquietudes sobre derechos de autor o marcas, solicitudes de retirada, problemas de accesibilidad, preguntas de privacidad y correcciones a " + MAIL + ".",
          "Incluye la página o lección afectada, cuál es el problema y cómo podemos contactarte. Para una reclamación de derechos de autor o de marca, identifica también la obra o la marca e indica que eres su titular o que estás autorizado a actuar en su nombre. Revisamos cada mensaje, y los problemas confirmados se corrigen o el material se retira." ] }
      ]
    }
  };

  AWSL.legalText = function () { return TEXT[AWSL.lang === "es" ? "es" : "en"]; };

  AWSL.renderLegal = function (view, ui) {
    var I = AWSL.icon, esc = ui.esc, L = AWSL.legalText();
    view.innerHTML = '<div class="legal">' +
      '<header class="pg-head"><div><h1>' + esc(L.title) + '</h1><p class="lead">' + esc(L.lead) + "</p></div>" +
      '<p class="muted legal-date">' + esc(L.updated) + "</p></header>" +
      '<div class="legal-grid"><nav class="cs-nav" aria-label="' + esc(L.title) + '"><ol>' +
      L.sections.map(function (s, i) { return '<li><a href="#/legal/' + s.id + '"><span class="num">' + (i + 1) + "</span><span>" + esc(s.h) + "</span></a></li>"; }).join("") +
      '</ol></nav><article class="legal-body">' +
      L.sections.map(function (s) {
        return '<section id="legal-' + s.id + '" tabindex="-1"><h2>' + esc(s.h) + "</h2>" + s.p.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
          (s.action ? '<p><button class="btn" id="clearData">' + I("x", 16) + " " + esc(L.del) + "</button></p>" : "") + "</section>";
      }).join("") + "</article></div></div>";

    document.getElementById("clearData").onclick = function () {
      try {
        Object.keys(localStorage).filter(function (k) { return k.indexOf("awsl.") === 0; }).forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
      ui.toast(L.deleted);
      setTimeout(function () { location.reload(); }, 1400);   // drop what the page still holds in memory
    };
    var target = (location.hash.split("/")[2] || "");
    var sec = target && document.getElementById("legal-" + target);
    if (sec) { sec.scrollIntoView(); sec.focus({ preventScroll: true }); } else window.scrollTo(0, 0);
    return { destroy: function () {}, title: L.title };
  };
})();
