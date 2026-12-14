// Pantalla de acceso del demo privado. La contraseña NO está aquí: solo su huella (SHA-256). Se cambia con poner-contrasena.mjs.
// Es una barrera suave (evita curiosos); para algo más fuerte usa la contraseña del hosting (ver README-compartir.md).
(function () {
  var USUARIOS = ["9d871f4a2bf287fb3f1a35b8f382c0c63cc97dfa18359ec54d56b413a4ea2ce1","42bffd025f6dd0fa600856a691904621e595da7fda54fa862c2f1c17df37d3ee","97fd9598aab46828099e096250eab58109f5e112b55f3bcffb716617c156bce1","813b697ae91316f7d0cfdd6b132d4d266212a1ad78ec1cf23f4abb82ea3b727e"];
  if (sessionStorage.getItem("zooeria_demo_ok")) return;
  var cubierta = document.createElement("div");
  cubierta.style.cssText = "position:fixed;inset:0;z-index:99999;background:#0c2d48;color:#fff;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:24px";
  cubierta.innerHTML = '<form style="max-width:340px;width:100%;text-align:center"><div style="font-size:44px">🐾</div><h1 style="margin:8px 0 4px;font-size:22px">Zooeria · demo de pruebas</h1><p style="opacity:.8;font-size:14px;margin:0 0 16px">Prototipo de pruebas con datos ficticios. Entra con tu usuario de admin. No lo compartas.</p><input id="u" placeholder="Usuario" autocomplete="off" autocapitalize="none" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:0;font-size:16px;margin-bottom:8px"><input type="password" placeholder="Contraseña" autocomplete="off" style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:0;font-size:16px"><button type="submit" style="margin-top:10px;width:100%;padding:12px;border-radius:10px;border:0;background:#008B9E;color:#fff;font-size:16px;font-weight:700">Entrar</button><p id="e" style="color:#ffb4b4;min-height:20px;font-size:14px"></p></form>';
  function poner() { document.body.appendChild(cubierta); }
  if (document.body) poner(); else document.addEventListener("DOMContentLoaded", poner);
  async function sha(t) { var b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); }
  cubierta.querySelector("form").addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var u = cubierta.querySelector("#u").value.trim().toLowerCase();
    var h = await sha(u + ":" + cubierta.querySelector("input[type=password]").value.trim());
    if (USUARIOS.indexOf(h) >= 0) { sessionStorage.setItem("zooeria_demo_ok", u); cubierta.remove(); }
    else cubierta.querySelector("#e").textContent = "Usuario o contraseña incorrectos.";
  });
})();
