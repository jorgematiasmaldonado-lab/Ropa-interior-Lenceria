/*
  JMM Tracker · registra visitas y errores de tus apps en Firebase (Firestore)
  Autor: Maldonado Jorge Matias · JMM Gestiones & Tecnología

  Uso: copiá este archivo dentro de tu app y pegá esta línea antes de </body>,
  cambiando data-app por el nombre de la app:
  <script src="jmm-tracker.js" data-app="pictorescate" defer></script>
  (Si la app tiene política de seguridad CSP, sumá https://firestore.googleapis.com a connect-src.)

  No guarda datos personales: solo un identificador al azar por dispositivo,
  el tipo de dispositivo, el navegador y la hora.
*/
(function () {
  // ===== Completar con los datos de tu proyecto de Firebase =====
  var API_KEY = "AIzaSyC79tM76jctIG9dIGhCbz__oiNalwajQSY";
  var PROJECT_ID = "jmm-panel";
  // ==============================================================

  var script = document.currentScript || document.querySelector('script[data-app]');
  var APP = (script && script.getAttribute("data-app")) || location.hostname;
  if (location.protocol === "file:" || /^(localhost|127\.)/.test(location.hostname)) return; // no contar pruebas locales

  var BASE = "projects/" + PROJECT_ID + "/databases/(default)/documents";
  var URL_API = "https://firestore.googleapis.com/v1/" + BASE + ":commit?key=" + API_KEY;
  function idDoc() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }

  function idDispositivo() {
    try {
      var id = localStorage.getItem("jmm_uid");
      if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("jmm_uid", id); }
      return id;
    } catch (e) { return "sin-storage"; }
  }
  function dispositivo() {
    var ua = navigator.userAgent;
    if (/iPad|Tablet/i.test(ua)) return "tablet";
    if (/Mobi|Android|iPhone/i.test(ua)) return "celular";
    return "pc";
  }
  function navegador() {
    var ua = navigator.userAgent;
    if (/Edg\//.test(ua)) return "Edge";
    if (/OPR\//.test(ua)) return "Opera";
    if (/SamsungBrowser/.test(ua)) return "Samsung";
    if (/Chrome\//.test(ua)) return "Chrome";
    if (/Firefox\//.test(ua)) return "Firefox";
    if (/Safari\//.test(ua)) return "Safari";
    return "Otro";
  }
  function corto(t, n) { t = String(t || ""); return t.length > n ? t.slice(0, n) : t; }

  function enviar(tipo, mensaje) {
    var ahora = new Date();
    var fields = {
      app:         { stringValue: corto(APP, 40) },
      tipo:        { stringValue: tipo },
      uid:         { stringValue: idDispositivo() },
      dispositivo: { stringValue: dispositivo() },
      navegador:   { stringValue: navegador() },
      hora:        { integerValue: String(ahora.getHours()) },
      ruta:        { stringValue: corto(location.pathname, 120) },
      mensaje:     { stringValue: corto(mensaje, 300) }
    };
    // La fecha la pone el servidor (REQUEST_TIME), así no depende del reloj del dispositivo
    var cuerpo = { writes: [{
      update: { name: BASE + "/eventos/" + idDoc(), fields: fields },
      updateTransforms: [{ fieldPath: "ts", setToServerValue: "REQUEST_TIME" }],
      currentDocument: { exists: false }
    }]};
    try {
      fetch(URL_API, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo), keepalive: true }).catch(function () {});
    } catch (e) {}
  }

  // Una visita por sesión (no cuenta cada recarga)
  try {
    var clave = "jmm_visita_" + APP;
    if (!sessionStorage.getItem(clave)) { sessionStorage.setItem(clave, "1"); enviar("visita", ""); }
  } catch (e) { enviar("visita", ""); }

  // Errores: máximo 5 por sesión
  var errores = 0;
  function registrarError(msg) { if (errores++ < 5) enviar("error", msg); }
  window.addEventListener("error", function (e) {
    registrarError((e.message || "Error") + (e.filename ? " · " + e.filename.split("/").pop() + ":" + e.lineno : ""));
  });
  window.addEventListener("unhandledrejection", function (e) {
    var r = e.reason; registrarError("Promesa: " + (r && r.message ? r.message : r));
  });

  // Para registrar algo a mano desde tu app: JMM.evento("sello cargado")
  window.JMM = { evento: function (m) { enviar("evento", m); } };
})();
