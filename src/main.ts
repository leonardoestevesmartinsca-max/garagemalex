import "./style.css";
import { reverse as reverseMove } from "./reversals";
import { header as fleetHeader, parseFleet } from "./import";
import * as db from "./data";
import * as orderEditing from "./orderEditing";
import { warrantyEntries } from "./warrantyEntries";
import * as controls from "./inventoryControls";
import { forms, routes, titles, writeRoles, type Field } from "./catalog";
import { esc as e, money, today, due, isOpen, purchaseValue } from "./domain";
type Row = db.Row;
const app = document.querySelector<HTMLDivElement>("#app")!;
type InstallPrompt = Event & { prompt(): Promise<void>; userChoice: Promise<{ outcome: string }> };
let installPrompt: InstallPrompt | null = null;
window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); installPrompt = event as InstallPrompt; });
if ("serviceWorker" in navigator) window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => {}); });
async function installApp() {
  if (window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone) {
    alert("O Pátio já está instalado neste aparelho."); return;
  }
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = null;
    await prompt.prompt();
    await prompt.userChoice;
    return;
  }
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  alert(ios ? "No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início." : "Abra o menu do navegador e escolha Instalar aplicativo ou Adicionar à tela inicial. No computador, procure o ícone de instalação na barra de endereços.");
}
document.documentElement.dataset.theme = "dark";
const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
let registering = false,
  cache: Record<string, Row[]> = {},
  page = "dashboard",
  active = false,
  asset = "",
  epoch = 0,
  offset = 0,
  sortKey = "",
  reverse = false;
const rows = (k: string): Row[] => k === "warranties"
  ? warrantyEntries(cache.orders || [], cache.warranties || [])
  : (cache[k] || []).filter(r => !r.deleted && !r.cancelled);
const item = (k: string, id: string) => rows(k).find((r) => r.id === id);
const can = (k: string) =>
  db.role === "admin" || writeRoles[k]?.includes(db.role);
const allowed = (k: string) =>
  (!["members", "deletionLogs"].includes(k) || db.role === "admin") && (db.role !== "mecanico" ||
  ![
    "purchases",
    "suppliers",
    "payments",
    "reports",
    "externalItems",
    "reservations",
    "inventoryControls",
    "warrantyClaims",
    "refunds",
    "payables",
    "refundRequests",
  ].includes(k));
const label = (k: string, id: string) => {
  const r = item(k, id);
  if (k === "orders" && r?.sequence) return "OS " + String(r.sequence).padStart(4, "0");
  return r
    ? r.plate ||
        r.name ||
        (k === "plans" ? r.assetId + " · " + display(r.type) : "") ||
        (k === "orders" ? "OS " : k === "purchases" ? "Compra " : "Lote ") +
          id.slice(0, 7)
    : id;
};
const fmtDate = (s: string) => (s ? s.split("-").reverse().join("/") : "—");
const display = (v: unknown) => String(v ?? "").replaceAll("_", " ");
const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const err = (x: unknown) => {
  const code = (x as { code?: string }).code || "";
  if (code.includes("permission-denied"))
    return "Seu perfil não tem permissão para esta operação. Confira o vínculo e as regras publicadas.";
  if (code === "auth/unauthorized-domain")
    return "Este domínio não está autorizado no Firebase Authentication. Adicione o domínio do aplicativo em Authentication → Settings → Authorized domains.";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found")
    return "E-mail ou senha inválidos. Confira os dados ou use Recuperar senha.";
  if (code === "auth/email-already-in-use")
    return "Este e-mail já possui uma conta. Entre com sua senha ou use Recuperar senha.";
  if (code === "auth/weak-password")
    return "A senha deve ter pelo menos 8 caracteres.";
  if (code === "auth/operation-not-allowed")
    return "Este método de entrada ainda não está habilitado no Firebase Authentication.";
  if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment")
    return "O navegador bloqueou a janela de acesso. Permita pop-ups para este site e tente novamente.";
  if (code === "auth/network-request-failed")
    return "Não foi possível conectar ao Firebase. Verifique a conexão e tente novamente.";
  if (code === "auth/too-many-requests")
    return "O Firebase limitou temporariamente os envios ou tentativas. Aguarde alguns minutos e tente reenviar a confirmação.";
  if (code === "auth/quota-exceeded")
    return "O limite de e-mails do Firebase foi atingido. Aguarde a renovação da cota ou configure o envio de e-mails no Firebase Authentication.";
  if (code === "auth/unauthorized-continue-uri" || code === "auth/invalid-continue-uri" || code === "auth/missing-continue-uri")
    return "O domínio usado no link de confirmação não está autorizado. Adicione o domínio do app em Firebase Authentication → Settings → Authorized domains.";
  if (code === "auth/popup-closed-by-user")
    return "A janela do Google foi fechada antes da conclusão do acesso.";
  if (code.startsWith("auth/"))
    return "Não foi possível autenticar. Confira o e-mail, a senha e o método de acesso habilitado.";
  return x instanceof Error
    ? x.message
    : "Não foi possível concluir a operação.";
};
const brand = '<a class="brand" href="#/dashboard"><b>▰</b>Pátio</a>';
function gate(state: string) {
  active = state === "ok";
  cache = {};
  epoch++;
  if (active) {
    load();
    if (db.role === "admin") void db.migrateExistingRecords().then(() => {
      if (active) void load();
    }).catch((error) => console.warn("Migração de registros pendente:", error));
    if (["admin","gerente"].includes(db.role)) {
      void orderEditing.resumePendingOrderEdits().then(() => { if (active) void load(); })
        .catch((error) => console.warn("Correção de OS pendente:", error));
      void db.reconcilePendingOrderBills().then(() => { if (active) void load(); })
        .catch((error) => console.warn("Cobrança de OS pendente:", error));
      void db.reconcileOrderWarranties().then(() => { if (active) void load(); })
        .catch((error) => console.warn("Garantia de OS pendente:", error));
    }
    return;
  }
  app.innerHTML =
    '<div class="login"><div class="poster">' +
    brand +
    '<div><small>Gestão de garagem</small><h1>Frota e<br>manutenção.</h1></div><small>Central de operações</small></div><div class="loginbox"><span class="eyebrow">Acesso da equipe</span><h1>' +
    (state === "pending" ? "Acesso ainda não liberado" : state === "verify-email" ? "Confirme seu e-mail" : state === "access-error" ? "Não foi possível verificar o acesso" : registering ? "Criar conta" : "Entrar no Pátio") +
    "</h1>" +
    (state === "pending" || state === "verify-email" || state === "access-error"
      ? '<p>' + (state === "pending" ? 'Este acesso está desativado. Peça ao administrador para reativar sua conta ou revisar seu perfil.' : state === "verify-email" ? 'O link de confirmação foi solicitado para <strong>' + e(db.email) + '</strong>. Confira também Spam, Lixo eletrônico e Promoções. Se não chegar, use o botão para reenviar.' : 'Não foi possível criar ou ler seu perfil no Firestore. Publique as regras atualizadas do arquivo firestore.rules; depois atualize esta página.') + '</p>' +
        (state === "verify-email" ? '<button id="checkEmail">Já confirmei meu e-mail</button><button class="link" id="resendEmail" type="button">Reenviar confirmação</button>' : '') +
        '<button id="exit" class="link">Sair</button>'
      : '<form class="stack" id="login"><label>E-mail<input name="email" type="email" autocomplete="email" required></label><label>Senha<input name="password" type="password" ' + (registering ? 'minlength="8" ' : '') + 'autocomplete="' + (registering ? 'new-password' : 'current-password') + '" required></label>' +
        (registering ? '<label>Confirmar senha<input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></label>' : '') +
        '<button ' + (db.ready ? "" : "disabled") + '>' + (registering ? "Criar conta" : "Entrar") + '</button>' +
        (registering ? '' : '<button class="link" id="reset" type="button">Recuperar senha</button>') +
        '<button class="link" id="toggleRegister" type="button">' + (registering ? "Já tenho conta. Entrar" : "Criar conta") + '</button></form>') +
    '<div id="notice" role="status">' +
    (!db.ready
      ? "Configure o projeto Firebase conforme o README para habilitar o acesso."
      : "") +
    "</div></div></div>";
  if (state === "pending" || state === "verify-email" || state === "access-error") {
    $("#exit").onclick = () => db.logout();
    if (state === "verify-email") {
      $("#resendEmail").onclick = async () => {
        try {
          await db.resendVerification();
          $("#notice").textContent = "Novo link de confirmação enviado.";
        } catch (x) {
          $("#notice").textContent = err(x);
        }
      };
      $("#checkEmail").onclick = async () => {
        try {
          if (await db.refreshVerifiedEmail()) location.reload();
          else $("#notice").textContent = "Ainda não encontramos a confirmação. Abra o link recebido por e-mail e tente novamente.";
        } catch (x) {
          $("#notice").textContent = err(x);
        }
      };
    }
    return;
  }
  const f = $("#login") as HTMLFormElement;
  $("#toggleRegister").onclick = () => { registering = !registering; gate("login"); };
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const email = (f.elements.namedItem("email") as HTMLInputElement).value.trim();
    const password = (f.elements.namedItem("password") as HTMLInputElement).value;
    try {
      if (registering) {
        const confirmation = (f.elements.namedItem("confirmPassword") as HTMLInputElement).value;
        if (password !== confirmation) {
          $("#notice").textContent = "As senhas não coincidem.";
          return;
        }
        await db.register(email, password);
      } else {
        await db.login(email, password);
      }
    } catch (x) {
      $("#notice").textContent = err(x);
    }
  };
  if (!registering) $("#reset").onclick = async () => {
    const email = (f.elements.namedItem("email") as HTMLInputElement).value.trim();
    if (!email) {
      $("#notice").textContent = "Informe seu e-mail para receber o link de recuperação.";
      return;
    }
    try {
      await db.reset(email);
      $("#notice").textContent = "Confira as instruções de recuperação no seu e-mail.";
    } catch (x) {
      $("#notice").textContent = err(x);
    }
  };
}
const collections = [
  "assets",
  "parts",
  "suppliers",
  "purchases",
  "lots",
  "movements",
  "orders",
  "plans",
  "warranties",
  "payments",
  "externalItems",
  "reservations",
  "inventoryControls",
  "settings",
  "warrantyClaims",
  "refunds",
  "invites",
  "payables",
  "refundRequests",
];
const deps: Record<string, string[]> = {
  assets: [
    "assets",
    "orders",
    "plans",
    "warranties",
    "movements",
    "lots",
    "parts",
  ],
  orders: [
    "purchases", "payments", "payables",
    "orders",
    "assets",
    "lots",
    "parts",
    "movements",
    "plans",
    "externalItems",
    "warranties",
  ],
  plans: ["plans", "assets"],
  parts: ["parts", "lots"],
  suppliers: ["suppliers"],
  purchases: ["purchases", "suppliers", "parts", "lots", "payments"],
  lots: [
    "lots",
    "parts",
    "movements",
    "orders",
    "suppliers",
    "purchases",
    "inventoryControls",
    "reservations",
  ],
  warranties: [
    "warranties",
    "orders",
    "assets",
    "purchases",
    "parts",
    "warrantyClaims",
    "settings",
  ],
  payments: ["payables", "payments", "orders", "purchases", "parts", "assets", "refunds"],
  settings: ["settings","invites"],
  members: ["members"],
  deletionLogs: ["deletionLogs", "refundRequests"],
};
async function load() {
  if (!active) return;
  const ticket = ++epoch;
  const [path, search = ""] = location.hash.slice(2).split("?");
  const [route, id] = path.split("/");
  const params = new URLSearchParams(search);
  page = Object.keys(routes).find((k) => routes[k] === route) || "dashboard";
  asset = page === "assets" ? id || "" : "";
  if (!allowed(page)) page = "dashboard";
  if (params.has("q"))
    sessionStorage.setItem("q-" + page, params.get("q") || "");
  app.innerHTML =
    '<div class="layout"><aside>' +
    brand +
    "<nav>" +
    Object.keys(routes)
      .filter(allowed)
      .map(
        (k) =>
          '<a class="' +
          (k === page ? "active" : "") +
          '" href="#/' +
          routes[k] +
          '">' +
          titles[k] +
          "</a>",
      )
      .join("") +
    '</nav></aside><div><header><button class="link menu" id="menu" aria-label="Alternar menu">☰ Menu</button><a class="header-brand" href="#/dashboard">▰ Pátio</a><button id="lookup" class="link">⌕ Busca geral</button><span>' +
    e(db.role) +
    '</span></header><main aria-live="polite">Carregando registros…</main></div></div>';
  $("#lookup").onclick = globalSearch;
  $("#menu").onclick = () => {
    const side = $("aside");
    side.classList.toggle(innerWidth <= 760 ? "open" : "hidden");
    if (innerWidth <= 760) document.body.classList.toggle("drawer-open", side.classList.contains("open"));
  };
  document.querySelectorAll<HTMLAnchorElement>("aside nav a").forEach(link => {
    link.onclick = () => {
      document.querySelector("aside")?.classList.remove("open");
      document.body.classList.remove("drawer-open");
    };
  });
  try {
    const keys = (deps[page] || collections).filter(allowed).filter((key) => key !== "invites" || db.role === "admin");
    const summary = ["dashboard", "reports"].includes(page),
      end = sessionStorage.end || today(),
      start = sessionStorage.start || end.slice(0, 7) + "-01";
    const chartStart = new Date(end.slice(0, 7) + "-01T12:00:00Z");
    chartStart.setUTCMonth(chartStart.getUTCMonth() - 5);
    const earliest = [chartStart.toISOString().slice(0, 10), start].sort()[0];
    const entries = await Promise.all(
      keys
        .filter(
          (k) =>
            !summary ||
            !["externalItems", "reservations", "inventoryControls"].includes(k),
        )
        .map(async (k) => [
          k,
          k === "settings"
            ? await db.alertSettings()
            : summary
              ? await db.periodData(k, k === "orders" ? earliest : start, end)
              : await db.list(k),
        ]),
    );
    if (ticket !== epoch) return;
    cache = Object.fromEntries(entries);
    if (page === "lots" && db.role === "mecanico") {
      const groups = await Promise.all(
        rows("orders")
          .filter((r) => isOpen(r.status))
          .map((r) => db.reservationsForOrder(r.id)),
      );
      if (ticket !== epoch) return;
      cache.reservations = groups.flat();
    }
    render();
  } catch (x) {
    if (ticket === epoch) {
      $("main").innerHTML =
        '<p class="notice">' +
        e(err(x)) +
        '</p><button id="retry">Tentar novamente</button>';
      $("#retry").onclick = load;
    }
  }
}

function fieldHTML([key, title, type, options]: Field, value?: any) {
  let control = "";
  if (["select", "optSelect", "ref", "optRef"].includes(type)) {
    const opts =
      ["select", "optSelect"].includes(type)
        ? options!
            .split("|")
            .map((s) => [
              s,
              s === "caminhao"
                ? "Caminhão"
                : s === "avista"
                  ? "À vista"
                  : titleCase(display(s)),
            ])
        : rows(options!)
            .filter(
              (r) => key !== "orderId" || page !== "lots" || isOpen(r.status),
            )
            .filter(r => key !== "initialLot" || r.balance > (r.reserved || 0))
            .map((r) => [r.id, key === "initialLot" ? label("parts", r.partId) + " · lote " + r.id + " · saldo " + (r.balance - (r.reserved || 0)) : label(options!, r.id)]);
    control =
      '<select name="' +
      key +
      '" ' +
      (["optRef", "optSelect"].includes(type) ? "" : "required") +
      '><option value="">Selecione</option>' +
      opts
        .map(
          ([id, text]) =>
            '<option value="' +
            e(id) +
            '" ' +
            (id === value ? "selected" : "") +
            ">" +
            e(text) +
            "</option>",
        )
        .join("") +
      "</select>";
  } else {
    const numeric = ["money", "optionalMoney", "number", "positive", "km"].includes(type),
      date = ["date", "optionalDate"].includes(type);
    control =
      '<input name="' +
      key +
      '" type="' +
      (type === "password" ? "password" : numeric
        ? "number"
        : date
          ? "date"
          : type === "email"
            ? "email"
            : "text") +
      '" ' +
      (!["optional", "optionalDate", "optionalMoney", "km"].includes(type) ? "required " : "") +
      (numeric
        ? ' min="' +
          (type === "positive" ? 1 : 0) +
          '" step="' +
          (["money", "optionalMoney"].includes(type) ? ".01" : "1") +
          '" '
        : "") +
      (type === "plate"
        ? 'pattern="[A-Za-z]{3}-?[0-9][A-Za-z0-9][0-9]{2}" '
        : type === "sku"
          ? 'pattern="[A-Za-z0-9_-]+" '
          : "") +
      'value="' +
      e(
        value ??
          (type === "date"
            ? today()
            : ["number", "money"].includes(type)
              ? 0
              : ""),
      ) +
      '">';
  }
  return "<label>" + e(title) + control + "</label>";
}
function modal(
  title: string,
  fields: Field[],
  save: (v: Record<string, any>) => Promise<void>,
  defaults: Record<string, any> = {},
) {
  const d = document.createElement("dialog");
  document.body.append(d);
  d.innerHTML =
    "<h2>" +
    e(title) +
    '</h2><form><div class="fields">' +
    fields.map((f) => fieldHTML(f, defaults[f[0]])).join("") +
    '</div><p class="error" role="alert"></p><div class="actions"><button>Confirmar</button><button type="button" class="link">Voltar</button></div></form>';
  const mode = d.querySelector<HTMLSelectElement>('[name=mode]');
  const responsible = d.querySelector<HTMLInputElement>('[name=executorName]');
  if (mode && responsible) {
    const location = d.querySelector<HTMLInputElement>('[name=location]');
    const refresh = () => {
      const undefinedExecution = mode.value === "indefinido";
      responsible.parentElement!.firstChild!.textContent = mode.value === "externa" ? "Nome da oficina / fornecedor" : undefinedExecution ? "Responsável (a definir)" : "Nome do mecânico";
      responsible.required = !undefinedExecution;
      if (location) location.required = !undefinedExecution;
    };
    mode.addEventListener("change", refresh);
    refresh();
  }
  const paymentTerms = d.querySelector<HTMLSelectElement>('[name=paymentTerms]');
  const installmentField = d.querySelector<HTMLInputElement>('[name=installments]');
  if (paymentTerms && installmentField) {
    const refresh = () => {
      installmentField.parentElement!.hidden = paymentTerms.value !== "parcelado";
      if (paymentTerms.value === "avista") installmentField.value = "1";
      else if (Number(installmentField.value) < 2) installmentField.value = "2";
    };
    paymentTerms.addEventListener("change", refresh);
    refresh();
  }
  const f = d.querySelector("form")!;
  let dirty = false,
    busy = false;
  f.oninput = () => {
    dirty = true;
  };
  const cancel = () => {
    if (!busy && (!dirty || confirm("Descartar as alterações?"))) d.close();
  };
  d.oncancel = (ev) => {
    ev.preventDefault();
    cancel();
  };
  d.onclose = () => d.remove();
  d.querySelector<HTMLButtonElement>(".link")!.onclick = cancel;
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    if (busy) return;
    busy = true;
    const btn = f.querySelector("button")!;
    btn.disabled = true;
    try {
      const raw = new FormData(f),
        values: Record<string, any> = {};
      for (const [key, , type] of fields) {
        const s = String(raw.get(key) || "").trim();
        values[key] =
          ["money", "optionalMoney"].includes(type)
            ? Math.round(Number(s) * 100)
            : ["km", "number", "positive"].includes(type)
              ? s === ""
                ? -1
                : Number(s)
              : type === "plate"
                ? s.toUpperCase().replace("-", "")
                : type === "sku"
                  ? s.toUpperCase()
                  : s;
      }
      await save(values);
      d.close();
      await load();
    } catch (x) {
      d.querySelector(".error")!.textContent = err(x);
    } finally {
      busy = false;
      btn.disabled = false;
    }
  };
  d.showModal();
  return d;
}
type EditorStockLine = {lotId: string; qty: number};
type EditorOfficeLine = {name: string; qty: number; unitCost: number};
function readOrderParts(dialog: HTMLDialogElement): {stock: EditorStockLine[]; office: EditorOfficeLine[]} {
  const stock: EditorStockLine[] = [], office: EditorOfficeLine[] = [];
  for (const row of dialog.querySelectorAll<HTMLElement>(".os-part-row")) {
    const qty = Number(row.querySelector<HTMLInputElement>(".part-qty")!.value);
    if (!Number.isSafeInteger(qty) || qty < 1) throw Error("Informe a quantidade de cada peça.");
    if (row.dataset.source === "estoque") {
      const lotId = row.querySelector<HTMLSelectElement>(".part-lot")!.value;
      if (!lotId || stock.some(p => p.lotId === lotId)) throw Error("Selecione peças diferentes do estoque em cada linha.");
      stock.push({lotId, qty});
    } else {
      const name = row.querySelector<HTMLInputElement>(".part-name")!.value.trim();
      const unitCost = Math.round(Number(row.querySelector<HTMLInputElement>(".part-price")!.value) * 100);
      if (!name || !Number.isSafeInteger(unitCost) || unitCost < 1) throw Error("Informe o nome e o valor de cada peça da oficina.");
      office.push({name, qty, unitCost});
    }
  }
  return {stock, office};
}
function addOrderPartsEditor(dialog: HTMLDialogElement, initial: {stock: EditorStockLine[]; office: EditorOfficeLine[]} = {stock: [], office: []}) {
  const editor = document.createElement("fieldset");
  editor.className = "os-parts";
  editor.innerHTML = '<legend>Peças usadas nesta OS</legend><div class="os-part-list"></div><div class="os-part-add"><button type="button" data-add="estoque">+ Peça do estoque</button><button type="button" data-add="oficina">+ Peça da oficina</button></div><small>Adicione até 10 peças. Cada linha tem sua própria quantidade.</small>';
  dialog.querySelector(".fields")!.append(editor);
  const list = editor.querySelector<HTMLElement>(".os-part-list")!;
  const lotOptions = rows("lots")
    .filter(lot => lot.balance > (lot.reserved || 0) || initial.stock.some(line => line.lotId === lot.id))
    .map(lot => '<option value="' + e(lot.id) + '">' + e(label("parts", lot.partId)) + ' · saldo ' + e(lot.balance - (lot.reserved || 0)) + '</option>')
    .join("");
  editor.querySelectorAll<HTMLButtonElement>("[data-add]").forEach(button => {
    button.onclick = () => {
      const source = button.dataset.add!;
      if (list.children.length >= 10) { dialog.querySelector(".error")!.textContent = "Limite de 10 peças por OS."; return; }
      addLine(source);
    };
  });
  function addLine(source: string, value: Record<string, any> = {}) {
      const row = document.createElement("div");
      row.className = "os-part-row";
      row.dataset.source = source;
      row.innerHTML = source === "estoque"
        ? '<strong>Peça do estoque</strong><label>Peça / lote<select class="part-lot" required><option value="">Selecione</option>' + lotOptions + '</select></label><label>Quantidade<input class="part-qty" type="number" min="1" step="1" required></label><button type="button" class="link remove-part">Remover</button>'
        : '<strong>Peça da oficina</strong><label>Nome da peça<input class="part-name" type="text" maxlength="40" required></label><label>Quantidade<input class="part-qty" type="number" min="1" step="1" required></label><label>Valor unitário (R$)<input class="part-price" type="number" min="0.01" step="0.01" required></label><button type="button" class="link remove-part">Remover</button>';
      row.querySelector<HTMLButtonElement>(".remove-part")!.onclick = () => row.remove();
      list.append(row);
      if (source === "estoque") {
        row.querySelector<HTMLSelectElement>(".part-lot")!.value = value.lotId || "";
      } else {
        row.querySelector<HTMLInputElement>(".part-name")!.value = value.name || "";
        row.querySelector<HTMLInputElement>(".part-price")!.value = value.unitCost ? String(value.unitCost / 100) : "";
      }
      row.querySelector<HTMLInputElement>(".part-qty")!.value = value.qty ? String(value.qty) : "";
      dialog.querySelector(".error")!.textContent = "";
  }
  initial.stock.forEach(line => addLine("estoque", line));
  initial.office.forEach(line => addLine("oficina", line));
}
async function orderDialog(defaults: Record<string, any>) {
  const mechanics = await db.mechanics();
  cache.mechanics = mechanics.map(m => ({...m, name: m.name || m.email?.split("@")[0] || m.id}));
  const dialog = modal("Nova ordem de serviço", [...forms.orders.map(f => f[0] === "labor" ? [f[0], "Mão de obra / serviços (R$) — opcional", "optionalMoney"] as Field : f),
    ["account", "Conta do mecânico (opcional)", "optRef", "mechanics"],
    ["paymentMethod", "Forma de pagamento (opcional sem valor)", "optSelect", "pix|dinheiro|transferencia|boleto|cartao"],
    ["installments", "Parcelas (1 para à vista, até 12)", "positive"],
    ["dueDate", "Vencimento / primeira parcela (opcional sem valor)", "optionalDate"],
  ], async values => {
    const {account, ...order} = values;
    const {stock, office} = readOrderParts(dialog);
    const executor = order.mode === "interna" ? item("mechanics", account)?.email || "" : "";
    const result = await db.openOrder({...order, executor, materials: 0, lastMove: "", completedDate: "",
      status: order.scheduledDate ? "agendada" : "aberta"}, stock, office);
    if (result.billingPending) alert("OS " + String(result.sequence).padStart(4, "0") + " salva. O registro das peças ou cobranças pendentes será retomado no próximo acesso de um administrador ou gerente.");
  }, {installments: 1, paymentMethod: "", dueDate: "", ...defaults});
  addOrderPartsEditor(dialog);
}
async function editOrderDialog(order: Row) {
  const mechanics = await db.mechanics();
  cache.mechanics = mechanics.map(m => ({...m, name: m.name || m.email?.split("@")[0] || m.id}));
  const quantities = new Map<string, number>();
  rows("movements").filter(m => m.orderId === order.id && m.kind === "consumo")
    .forEach(m => quantities.set(m.lotId, (quantities.get(m.lotId) || 0) + m.qty - (m.reversed || 0)));
  const initial = {
    stock: [...quantities].filter(([,qty]) => qty > 0).map(([lotId,qty]) => ({lotId,qty})),
    office: rows("externalItems").filter(p => p.orderId === order.id)
      .map(p => ({name:p.name,qty:p.qty,unitCost:p.unitCost})),
  };
  const fields: Field[] = [...forms.orders.map(f => f[0] === "labor" ? [f[0], "Mão de obra / serviços (R$) — opcional", "optionalMoney"] as Field : f),
    ["account", "Conta do mecânico (opcional)", "optRef", "mechanics"],
    ["paymentMethod", "Forma de pagamento (opcional sem valor)", "optSelect", "pix|dinheiro|transferencia|boleto|cartao"],
    ["installments", "Parcelas (1 para à vista, até 12)", "positive"],
    ["dueDate", "Vencimento / primeira parcela (opcional sem valor)", "optionalDate"],
    ["editReason", "Motivo da correção", "text"],
  ];
  const defaults = {...order, labor: order.labor / 100, installments: order.installments || 1,
    paymentMethod: order.paymentMethod === "nao_informado" ? "" : order.paymentMethod || "", dueDate: order.dueDate || "",
    executorName: order.mode === "indefinido" && order.executorName === "A definir" ? "" : order.executorName,
    location: order.mode === "indefinido" && order.location === "A definir" ? "" : order.location,
    account: cache.mechanics.find(m => m.email === order.executor)?.id || ""};
  const dialog = modal("Editar " + label("orders",order.id),fields, async values => {
    const {account, editReason, ...details} = values;
    const {stock, office} = readOrderParts(dialog);
    const executor = details.mode === "interna" ? item("mechanics", account)?.email || order.executor || "" : "";
    await orderEditing.editOpenOrder(order.id,{...details,executor},stock,office,editReason);
  },defaults);
  addOrderPartsEditor(dialog,initial);
}
function add(k: string, defaults: Record<string, any> = {}) {
  if (k === "orders") {
    void orderDialog(defaults).catch(x => alert(err(x)));
    return;
  }
  if (k === "purchases") {
    purchaseDialog();
    return;
  }
  modal(
    "Novo registro · " + titles[k],
    forms[k],
    async (v) => {
      if (k === "purchases") Object.assign(v, { received: 0, lastMove: "" });
      if (
        k === "payments" &&
        (Number(!!v.purchaseId) + Number(!!v.orderId) !== 1 || v.amount <= 0)
      )
        throw Error("Escolha uma única origem e informe um valor positivo.");
      if (
        k === "plans" &&
        ((!v.days && !v.intervalKm) || (v.intervalKm && v.km < 0))
      )
        throw Error(
          "Informe um intervalo e a leitura de referência para planos por km.",
        );
      if (
        k === "warranties" &&
        ((v.endDate && v.endDate < v.date) ||
          item("orders", v.orderId)?.assetId !== v.assetId)
      )
        throw Error("Confira o período e o ativo da OS.");
      await db.create(k, v);
    },
    defaults,
  );
}
const button = (act: string, id: string, title: string) =>
  '<button data-act="' +
  act +
  '" data-id="' +
  e(id) +
  '">' +
  title +
  "</button>";
function action(act: string, id: string) {
  if (act === "resetPassword") {
    void db.resetPasswordConfigured().then(configured => {
      modal(configured ? "Alterar senha de exclusão geral" : "Criar senha de exclusão geral", [
        ...(configured ? [["oldResetPassword","Senha atual de exclusão geral","password"] as Field] : []),
        ["newResetPassword","Nova senha de exclusão geral (mínimo 6 caracteres)","password"],
        ["confirmResetPassword","Confirme a nova senha","password"],
      ], async v => {
        if (v.newResetPassword !== v.confirmResetPassword) throw Error("As novas senhas não coincidem.");
        await db.changeResetPassword(v.oldResetPassword || "",v.newResetPassword);
      });
    }).catch(x => alert(err(x)));
    return;
  }
  if (act === "settleRefund") {
    if (confirm("Confirma que o valor já foi devolvido?"))
      void db.settleRefund(id).then(load).catch(x => alert(err(x)));
    return;
  }
  if (act === "deleteOrder" || act === "deletePurchase" || act === "cancelOrder" || act === "cancelPurchase") {
    const kind = act.endsWith("Order") ? "orders" : "purchases";
    const operation = act.startsWith("delete") ? "excluir" : "cancelar";
    const record = item(kind,id);
    modal((operation === "excluir" ? "Excluir lançamento errado ou duplicado" : "Cancelar serviço ou compra") + " · " + label(kind,id), [
      ["name","Nome do responsável","text"],["date","Data","date"],["reason","Motivo","text"],
      ["supplier","Fornecedor ou oficina","text"],["amountPaid","Valor já pago (R$)","money"]
    ], v => db.changeRecord(kind,id,operation,v as db.AuditForm),
    {supplier:record?.supplierName || record?.executorName || record?.location || "Não informado",amountPaid:0});
    return;
  }
  if (act === "resetAll") {
    modal("Reset geral dos registros operacionais",[["name","Seu nome","text"],["reason","Motivo","text"],["accountPassword","Senha da sua conta Firebase","password"],["resetPassword","Senha de exclusão geral","password"]],
      async v => { if (!confirm("Apagar todos os registros operacionais? Usuários e permissões serão mantidos.")) return; await db.resetOperations(v.name,v.reason,v.accountPassword,v.resetPassword); location.hash="/dashboard"; });
    return;
  }
  if (act === "payBill") {
    const bill = item("payables", id);
    if (bill && confirm("Confirmar alteração do pagamento?")) db.edit("payables", id, {paid: !bill.paid}).then(load).catch(x => alert(err(x)));
    return;
  }
  if (act === "billDetail") {
    billDetail(id);
    return;
  }
  if (act === "editMember" && db.role === "admin") {
    const member = item("members", id);
    if (!member) return;
    modal("Permissões · " + (member.email || id), [
      ["role", "Função", "select", "admin|gerente|comprador|mecanico|financeiro"],
      ["status", "Acesso", "select", "ativo|desativado"],
    ], async (v) => { await db.edit("members", id, {role: v.role, active: v.status === "ativo"}); },
    {role: member.role, status: member.active ? "ativo" : "desativado"});
    return;
  }
  if (act === "inspect") {
    if (page === "orders" && db.role === "mecanico") {
      db.itemsForOrder(id)
        .then((v) => {
          if (page === "orders") {
            cache.externalItems = v;
            inspect(id);
          }
        })
        .catch((x) => alert(err(x)));
    } else inspect(id);
    return;
  }
  if (act === "toggleInvite") {
    const invite = item("invites", id);
    if (!invite) return;
    const next = !invite.active;
    if (confirm((next ? "Reativar convite para " : "Revogar convite de ") + invite.email + "?")) {
      db.edit("invites", id, { active: next }).then(load).catch((x) => alert(err(x)));
    }
    return;
  }
  if (act === "detail") {
    location.hash = "/frota/" + encodeURIComponent(id);
    return;
  }
  if (act === "receive" || act === "consume") {
    const fields: Field[] = [
      ["qty", "Quantidade", "positive"],
      ["date", "Data", "date"],
    ];
    if (act === "consume")
      fields.unshift(["orderId", "OS aberta", "ref", "orders"]);
    modal(
      act === "receive" ? "Receber peças" : "Aplicar lote em OS",
      fields,
      (v) =>
        db.move(
          act === "receive" ? "entrada" : "consumo",
          id,
          v.qty,
          v.date,
          v.orderId,
        ),
    );
    return;
  }
  if (act === "start" || act === "cancelOS") {
    modal(
      act === "start"
        ? "Iniciar execução da OS"
        : "Cancelar OS sem peças aplicadas",
      [],
      () =>
        db.edit("orders", id, {
          status: act === "start" ? "em_execucao" : "cancelada",
        }),
    );
    return;
  }
  if (
    [
      "reserve",
      "release",
      "applyReserved",
      "adjust",
      "claim",
      "claimPurchase",
      "closeClaim",
      "refund",
    ].includes(act)
  ) {
    const fields: Field[] = [["date", "Data", "date"]];
    if (act === "reserve") fields.unshift(["orderId", "OS", "ref", "orders"]);
    if (act === "adjust")
      fields.push(["sign", "Tipo do ajuste", "select", "entrada|saida"]);
    if (["reserve", "release", "applyReserved", "adjust"].includes(act))
      fields.push(["qty", "Quantidade", "positive"]);
    if (act === "refund")
      fields.push(["amount", "Valor devolvido (R$)", "money"]);
    if (act !== "applyReserved")
      fields.push([
        "reason",
        act === "closeClaim" ? "Resultado da reclamação" : "Justificativa",
        "text",
      ]);
    const names: Record<string, string> = {
      reserve: "Reservar material",
      release: "Liberar reserva",
      applyReserved: "Aplicar reserva na OS",
      adjust: "Ajustar saldo físico",
      claim: "Abrir reclamação",
      claimPurchase: "Reclamar garantia de compra",
      closeClaim: "Encerrar reclamação",
      refund: "Registrar reembolso",
    };
    modal(names[act], fields, async (v) => {
      if (act === "reserve")
        return controls.reserve(id, v.orderId, v.qty, v.date, v.reason);
      if (act === "release")
        return controls.release(id, v.qty, v.date, v.reason);
      if (act === "applyReserved")
        return controls.applyReserved(id, v.qty, v.date);
      if (act === "adjust")
        return controls.adjust(
          id,
          (v.sign === "saida" ? -1 : 1) * v.qty,
          v.date,
          v.reason,
        );
      if (act === "refund")
        return controls.refund(id, v.amount, v.date, v.reason);
      if (act === "closeClaim")
        return controls.closeClaim(id, v.date, v.reason);
      const warranty = act === "claim" ? item("warranties", id) : null;
      const targetId = warranty?.virtual ? await db.ensureOrderWarranty(warranty) : id;
      return controls.openClaim(
        targetId,
        v.date,
        v.reason,
        act === "claimPurchase" ? "compra" : "garantia",
      );
    });
    return;
  }
  if (act === "reverse") {
    modal(
      "Devolver peças",
      [
        ["qty", "Quantidade", "positive"],
        ["date", "Data da devolução", "date"],
        ["reason", "Motivo", "text"],
      ],
      (v) => reverseMove(id, v.qty, v.date, v.reason),
    );
    return;
  }
  if (act === "external") {
    modal(
      "Peça fornecida pela oficina",
      [
        ["supplierName", "Oficina / fornecedor", "text"],
        ["name", "Peça", "text"],
        ["brand", "Marca", "text"],
        ["qty", "Quantidade", "positive"],
        ["unitCost", "Custo unitário (R$)", "money"],
        ["date", "Instalação", "date"],
        ["paymentTerms", "Condição de pagamento", "select", "avista|parcelado"],
        ["paymentMethod", "Forma de pagamento", "select", "pix|dinheiro|transferencia|boleto|cartao"],
        ["dueDate", "Vencimento / primeira parcela", "date"],
        ["installments", "Número de parcelas (máximo 12)", "positive"],
      ],
      (v) => {
        if (v.paymentTerms === "parcelado" && v.installments > 12)
          throw Error("Informe até 12 parcelas.");
        v.installments = v.paymentTerms === "parcelado" ? v.installments : 1;
        return db.external(id, v);
      },
      { installments: 2, dueDate: new Date().toISOString().slice(0,10) },
    );
    return;
  }
  if (act === "close") {
    modal(
      "Concluir ordem de serviço",
      [
        ["completedDate", "Data da conclusão", "date"],
        ["planId", "Plano atendido (opcional)", "optRef", "plans"],
        ["km", "Odômetro na execução", "km"],
      ],
      (v) => db.complete(id, v.completedDate, v.planId, v.km),
    );
    return;
  }
  if (act === "km") {
    modal(
      "Registrar leitura",
      [
        ["km", "Odômetro atual", "number"],
        ["date", "Data da leitura", "date"],
      ],
      async (v) => {
        const r = item("assets", id)!;
        if (v.km < r.km || v.date < r.date)
          throw Error("Leitura ou data anterior à registrada.");
        await db.edit("assets", id, v);
      },
    );
    return;
  }
  if (act === "editOS") {
    const order = item("orders", id);
    if (order) void editOrderDialog(order).catch(x => alert(err(x)));
    return;
  }
  if (act === "newOS") {
    add("orders", { assetId: id });
    return;
  }
  if (act === "edit") {
    const r = item(page, id)!;
    const fields = forms[page].filter(([key]) =>
      page === "assets"
        ? [
            "status",
            "year",
            "chassis",
            "entryDate",
            "notes",
            "model",
            "fleet",
          ].includes(key)
        : ![
            "sku",
            "unit",
            "plate",
            "km",
            "date",
            "model",
            "fleet",
            "type",
          ].includes(key),
    );
    modal("Editar cadastro", fields, (v) => db.edit(page, id, v), r);
  }
}
function table(
  headers: string[],
  lines: (string | number)[][],
  rowAttributes: string[] = [],
) {
  return (
    '<div class="scroll"><table><thead><tr>' +
    headers.map((h) => '<th scope="col">' + e(h) + "</th>").join("") +
    "</tr></thead><tbody>" +
    lines
      .map(
        (line, i) =>
          "<tr" +
          (rowAttributes[i] || "") +
          ">" +
          line.map((v) => "<td>" + (typeof v === "number" ? new Intl.NumberFormat("pt-BR").format(v) : v) + "</td>").join("") +
          "</tr>",
      )
      .join("") +
    "</tbody></table></div>" +
    (!lines.length ? '<p class="muted">Nenhum registro encontrado.</p>' : "")
  );
}
function panel(title: string, body: string) {
  return (
    '<section class="panel"><h2>' + e(title) + "</h2>" + body + "</section>"
  );
}
function billCondition(bill: Row) {
  return bill.installments === 1 ? "À vista" : `Parcelado · ${bill.installment}/${bill.installments}`;
}
function billOrderNumber(bill: Row) {
  if (!bill.orderId) return "Sem OS";
  const order = item("orders", bill.orderId);
  return order?.sequence ? `OS ${String(order.sequence).padStart(4, "0")}` : `OS ${bill.orderId.slice(0, 7)}`;
}
function billReport(bill: Row) {
  const order = bill.orderId ? item("orders", bill.orderId) : null;
  const purchase = bill.purchaseId ? item("purchases", bill.purchaseId) : null;
  const vehicle = order ? item("assets", order.assetId) : null;
  const detail = bill.component || (order ? "Ordem de serviço" : "Compra de peças");
  const origin = order
    ? `OS ${order.sequence ? String(order.sequence).padStart(4, "0") : order.id}`
    : purchase ? `Compra ${purchase.orderRef || purchase.id}` : "Lançamento avulso";
  const lines: (string | number)[][] = [
    ["Origem", e(origin)],
    ["Fornecedor", e(bill.supplierName || "—")],
    ["Responsável / oficina", e(bill.responsible || "—")],
    ["Valor desta cobrança", money(bill.amount)],
    ["Condição", e(billCondition(bill))],
    ["Forma de pagamento", e(bill.paymentMethod === "nao_informado" ? "Não informada" : display(bill.paymentMethod || "Não informada"))],
    ["Vencimento", fmtDate(bill.dueDate)],
    ["Situação", bill.paid ? "Paga" : "Em aberto"],
  ];
  if (vehicle) lines.push(["Veículo", e(vehicle.plate || vehicle.id)]);
  if (order) {
    lines.push(["Serviço", e(order.description || "—")]);
    lines.push(["Execução", e(display(order.mode || "indefinido"))]);
    lines.push(["Mão de obra da OS", money(order.labor || 0)]);
    lines.push(["Peças da oficina", money(order.directCost || 0)]);
    if (order.billTotal !== undefined) lines.push(["Total da cobrança da OS", money(order.billTotal)]);
    if (order.notes) lines.push(["Observações da OS", e(order.notes)]);
  }
  if (purchase) {
    lines.push(["Peça comprada", e(label("parts", purchase.partId))]);
    lines.push(["Quantidade", purchase.qty || 0]);
    lines.push(["Valor unitário", money(purchase.unitCost || 0)]);
    lines.push(["Desconto", money(purchase.discount || 0)]);
    lines.push(["Frete", money(purchase.freight || 0)]);
    lines.push(["Total da compra", money(purchaseValue(purchase))]);
    if (purchase.invoice) lines.push(["Nota fiscal", e(purchase.invoice)]);
  }
  return `<h2>Relatório detalhado da cobrança</h2>${table(["Campo", "Informação"], lines)}<h3>Composição do valor</h3><p class="bill-composition">${e(detail)}</p>`;
}
function billDetail(id: string) {
  const bill = item("payables", id);
  if (!bill) return;
  const report = billReport(bill);
  const dialog = document.createElement("dialog");
  dialog.className = "bill-report";
  dialog.innerHTML = report + '<div class="actions"><button type="button" id="printBill">Imprimir / salvar PDF</button><button type="button" class="link" id="closeBill">Fechar</button></div>';
  document.body.append(dialog);
  dialog.onclose = () => dialog.remove();
  dialog.querySelector<HTMLButtonElement>("#closeBill")!.onclick = () => dialog.close();
  dialog.querySelector<HTMLButtonElement>("#printBill")!.onclick = () => {
    const popup = window.open("", "_blank");
    if (!popup) { alert("Permita janelas para gerar o relatório."); return; }
    popup.document.write("<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Relatório detalhado da cobrança</title><style>body{font:14px/1.5 Arial;color:#172b25;padding:24px}h2{margin-bottom:20px}table{width:100%;border-collapse:collapse;table-layout:fixed}tr{break-inside:avoid}td,th{border-bottom:1px solid #ccd5ce;text-align:left;padding:8px;overflow-wrap:anywhere}.bill-composition{white-space:pre-wrap;overflow-wrap:anywhere}@page{size:A4 portrait;margin:15mm}</style></head><body>" + report + "</body></html>");
    popup.document.close(); popup.focus(); setTimeout(() => popup.print(), 250);
  };
  dialog.showModal();
}
function plan(r: Row) {
  const a = item("assets", r.assetId),
    p = due(r.date, r.days, r.km, r.intervalKm, a?.km ?? -1);
  if (
    p.status === "Programado" &&
    r.intervalKm &&
    (!a?.date || Date.parse(today()) - Date.parse(a.date) > 30 * 86400000)
  )
    p.status = "Odômetro desatualizado";
  if (
    p.status === "Programado" &&
    p.end &&
    Date.parse(p.end) - Date.parse(today()) <= 30 * 86400000
  )
    p.status = "Na janela de 30 dias";
  return p;
}
function overview() {
  const start = sessionStorage.start || today().slice(0, 7) + "-01",
    end = sessionStorage.end || today();
  const inside = (d: string) => d >= start && d <= end;
  const closed = rows("orders").filter(
      (r) => r.status === "concluida" && inside(r.completedDate),
    ),
    cost = closed.reduce(
      (s, r) => s + r.materials + r.labor + (r.directCost || 0),
      0,
    );
  const bought = rows("purchases").filter((r) => inside(r.date)),
    paid = rows("payments").filter((r) => inside(r.date));
  const overdue = rows("plans").filter((r) => plan(r).status === "Devido");
  const stock = (id: string) =>
    rows("lots")
      .filter((r) => r.partId === id)
      .reduce((s, r) => s + r.balance, 0);
  const low = rows("parts").filter((r) => stock(r.id) < r.minimum);
  const metrics: [string, unknown, string][] = [
    [
      "Ativos em operação",
      rows("assets").filter((r) => r.status === "ativo").length,
      "frota",
    ],
    [
      "OS em aberto",
      rows("orders").filter((r) => isOpen(r.status)).length,
      "manutencoes",
    ],
    [
      "Em manutenção",
      rows("assets").filter((r) => r.status === "em_manutencao").length,
      "frota",
    ],
    ["Preventivas devidas", overdue.length, "agenda"],
    ["Peças abaixo do mínimo", low.length, "estoque"],
  ];
  if (db.role === "admin") metrics.push(["Estorno", rows("refundRequests").filter(r => r.status === "pendente").length, "exclusoes"]);
  if (allowed("reports"))
    metrics.push(
      [
        "Pedidos no período",
        money(bought.reduce((s, r) => s + purchaseValue(r), 0)),
        "compras",
      ],
      ["Custo de OS concluídas", money(cost), "manutencoes"],
      [
        "Pagamentos no período",
        money(
          paid.reduce((s, r) => s + r.amount, 0) -
            rows("refunds")
              .filter((r) => inside(r.date))
              .reduce((s, r) => s + r.amount, 0),
        ),
        "pagamentos",
      ],
    );
  const chosen = (name: string) =>
    page === "reports" ? sessionStorage.getItem("report-" + name) || "" : "";
  const filters = ["assets", "suppliers", "parts"]
    .map(
      (k) =>
        "<label>" +
        titles[k] +
        '<select data-filter="' +
        k +
        '"><option value="">Todos</option>' +
        rows(k)
          .map(
            (r) =>
              '<option value="' +
              e(r.id) +
              '" ' +
              (chosen(k) === r.id ? "selected" : "") +
              ">" +
              e(label(k, r.id)) +
              "</option>",
          )
          .join("") +
        "</select></label>",
    )
    .join("");
  const filteredOrders = closed.filter(
    (o) => !chosen("assets") || chosen("assets") === o.assetId,
  );
  const lineMatches = (p: Row) =>
    (!chosen("suppliers") || chosen("suppliers") === p.supplierId) &&
    (!chosen("parts") || chosen("parts") === p.partId);
  const filteredBuys = bought.filter(lineMatches);
  const ranks = new Map<string, number>();
  for (const r of filteredBuys)
    ranks.set(r.supplierId, (ranks.get(r.supplierId) || 0) + purchaseValue(r));
  const counts = new Map<string, { events: number; qty: number }>();
  for (const r of rows("movements").filter(
    (r) => r.kind === "consumo" && inside(r.date),
  )) {
    const l = item("lots", r.lotId),
      p = l && item("purchases", l.purchaseId),
      o = item("orders", r.orderId);
    if (
      !l ||
      (p && !lineMatches(p)) ||
      (chosen("assets") && chosen("assets") !== o?.assetId)
    )
      continue;
    const net = r.qty - (r.reversed || 0);
    if (net <= 0) continue;
    const n = counts.get(l.partId) || { events: 0, qty: 0 };
    n.events++;
    n.qty += net;
    counts.set(l.partId, n);
  }
  const assetCosts = new Map<string, number>();
  for (const o of filteredOrders)
    assetCosts.set(
      o.assetId,
      (assetCosts.get(o.assetId) || 0) +
        o.materials +
        o.labor +
        (o.directCost || 0),
    );
  const lastMonth = new Date(end + "T12:00:00Z");
  lastMonth.setUTCDate(1);
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(lastMonth);
    d.setUTCMonth(d.getUTCMonth() - 5 + i);
    const month = d.toISOString().slice(0, 7);
    return [
      month,
      rows("orders")
        .filter(
          (o) =>
            o.completedDate?.startsWith(month) &&
            (!chosen("assets") || chosen("assets") === o.assetId),
        )
        .reduce((v, o) => v + o.materials + o.labor + (o.directCost || 0), 0),
    ] as const;
  });
  const max = Math.max(1, ...months.map((m) => m[1]));
  const history = panel(
    "Custo de manutenção · últimos seis meses",
    table(
      ["Mês de conclusão", "Custo", "Distribuição"],
      months.map(([m, v]) => [
        m.split("-").reverse().join("/"),
        money(v),
        '<div class="bar" style="width:' +
          Math.round((v / max) * 100) +
          '%"></div>',
      ]),
    ),
  );
  const received = new Map<string, number>();
  for (const m of rows("movements").filter(
    (m) =>
      inside(m.date) && ["entrada", "devolucao_fornecedor"].includes(m.kind),
  )) {
    const p = item("purchases", m.purchaseId);
    if (!p || !lineMatches(p)) continue;
    const k =
      label("suppliers", p.supplierId) +
      " · " +
      (item("parts", p.partId)?.unit || "");
    received.set(
      k,
      (received.get(k) || 0) + (m.kind === "entrada" ? m.qty : -m.qty),
    );
  }
  const breakdown =
    history +
    panel(
      "Custo por ativo no período",
      table(
        ["Ativo", "Custo de OS concluídas"],
        [...assetCosts].map(([id, v]) => [e(label("assets", id)), money(v)]),
      ),
    ) +
    panel(
      "Recebimento líquido por fornecedor e unidade",
      table(
        ["Fornecedor · unidade", "Quantidade"],
        [...received].map(([k, n]) => [e(k), n]),
      ),
    ) +
    panel(
      "Peças sem aplicação no período",
      table(
        ["SKU", "Peça"],
        rows("parts")
          .filter(
            (p) =>
              !counts.has(p.id) &&
              (!chosen("parts") || p.id === chosen("parts")),
          )
          .map((p) => [e(p.sku), e(p.name)]),
      ),
    );
  return (
    '<div class="filters"><label>Período<select id="preset"><option value="">Personalizado</option><option value="day">Dia</option><option value="week">Semana</option><option value="month">Mês</option><option value="previous">Mês anterior</option><option value="90">Últimos 90 dias</option><option value="year">Ano</option><option value="previousDay">Dia anterior</option><option value="previousWeek">Semana anterior</option><option value="previousYear">Ano anterior</option></select></label><label>De<input id="start" type="date" value="' +
    e(start) +
    '"></label><label>Até<input id="end" type="date" value="' +
    e(end) +
    '"></label><button id="period">Ver intervalo selecionado</button></div><div class="metrics">' +
    metrics
      .map(
        ([k, v, route]) =>
          '<a class="card" href="#/' +
          route +
          "?q=" +
          encodeURIComponent(
            k === "Ativos em operação"
              ? "ativo"
              : k === "Em manutenção"
                ? "em manutencao"
                : "",
          ) +
          "&f=" +
          encodeURIComponent(k) +
          '">' +
          k +
          "<strong>" +
          e(v) +
          "</strong></a>",
      )
      .join("") +
    "</div>" +
    panel(
      "Fila de atenção",
      table(
        ["Origem", "Pendência"],
        [
          ...overdue.map((r) => [
            e(label("assets", r.assetId)),
            e(display(r.type)) + " · devido",
          ]),
          ...rows("orders")
            .filter(
              (r) =>
                isOpen(r.status) &&
                r.scheduledDate &&
                r.scheduledDate < today(),
            )
            .map((r) => [
              e(label("orders", r.id)),
              "OS atrasada · " + fmtDate(r.scheduledDate),
            ]),
          ...rows("warranties")
            .filter((r) => warrantyState(r.endDate).startsWith("A vencer"))
            .map((r) => [
              e(r.issuer),
              "Garantia · " + warrantyState(r.endDate),
            ]),
          ...low.map((r) => [
            e(r.name),
            "Saldo " + stock(r.id) + " / mínimo " + r.minimum,
          ]),
          ...rows("purchases")
            .filter((r) => r.received < r.qty)
            .map((r) => [
              e(label("purchases", r.id)),
              "A receber · " + (r.qty - r.received),
            ]),
        ],
      ),
    ) +
    (page === "reports" ? '<div class="filters">' + filters + "</div>" : "") +
    panel(
      "Peças aplicadas no período",
      table(
        ["Peça", "Aplicações", "Quantidade", "Unidade"],
        [...counts]
          .sort((a, b) => b[1].events - a[1].events)
          .map(([id, n]) => [
            e(label("parts", id)),
            n.events,
            n.qty,
            e(item("parts", id)?.unit),
          ]),
      ),
    ) +
    (allowed("reports")
      ? panel(
          "Fornecedores por valor de pedidos",
          table(
            ["Fornecedor", "Total no período"],
            [...ranks]
              .sort((a, b) => b[1] - a[1])
              .map(([id, n]) => [e(label("suppliers", id)), money(n)]),
          ),
        ) + (page === "reports" ? breakdown : history)
      : "")
  );
}
function cell(r: Row, [key, , type, option]: Field) {
  const v = r[key];
  if (type.includes("Ref") || type === "ref") return e(label(option!, v));
  if (type === "date" || type === "optionalDate") return fmtDate(v);
  if (type === "money") return money(v);
  if (type === "km" && v < 0) return "Não informado";
  if (typeof v === "number") return new Intl.NumberFormat("pt-BR").format(v);
  return e(display(v) || "—");
}
function downloadAssetPdf() {
  const popup = window.open("", "_blank");
  if (!popup) { alert("Permita janelas para gerar o relatório."); return; }
  popup.document.write("<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Relatório do veículo</title><style>body{font:14px Arial;color:#172b25;padding:28px}h1{margin-bottom:4px}section{margin:16px 0;border:1px solid #ccd5ce;padding:12px;border-radius:8px}table{width:100%;border-collapse:collapse;table-layout:fixed}thead{display:table-header-group}tr{break-inside:avoid}td,th{overflow-wrap:anywhere}h2{break-after:avoid}@page{size:A4 landscape;margin:12mm}td,th{border-bottom:1px solid #ccd5ce;text-align:left;padding:6px}button,a{display:none}@media print{body{padding:0}}</style></head><body>" + document.querySelector("main")!.innerHTML + "</body></html>");
  popup.document.close(); popup.focus(); setTimeout(() => popup.print(), 250);
}
function assetDetails() {
  const r = item("assets", asset);
  if (!r) return "<p>Ativo não encontrado.</p>";
  const orders = rows("orders")
    .filter((x) => x.assetId === asset)
    .sort((a, b) => b.date.localeCompare(a.date));
  const ps = rows("plans").filter((x) => x.assetId === asset);
  const parts = rows("movements").filter(
    (x) => x.kind === "consumo" && orders.some((o) => o.id === x.orderId),
  );
  return (
    '<div class="asset-actions"><a href="#/frota">← Frota</a><button id="assetPdf" type="button">Baixar relatório PDF</button></div><h1>' +
    e(r.plate) +
    "</h1><p>" +
    e(r.model) +
    " · " +
    e(display(r.status)) +
    " · " +
    (r.km < 0 ? "Odômetro não informado" : r.km + " km") +
    '</p><div class="actions">' +
    (can("orders") ? button("newOS", asset, "Abrir OS") : "") +
    (["admin", "gerente", "mecanico"].includes(db.role)
      ? button("km", asset, "Registrar quilometragem")
      : "") +
    "</div>" +
    panel(
      "Cadastro do ativo",
      table(
        ["Campo", "Valor"],
        forms.assets.map((f) => [e(f[1]), cell(r, f)]),
      ),
    ) +
    panel(
      "Histórico de serviços",
      table(
        ["Abertura", "Serviço", "Local", "Responsável", "Situação", "Custo"],
        orders.map((o) => [
          fmtDate(o.date),
          e(o.description),
          e(o.location),
          e(o.executorName || o.location),
          display(o.status),
          money(o.materials + o.labor + (o.directCost || 0)),
        ]),
      ),
    ) +
    panel(
      "Planos preventivos",
      table(
        ["Plano", "Última execução", "Próxima data", "Próximo km"],
        ps.map((p) => [
          e(display(p.type)),
          fmtDate(p.date),
          fmtDate(plan(p).end),
          plan(p).target < 0 ? "—" : plan(p).target,
        ]),
      ),
    ) +
    panel(
      "Peças aplicadas",
      table(
        ["Data", "Peça", "Lote", "Quantidade"],
        parts.map((m) => [
          fmtDate(m.date),
          e(label("parts", item("lots", m.lotId)?.partId)),
          e(m.lotId),
          m.qty,
        ]),
      ),
    ) +
    panel(
      "Garantias do ativo",
      table(
        ["Emitente", "Cobertura", "Término"],
        rows("warranties")
          .filter((w) => w.assetId === asset)
          .map((w) => [e(w.issuer), e(w.coverage), fmtDate(w.endDate)]),
      ),
    )
  );
}
function inventoryMoves() {
  return panel(
    "Movimentações",
    table(
      ["Data", "Operação", "Lote", "Quantidade", "OS", "Ações"],
      [...rows("movements")]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((m) => [
          fmtDate(m.date),
          e(display(m.kind)),
          e(m.lotId),
          m.qty,
          e(m.orderId || "—"),
          ((m.kind === "entrada" && can("purchases")) ||
            (m.kind === "consumo" && can("orders"))) &&
          m.qty > (m.reversed || 0)
            ? button("reverse", m.id, "Devolver")
            : "",
        ]),
    ),
  );
}
function grid() {
  const f: Field[] = forms[page] || [
    ["id", "Lote", "text"],
    ["partId", "Peça", "ref", "parts"],
    ["date", "Entrada", "date"],
    ["received", "Recebido", "number"],
    ["balance", "Saldo físico", "number"],
    ["unitCost", "Custo unitário", "money"],
  ];
  const term = (sessionStorage.getItem("q-" + page) || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
  const visible = f.filter(
    ([k]) =>
      ![
        "year",
        "chassis",
        "entryDate",
        "notes",
        "manufacturerCode",
        "compatibility",
        "description",
        "address",
        "taxId",
        "discount",
        "freight",
      ].includes(k) ||
      (page === "orders" && k === "description"),
  );
  const filter = new URLSearchParams(location.hash.split("?")[1] || "").get(
    "f",
  );
  const subset = rows(page).filter((r) => {
    if (filter === "Ativos em operação") return r.status === "ativo";
    if (filter === "Em manutenção") return r.status === "em_manutencao";
    if (filter === "OS em aberto") return isOpen(r.status);
    if (filter === "Preventivas devidas") return plan(r).status === "Devido";
    if (filter === "Peças abaixo do mínimo")
      return (
        rows("lots")
          .filter((l) => l.partId === r.id)
          .reduce((s, l) => s + l.balance, 0) < r.minimum
      );
    if (
      [
        "Pedidos no período",
        "Pagamentos no período",
        "Custo de OS concluídas",
      ].includes(filter || "")
    ) {
      const date =
        filter === "Custo de OS concluídas" ? r.completedDate : r.date;
      return (
        date >= (sessionStorage.start || today().slice(0, 7) + "-01") &&
        date <= (sessionStorage.end || today())
      );
    }
    return true;
  });
  const data = subset
    .filter(r => !r.deleted)
    .filter((r) =>
      [r.id, ...f.map((field) => cell(r, field))]
        .join(" ")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("pt-BR")
        .includes(term),
    )
    .sort(
      (a, b) =>
        String(a[sortKey] ?? a.date ?? a.id).localeCompare(
          String(b[sortKey] ?? b.date ?? b.id),
          "pt-BR",
          { numeric: true },
        ) * (reverse ? -1 : 1),
    );
  offset = Math.min(
    offset,
    Math.max(0, Math.floor((data.length - 1) / 25) * 25),
  );
  const extras: Record<string, string[]> = {
    lots: ["Reservado", "Livre"],
    purchases: ["Pedido", "Recebido / pedido", "Total líquido"],
    orders: ["Situação", "Peças de estoque", "Peças da oficina"],
    plans: ["Próxima data", "Próximo km", "Situação"],
    warranties: ["Situação"],
  };
  const lines = data.slice(offset, offset + 25).map((r) => {
    const cells = visible.map((field) => cell(r, field));
    const buttons = [];
    if (page === "orders") cells.unshift(e(label("orders", r.id)));

    if (page === "assets" && cells.length) {
      const href = "#/frota/" + encodeURIComponent(r.id);
      cells[0] =
        '<a class="asset-open-link" href="' +
        e(href) +
        '" aria-label="Abrir histórico do ativo ' +
        e(r.plate) +
        '">' +
        cells[0] +
        "</a>";
      buttons.push(button("detail", r.id, "Ver histórico"));
    }
    if (page === "purchases") {
      if (db.role === "admin") buttons.push(button("deletePurchase",r.id,"Excluir erro"),button("cancelPurchase",r.id,"Cancelar"));
      cells.push(
        e((r.orderRef || r.id).slice(0, 8)),
        r.received + " / " + r.qty,
        money(purchaseValue(r)),
      );
      if (can(page) && r.received < r.qty)
        buttons.push(button("receive", r.id, "Receber"));
    }
    if (page === "orders") {
      if (db.role === "admin") buttons.push(button("deleteOrder",r.id,"Excluir erro"),button("cancelOrder",r.id,"Cancelar"));
      if (["admin","gerente"].includes(db.role) && isOpen(r.status) && !r.editPending &&
          !rows("payables").some(b => b.orderId === r.id && b.paid) &&
          !rows("payments").some(p => p.orderId === r.id))
        buttons.push(button("editOS",r.id,"Editar OS"));
      cells.push(
        e(display(r.status)),
        money(r.materials),
        money(r.directCost || 0),
      );
      if (
        ["admin", "gerente", "mecanico"].includes(db.role) &&
        isOpen(r.status) && !r.editPending
      )
        buttons.push(
          button("external", r.id, "Peça da oficina"),
          button("close", r.id, "Concluir"),
        );
      if (can("orders") && isOpen(r.status)) {
        if (r.status !== "em_execucao")
          buttons.push(button("start", r.id, "Iniciar"));

      }
    }
    if (page === "plans") {
      const p = plan(r);
      cells.push(
        fmtDate(p.end),
        p.target < 0 ? "—" : String(p.target),
        p.status,
      );
    }
    if (page === "lots")
      cells.push(
        String(r.reserved || 0),
        String(r.balance - (r.reserved || 0)),
      );
    if (page === "warranties") cells.push(warrantyState(r.endDate));
  
    if (["purchases", "orders", "lots"].includes(page))
      buttons.push(button("inspect", r.id, "Detalhes"));
    if (["assets", "parts", "suppliers"].includes(page) && can(page))
      buttons.push(button("edit", r.id, "Editar"));
    if (page === "lots" && db.role === "admin")
      buttons.push(button("adjust", r.id, "Ajustar"));
    if (
      page === "lots" &&
      r.balance > (r.reserved || 0) &&
      ["admin", "gerente", "comprador"].includes(db.role)
    )
      buttons.push(button("reserve", r.id, "Reservar"));
    if (page === "payments" && can("payments") && r.amount > (r.refunded || 0))
      buttons.push(button("refund", r.id, "Reembolsar"));
    if (page === "warranties" && can("warranties"))
      buttons.push(button("claim", r.id, "Reclamar"));
    if (
      page === "lots" &&
      r.balance > (r.reserved || 0) &&
      ["admin", "gerente", "mecanico"].includes(db.role)
    )
      buttons.push(button("consume", r.id, "Aplicar em OS"));
    return [...cells, buttons.join(" ")];
  });
  return (
    table(
      [...(page === "orders" ? ["Número da OS"] : []), ...visible.map((x) => x[1]), ...(extras[page] || []), "Ações"],
      lines,
      page === "assets"
        ? data.slice(offset, offset + 25).map(
            (r) =>
              ' data-act="detail" data-id="' +
              e(r.id) +
              '" tabindex="0" role="link" aria-label="Abrir histórico do ativo ' +
              e(r.plate) +
              '"',
          )
        : [],
    ) +
    '<div class="pager"><button id="prev" ' +
    (!offset ? "disabled" : "") +
    ">Anterior</button><small>" +
    (data.length ? offset + 1 : 0) +
    "–" +
    Math.min(data.length, offset + 25) +
    " de " +
    data.length +
    '</small><button id="next" ' +
    (offset + 25 >= data.length ? "disabled" : "") +
    ">Próxima</button></div>"
  );
}
function warrantyState(end: string) {
  if (!end) return "Não informada";
  const a = rows("settings")[0] || { nearDays: 30, midDays: 15, urgentDays: 7 };
  const n = (Date.parse(end) - Date.parse(today())) / 86400000;
  return n < 0
    ? "Vencida"
    : n <= a.nearDays
      ? "A vencer · " +
        n +
        " dias" +
        (n <= a.urgentDays ? " · urgente" : n <= a.midDays ? " · atenção" : "")
      : "Vigente";
}
function download(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function reportFile(csv: boolean) {
  const data = [...document.querySelectorAll("main section")].map((p) => ({
    titulo: p.querySelector("h2")?.textContent,
    linhas: [...p.querySelectorAll("tr")].map((r) =>
      [...r.cells].map((c) => c.textContent || ""),
    ),
  }));
  data.unshift({
    titulo: "Indicadores",
    linhas: [
      [
        "Período",
        sessionStorage.start || today().slice(0, 7) + "-01",
        sessionStorage.end || today(),
      ],
      ...[...document.querySelectorAll(".card")].map((c) => [
        c.firstChild?.textContent || "",
        c.querySelector("strong")?.textContent || "",
      ]),
    ],
  });
  const quote = (v: string) =>
    '"' + (/^[=+@-]/.test(v) ? "'" : "") + v.replace(/[\r\n\t]+/g, ' ').replaceAll('"', '""') + '"';
  download(
    "relatorio-" + today() + (csv ? ".csv" : ".json"),
    csv
      ? "\uFEFF" +
          data
            .map((s) =>
              [
                s.titulo,
                ...s.linhas.map((line) => line.map(quote).join(";")),
              ].join("\r\n"),
            )
            .join("\r\n\r\n")
      : JSON.stringify(data, null, 2),
    csv ? "text/csv" : "application/json",
  );
}
function render() {
  const main = $("main");
  if (asset) {
    main.innerHTML = assetDetails();
    $("#assetPdf").onclick = () => downloadAssetPdf();
    return;
  }
  const soon = new Date();
  soon.setDate(soon.getDate() + 7);
  const bills = rows("payables").filter(b => !b.paid && b.dueDate <= soon.toISOString().slice(0,10));
  const dueNotice = bills.length ? '<p class="notice" role="status">' + bills.length + ' conta(s) vencida(s) ou com vencimento nos próximos 7 dias. Consulte Pagamentos.</p>' : "";
  const head = dueNotice +
    '<span class="eyebrow">Central de operações</span><div class="toolbar"><h1>' +
    titles[page] +
    "</h1>" +
    (forms[page] && can(page)
      ? '<button id="add">+ Novo registro</button>'
      : "") +
    "</div>";
  if (["dashboard", "reports"].includes(page)) {
    main.innerHTML =
      head +
      (page === "dashboard" ? '<div class="install-area"><button id="installApp" type="button">Instalar aplicativo</button></div>' : '') +
      overview() +
      (page === "reports"
        ? '<div class="actions"><button id="csv">Exportar CSV</button><button id="json">Exportar JSON</button></div>'
        : "");
    if (page === "dashboard") $("#installApp").onclick = () => { installApp().catch(() => alert("Não foi possível abrir a instalação. Use o menu do navegador para instalar o aplicativo.")); };
    document.querySelectorAll<HTMLSelectElement>("[data-filter]").forEach(
      (f) =>
        (f.onchange = () => {
          sessionStorage.setItem("report-" + f.dataset.filter, f.value);
          render();
        }),
    );
    $("#preset").onchange = (ev) => {
      const p = (ev.target as HTMLSelectElement).value;
      if (!p) return;
      let end = today(),
        start = end.slice(0, 7) + "-01";
      if (p === "day") start = end;
      if (p === "previousDay") { const n = new Date(end + "T12:00:00Z"); n.setUTCDate(n.getUTCDate()-1); start = end = n.toISOString().slice(0,10); }
      if (p === "week" || p === "previousWeek") { const n = new Date(end + "T12:00:00Z"); n.setUTCDate(n.getUTCDate() - ((n.getUTCDay()+6)%7) - (p === "previousWeek" ? 7 : 0)); start = n.toISOString().slice(0,10); n.setUTCDate(n.getUTCDate()+6); end = n.toISOString().slice(0,10); }
      if (p === "previousYear") { const y = Number(end.slice(0,4))-1; start = y+"-01-01"; end = y+"-12-31"; }
      const d = new Date(start + "T12:00:00Z");
      if (p === "previous") {
        d.setUTCDate(0);
        end = d.toISOString().slice(0, 10);
        start = end.slice(0, 7) + "-01";
      }
      if (p === "90") {
        const n = new Date(end + "T12:00:00Z");
        n.setUTCDate(n.getUTCDate() - 89);
        start = n.toISOString().slice(0, 10);
      }
      if (p === "year") start = end.slice(0, 4) + "-01-01";
      sessionStorage.start = start;
      sessionStorage.end = end;
      load();
    };
    $("#period").onclick = () => {
      const a = ($("#start") as HTMLInputElement).value,
        b = ($("#end") as HTMLInputElement).value;
      if (a && b && a <= b) {
        sessionStorage.start = a;
        sessionStorage.end = b;
        load();
      } else alert("Informe um intervalo válido.");
    };
    if (page === "reports") {
      $("#csv").onclick = () => reportFile(true);
      $("#json").onclick = () => reportFile(false);
    }
    return;
  }
  if (page === "payments") {
    const unpaid = rows("payables").filter(b => !b.paid).sort((a,b) => a.dueDate.localeCompare(b.dueDate));
    const paid = rows("payables").filter(b => b.paid).sort((a,b) => a.dueDate.localeCompare(b.dueDate));
    const headers = ["OS", "Fornecedor", "Responsável/Oficina", "Valor", "Condição", "Forma de pg", "Vencimento", "Ação"];
    const cells = (b: Row, isPaid: boolean) => [
      e(billOrderNumber(b)), e(b.supplierName || "—"), e(b.responsible || "—"), money(b.amount), e(billCondition(b)),
      e(b.paymentMethod === "nao_informado" ? "Não informada" : display(b.paymentMethod || "Não informada")), fmtDate(b.dueDate),
      isPaid ? button("billDetail", b.id, "Ver relatório") : ["admin", "financeiro"].includes(db.role) ? button("payBill", b.id, "Marcar pago") : button("billDetail", b.id, "Ver relatório"),
    ];
    const rowLink = (b: Row) => ` data-act="billDetail" data-id="${e(b.id)}" tabindex="0" role="button" aria-label="Abrir relatório detalhado da cobrança de ${e(b.supplierName || "fornecedor")}"`;
    main.innerHTML = head + panel("Cobranças em aberto", '<div class="bill-table">' + table(headers, unpaid.map(b => cells(b, false)), unpaid.map(rowLink)) + '</div>') +
      panel("Contas pagas", '<div class="bill-table">' + table(headers, paid.map(b => cells(b, true)), paid.map(rowLink)) + '</div>') +
      panel("Pagamentos avulsos", table(["Data", "Valor", "Referência"], rows("payments").map(p => [fmtDate(p.date), money(p.amount), e(p.note)])));
    if (can("payments")) $("#add").onclick = () => add("payments");
    return;
  }
  if (page === "deletionLogs" && db.role === "admin") {
    main.innerHTML = head + panel("Histórico de exclusões e cancelamentos", table(["Ação","Tipo","Registro","Responsável","Data","Motivo","Valor pago"],rows("deletionLogs").map(r => [e(r.action || "excluir"),e(r.kind || "orders"),e(r.targetId || r.orderId),e(r.name || r.actor),e(r.eventDate || "—"),e(r.reason),money(r.amountPaid || 0)]))) +
      panel("Estorno",table(["Registro","Fornecedor ou oficina","Valor","Situação","Ação"],rows("refundRequests").map(r => [e(r.targetId),e(r.supplier),money(r.amountPaid),e(r.status),r.status === "pendente" ? button("settleRefund",r.id,"Confirmar devolução") : ""]))) +
      panel("Reset geral",'<p>Apaga frota, ordens, compras, estoque, pagamentos e demais registros operacionais. Usuários, permissões e este log permanecem. Configure a senha de exclusão geral em Configurações.</p><button data-act="resetAll" type="button">Resetar registros operacionais</button>');
    return;
  }
  if (page === "members") {
    main.innerHTML = head + panel("Usuários", '<p>Altere a função e o acesso de cada usuário. As permissões seguem a função selecionada.</p>' + table(["E-mail", "Função", "Acesso", "Ação"], rows("members").map((member) => [e(member.email || "—"), e(display(member.role)), member.active ? "Ativo" : "Desativado", button("editMember", member.id, "Editar permissões")])));
    return;
  }
  if (page === "settings") {
    main.innerHTML =
      head +
      '<div class="actions"><button data-act="logout" type="button">Sair da conta</button></div>' +
      panel(
        "Acesso da equipe",
        "<p>Empresa <b>" +
          e(db.org) +
          "</b> · Perfil <b>" +
          e(db.role) +
          "</b></p><p>Depois do primeiro administrador, a equipe recebe acesso por convite de e-mail. O app cria o vínculo automaticamente após a pessoa confirmar o e-mail.</p>",
      ) +
      (db.role === "admin"
        ? panel("Senha de exclusão geral",'<p>Defina uma senha própria para o reset geral. Cada criação ou troca fica registrada no Log de exclusão.</p><button data-act="resetPassword" type="button">Criar ou alterar senha</button>') + panel(
            "Cópia de segurança",
            '<p>Exporta os registros operacionais da empresa. Guarde o arquivo em local protegido.</p><button id="backup">Exportar dados JSON</button><p id="backupStatus" role="status"></p>',
          )
        : "");
    if (db.role === "admin") {
      main.insertAdjacentHTML(
        "beforeend",
        panel(
          "Acesso por e-mail",
          '<p>Convide pelo e-mail. A pessoa precisa confirmar esse endereço antes do primeiro acesso.</p><button id="invitePerson">Autorizar e-mail</button>' +
            table(["E-mail","Perfil","Situação","Ação"], rows("invites").map((invite) => [
              e(invite.email), e(display(invite.role)), invite.active ? "Ativo" : "Revogado",
              button("toggleInvite", invite.id, invite.active ? "Revogar" : "Reativar")
            ]))
        )
      );
      $("#invitePerson").onclick = () => modal(
        "Autorizar acesso por e-mail",
        forms.invites,
        (v) => db.create("invites", { email: v.email.toLowerCase(), role: v.role, active: true })
      );
      if (!document.querySelector("#alerts")) main.insertAdjacentHTML(
        "beforeend",
        panel(
          "Janelas de alerta",
          '<p>Antecedência em dias para vencimentos de garantia.</p><button id="alerts">Configurar prazos</button>',
        ),
      );
      $("#alerts").onclick = () =>
        modal(
          "Faixas de vencimento",
          [
            ["nearDays", "Aviso inicial", "positive"],
            ["midDays", "Atenção", "positive"],
            ["urgentDays", "Urgente", "positive"],
          ],
          (v) => controls.saveAlerts(v.nearDays, v.midDays, v.urgentDays),
          rows("settings")[0] || { nearDays: 30, midDays: 15, urgentDays: 7 },
        );
    }
    if (db.role === "admin")
      $("#backup").onclick = async () => {
        try {
          $("#backupStatus").textContent = "Lendo registros…";
          const data = Object.fromEntries(
            await Promise.all(
              collections.map(async (k) => [k, await db.list(k)]),
            ),
          );
          download(
            "patio-" + db.org + "-" + today() + ".json",
            JSON.stringify({
              version: 1,
              project: db.settings.VITE_FIREBASE_PROJECT_ID,
              org: db.org,
              exportedAt: new Date().toISOString(),
              data,
            }),
            "application/json",
          );
          $("#backupStatus").textContent = "Cópia exportada.";
        } catch (x) {
          $("#backupStatus").textContent = err(x);
        }
      };
    return;
  }
  main.innerHTML =
    head +
    (page === "purchases" && can("parts") ? '<button id="newPart">Cadastrar peça</button>' : '') +
    (location.hash.includes("&f=")
      ? "<p>Filtro do painel · " +
        e(new URLSearchParams(location.hash.split("?")[1]).get("f")) +
        ' <a href="#/' +
        routes[page] +
        '?q=">Limpar</a></p>'
      : "") +
    '<section class="panel"><div class="filters"><label>Pesquisar<input id="search" type="search" value="' +
    e(sessionStorage.getItem("q-" + page) || "") +
    '" placeholder="Buscar nos registros"></label><label>Ordenar por<select id="sort">' +
    (
      forms[page] || [
        ["date", "Entrada"],
        ["balance", "Saldo"],
      ]
    )
      .map((f) => '<option value="' + f[0] + '">' + f[1] + "</option>")
      .join("") +
    '</select></label><button class="link" id="direction">Inverter ordem</button></div><div id="grid"></div></section>' +
    (page === "lots" ? inventoryMoves() : "") +
    (page === "warranties" && allowed("purchases")
      ? panel(
          "Garantias de compra",
          table(
            ["Peça", "Marca", "Nota fiscal", "Término", "Situação"],
            rows("purchases")
              .filter((p) => p.received > 0)
              .map((p) => [
                e(label("parts", p.partId)),
                e(p.brand),
                e(p.invoice),
                fmtDate(p.warranty),
                warrantyState(p.warranty) +
                  (p.warranty && can("warranties")
                    ? " " + button("claimPurchase", p.id, "Reclamar")
                    : ""),
              ]),
          ),
        )
      : "");
  if (page === "assets" && db.role === "admin") {
    const btn = document.createElement("button");
    btn.textContent = "Importar CSV";
    btn.onclick = importDialog;
    $(".toolbar").append(btn);
  }
  if (page === "lots") {
    main.insertAdjacentHTML(
      "beforeend",
      panel(
        "Reservas por OS",
        table(
          ["OS", "Lote", "Reservado", "Restante", "Ações"],
          rows("reservations")
            .filter((r) => r.remaining > 0)
            .map((r) => [
              e(label("orders", r.orderId)),
              e(r.lotId),
              r.qty,
              r.remaining,
              (["admin", "comprador", "gerente"].includes(db.role)
                ? button("release", r.id, "Liberar")
                : "") +
                (["admin", "gerente", "mecanico"].includes(db.role)
                  ? button("applyReserved", r.id, "Aplicar reserva")
                  : ""),
            ]),
        ),
      ),
    );
    if (allowed("inventoryControls"))
      main.insertAdjacentHTML(
        "beforeend",
        panel(
          "Histórico de ajustes e reservas",
          table(
            ["Data", "Operação", "Lote", "Quantidade", "Motivo"],
            rows("inventoryControls").map((r) => [
              fmtDate(r.date),
              e(display(r.kind)),
              e(r.lotId),
              r.qty,
              e(r.reason),
            ]),
          ),
        ),
      );
  }
  if (page === "warranties" && allowed("warrantyClaims"))
    main.insertAdjacentHTML(
      "beforeend",
      panel(
        "Reclamações",
        table(
          ["Data", "Origem", "Motivo", "Situação", "Resultado", "Ação"],
          rows("warrantyClaims").map((r) => [
            fmtDate(r.date),
            e(r.warrantyId),
            e(r.reason),
            e(r.status),
            e(r.resolution),
            r.status === "aberta" && can("orders")
              ? button("closeClaim", r.id, "Encerrar")
              : "",
          ]),
        ),
      ),
    );
  if (page === "payments")
    main.insertAdjacentHTML(
      "beforeend",
      panel(
        "Reembolsos efetivados",
        table(
          ["Data", "Pagamento", "Valor", "Motivo"],
          rows("refunds").map((r) => [
            fmtDate(r.date),
            e(r.paymentId),
            money(r.amount),
            e(r.reason),
          ]),
        ),
      ),
    );
  if (page === "purchases" && can("parts")) $("#newPart").onclick = () => add("parts");
  if (can(page) && forms[page]) $("#add").onclick = () => add(page);
  const s = $("#sort") as HTMLSelectElement;
  if (page === "lots") s.value = "date";
  sortKey = s.value;
  const draw = () => {
    $("#grid").innerHTML = grid();
    $("#prev").onclick = () => {
      offset -= 25;
      draw();
    };
    $("#next").onclick = () => {
      offset += 25;
      draw();
    };
  };
  $("#search").oninput = (ev) => {
    sessionStorage.setItem("q-" + page, (ev.target as HTMLInputElement).value);
    offset = 0;
    draw();
  };
  s.onchange = () => {
    sortKey = s.value;
    draw();
  };
  $("#direction").onclick = () => {
    reverse = !reverse;
    draw();
  };
  draw();
}
document.addEventListener("click", (ev) => {
  const b = (ev.target as HTMLElement).closest<HTMLElement>("[data-act]");
  if (b?.dataset.act === "logout") { void db.logout(); return; }
  if (b) action(b.dataset.act!, b.dataset.id!);
});
document.addEventListener("keydown", (ev) => {
  if (ev.key !== "Enter" && ev.key !== " ") return;
  if ((ev.target as HTMLElement).closest("button, a")) return;
  const row = (ev.target as HTMLElement).closest<HTMLTableRowElement>(
    'tr[data-act="detail"], tr[data-act="billDetail"]',
  );
  if (!row) return;
  ev.preventDefault();
  action(row.dataset.act!, row.dataset.id!);
});
window.addEventListener("hashchange", () => {
  document.querySelector("aside")?.classList.remove("open");
  document.body.classList.remove("drawer-open");
  offset = 0;
  load();
});
let edgeTouch: {x: number; y: number} | null = null;
document.addEventListener("touchstart", event => {
  if (innerWidth <= 760 && event.touches.length === 1) {
    const touch = event.touches[0];
    if (touch.clientX <= 22 || document.body.classList.contains("drawer-open")) edgeTouch = {x: touch.clientX, y: touch.clientY};
    else edgeTouch = null;
  }
}, {passive: true});
document.addEventListener("touchend", event => {
  if (!edgeTouch || !event.changedTouches.length) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - edgeTouch.x;
  const dy = Math.abs(touch.clientY - edgeTouch.y);
  edgeTouch = null;
  if (dy > 70) return;
  if (dx > 65 && touch.clientX > 75) {
    document.querySelector("aside")?.classList.add("open");
    document.body.classList.add("drawer-open");
  } else if (dx < -65) {
    document.querySelector("aside")?.classList.remove("open");
    document.body.classList.remove("drawer-open");
  }
}, {passive: true});
db.observe(gate);
function importDialog() {
  const d = document.createElement("dialog");
  document.body.append(d);
  d.innerHTML =
    '<h2>Importar frota</h2><p>Use até 50 linhas por arquivo, separadas por ponto e vírgula. Deixe km vazio quando inaplicável.</p><button class="link" id="model">Baixar modelo CSV</button><label>Arquivo CSV<input type="file" accept=".csv,text/csv"></label><div id="preview" role="status"></div><div class="actions"><button disabled id="apply">Importar ativos</button><button class="link" id="cancel">Fechar</button></div>';
  d.onclose = () => d.remove();
  d.showModal();
  let data: ReturnType<typeof parseFleet> = [];
  const btn = d.querySelector<HTMLButtonElement>("#apply")!;
  $("#model").onclick = () =>
    download(
      "modelo-frota.csv",
      fleetHeader +
        "\nABC1D23;caminhao;Modelo exemplo;01;100000;" +
        today() +
        ";ativo",
      "text/csv",
    );
  const input = d.querySelector("input")!;
  input.onchange = async () => {
    btn.disabled = true;
    try {
      data = parseFleet(await input.files![0].text());
      if (data.some((r) => item("assets", r.plate)))
        throw Error("Arquivo contém placa já cadastrada.");
      $("#preview").innerHTML = table(
        ["Placa", "Modelo", "Tipo"],
        data.map((r) => [e(r.plate), e(r.model), e(r.type)]),
      );
      btn.disabled = false;
    } catch (x) {
      $("#preview").textContent = err(x);
    }
  };
  $("#cancel").onclick = () => d.close();
  btn.onclick = async () => {
    btn.disabled = true;
    try {
      await db.importFleet(data);
      d.close();
      await load();
    } catch (x) {
      $("#preview").textContent = err(x);
      btn.disabled = false;
    }
  };
}
function purchaseDialog() {
  const d = document.createElement("dialog");
  document.body.append(d);
  const shared = forms.purchases.filter(([k]) =>
    ["supplierId", "invoice", "date"].includes(k),
  );
  const paymentFields: Field[] = [
    ["responsible", "Responsável pela compra", "text"],
    ["paymentMethod", "Forma de pagamento", "select", "pix|dinheiro|transferencia|boleto|cartao"],
    ["installments", "Parcelas (1 para à vista, até 12)", "positive"],
    ["dueDate", "Vencimento / primeira parcela", "date"]
  ];
  const lineFields: Field[] = [
    ...forms.purchases.filter(([k]) => !shared.some((f) => f[0] === k)),
    ["discount", "Desconto da linha (R$)", "money"],
    ["freight", "Frete da linha (R$)", "money"],
  ];
  d.innerHTML =
    '<h2>Novo pedido de compra</h2><form><div class="fields">' +
    shared.map((f) => fieldHTML(f)).join("") + paymentFields.map(f => fieldHTML(f, f[0] === "installments" ? 1 : f[0] === "responsible" ? db.email : undefined)).join("") +
    '</div><div id="lines"></div><button class="link" type="button" id="another">+ Adicionar item</button><p id="total"></p><p class="error" role="alert"></p><div class="actions"><button>Registrar pedido</button><button class="link" type="button" id="back">Voltar</button></div></form>';
  const supplier = d.querySelector<HTMLSelectElement>('[name=supplierId]')!;
  supplier.add(new Option("Cadastrar novo fornecedor…", "__novo"));
  const supplierName = document.createElement("input");
  supplierName.placeholder = "Nome do novo fornecedor";
  supplierName.setAttribute("aria-label", supplierName.placeholder);
  supplierName.maxLength = 250;
  supplierName.hidden = true;
  supplier.after(supplierName);
  supplier.onchange = () => {
    supplierName.hidden = supplier.value !== "__novo";
    supplierName.required = !supplierName.hidden;
  };
  const f = d.querySelector("form")!,
    lines = d.querySelector("#lines")!;
  let dirty = false,
    busy = false;
  const values = (el: Element, fields: Field[]) =>
    Object.fromEntries(
      fields.map(([k, , type]) => {
        const s = el
          .querySelector<HTMLInputElement>("[name=" + k + "]")!
          .value.trim();
        return [
          k,
          ["money", "optionalMoney"].includes(type)
            ? Math.round(Number(s) * 100)
            : type === "positive"
              ? Number(s)
              : s,
        ];
      }),
    );
  const getLines = () =>
    [...lines.children].map((el) => values(el, lineFields));
  const total = () => {
    $("#total").textContent =
      "Total do pedido · " +
      money(getLines().reduce((v, row) => v + purchaseValue(row), 0));
  };
  function newLine() {
    if (lines.children.length >= 25) return;
    const el = document.createElement("fieldset");
    el.innerHTML =
      '<legend>Item do pedido</legend><div class="fields">' +
      lineFields.map((f) => fieldHTML(f)).join("") +
      '</div><button type="button" class="link">Remover item</button>';
    el.querySelector("button")!.onclick = () => {
      if (lines.children.length > 1) {
        dirty = true;
        el.remove();
        total();
      }
    };
    lines.append(el);
    total();
  }
  newLine();
  d.showModal();
  $("#another").onclick = () => {
    dirty = true;
    newLine();
  };
  f.oninput = () => {
    dirty = true;
    total();
  };
  const back = () => {
    if (!busy && (!dirty || confirm("Descartar pedido em edição?"))) d.close();
  };
  $("#back").onclick = back;
  d.oncancel = (ev) => {
    ev.preventDefault();
    back();
  };
  d.onclose = () => d.remove();
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    if (busy) return;
    busy = true;
    const submit = f.querySelector<HTMLButtonElement>("button:not([type])")!;
    submit.disabled = true;
    try {
      const context = values(f, shared),
        items = getLines();
      if (
        items.some(
          (r) => Number(r.discount) > Number(r.qty) * Number(r.unitCost),
        )
      )
        throw Error("O desconto supera o valor dos itens da linha.");
      const name = supplierName.value.trim();
      const known = supplier.value === "__novo" && rows("suppliers").find(r => r.name.toLowerCase() === name.toLowerCase());
      if (known) context.supplierId = known.id;
      const terms = values(f, paymentFields);
      if (Number(terms.installments) > 12) throw Error("Informe até 12 parcelas.");
      await db.purchaseLines(
        items.map((r) => ({
          ...context,
          ...r,
          supplierName: context.supplierId === "__novo" ? name : label("suppliers", String(context.supplierId)),
        })), context.supplierId === "__novo" ? name : undefined, terms as {responsible: string; installments: number; dueDate: string; paymentMethod: string},
      );
      d.close();
      await load();
    } catch (x) {
      d.querySelector(".error")!.textContent = err(x);
    } finally {
      busy = false;
      submit.disabled = false;
    }
  };
}
function paymentStatus(order: Row) {
  const paid = rows("payments").filter(p => p.orderId === order.id).reduce((sum, p) => sum + p.amount - (p.refunded || 0), 0);
  return paid <= 0 ? "Sem pagamento registrado" : paid >= order.labor + order.materials + (order.directCost || 0) ? "Pago" : "Pago parcialmente";
}
function inspect(id: string) {
  const r = item(page, id)!;
  const d = document.createElement("dialog");
  document.body.append(d);
  d.onclose = () => d.remove();
  let html = "";
  if (page === "orders") {
    html =
      table(
        ["Campo", "Registro"],
        [...forms.orders.map((f) => [e(f[1]), f[0] === "executorName" ? e(r.executorName || r.executor) : cell(r, f)]),
         ["Km de saída", e(r.exitKm >= 0 ? r.exitKm : "—")],
         ...(db.role === "mecanico" ? [] : [["Pagamento", paymentStatus(r)]])],
      ) +
      panel(
        "Peças do estoque",
        table(
          ["Data", "Peça / lote", "Fornecedor", "Preço unitário", "Quantidade", "Devolvidas"],
          rows("movements")
            .filter((m) => m.orderId === id && m.kind === "consumo")
            .map((m) => { const lot = item("lots", m.lotId); return [fmtDate(m.date), e(label("parts", lot?.partId) + " · " + m.lotId), e(item("purchases",m.purchaseId)?.supplierName || "—"), money(lot?.unitCost || 0), m.qty, m.reversed || 0]; }),
        ),
      ) +
      panel(
        "Materiais da oficina",
        table(
          ["Peça", "Marca", "Fornecedor", "Quantidade", "Preço unitário", "Total"],
          rows("externalItems")
            .filter((x) => x.orderId === id)
            .map((x) => [
              e(x.name),
              e(x.brand), e(x.supplierName || (r.mode === "externa" ? r.executorName || r.location : "—")),
              x.qty, money(x.unitCost),
              money(x.qty * x.unitCost),
            ]),
        ),
      ) +
      "<p>Custo da OS · <b>" +
      money(r.materials + r.labor + (r.directCost || 0)) +
      "</b></p>";
  } else if (page === "purchases") {
    const siblings = rows("purchases").filter((x) =>
      r.orderRef ? x.orderRef === r.orderRef : x.id === id,
    );
    html =
      "<p>" +
      e(r.supplierName || label("suppliers", r.supplierId)) +
      " · " +
      fmtDate(r.date) +
      " · NF " +
      e(r.invoice || "—") +
      "</p>" +
      table(
        ["Peça", "Marca", "Pedida", "Recebida", "Desconto", "Frete", "Total"],
        siblings.map((p) => [
          e(label("parts", p.partId)),
          e(p.brand),
          p.qty,
          p.received,
          money(p.discount || 0),
          money(p.freight || 0),
          money(purchaseValue(p)),
        ]),
      ) +
      "<p>Total líquido · <b>" +
      money(siblings.reduce((s, p) => s + purchaseValue(p), 0)) +
      "</b></p>" +
      panel(
        "Entregas",
        table(
          ["Data", "Lote", "Recebido"],
          rows("lots")
            .filter((l) => siblings.some((p) => p.id === l.purchaseId))
            .map((l) => [fmtDate(l.date), e(l.id), l.received]),
        ),
      ) +
      panel(
        "Pagamentos vinculados",
        table(
          ["Data", "Valor"],
          rows("payments")
            .filter((v) => siblings.some((p) => p.id === v.purchaseId))
            .map((v) => [fmtDate(v.date), money(v.amount)]),
        ),
      );
  } else {
    const p = item("purchases", r.purchaseId);
    html =
      "<p>" +
      e(label("parts", r.partId)) +
      " · " +
      e(r.id) +
      "</p>" +
      table(
        ["Origem", "Valor"],
        [
          ["Compra", e(r.purchaseId)],
          [
            "Fornecedor",
            e(
              p?.supplierName ||
                label("suppliers", p?.supplierId) ||
                "Restrito",
            ),
          ],
          ["Marca", e(p?.brand || "—")],
          ["Garantia do lote", fmtDate(p?.warranty)],
          ["Custo unitário", money(r.unitCost)],
          ["Saldo", r.balance],
        ],
      );
  }
  d.innerHTML =
    "<h2>" + e(label(page, id)) + "</h2>" + html + "<button>Fechar</button>";
  d.querySelector("button")!.onclick = () => d.close();
  d.showModal();
}
function globalSearch() {
  const d = document.createElement("dialog");
  document.body.append(d);
  d.onclose = () => d.remove();
  d.innerHTML =
    '<h2>Busca geral</h2><label>Placa, frota, chassi, peça, fornecedor, OS ou nota fiscal<input id="globalTerm" type="search" minlength="2" required></label><div class="actions"><button id="goSearch">Buscar</button><button class="link" id="endSearch">Fechar</button></div><div id="matches" role="status"></div>';
  d.showModal();
  $("#endSearch").onclick = () => d.close();
  const search = async () => {
    const q = ($("#globalTerm") as HTMLInputElement).value.trim();
    if (q.length < 2) return;
    const normalize = (v: string) =>
      v
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
    $("#matches").textContent = "Buscando…";
    try {
      const result = await Promise.all(
        ["assets", "parts", "suppliers", "orders", "purchases"]
          .filter(allowed)
          .map(async (k) => {
            const data = await db.list(k);
            return data
              .filter((r) =>
                normalize(
                  [
                    r.id,
                    ...Object.entries(r)
                      .filter(
                        ([key]) => !["createdBy", "updatedBy"].includes(key),
                      )
                      .map(([, v]) => (typeof v === "string" ? v : "")),
                  ].join(" "),
                ).includes(normalize(q)),
              )
              .slice(0, 25)
              .map(
                (r) =>
                  '<p><a href="#/' +
                  routes[k] +
                  (k === "assets"
                    ? "/" + encodeURIComponent(r.id)
                    : "?q=" + encodeURIComponent(r.id)) +
                  '">' +
                  titles[k] +
                  " · " +
                  e(r.plate || r.name || r.invoice || r.description || r.id) +
                  "</a></p>",
              )
              .join("");
          }),
      );
      if (!d.open) return;
      $("#matches").innerHTML =
        result.join("") || "<p>Nenhum registro encontrado.</p>";
      d.querySelectorAll("a").forEach((a) => (a.onclick = () => d.close()));
    } catch (x) {
      if (d.open) $("#matches").textContent = err(x);
    }
  };
  $("#goSearch").onclick = search;
  $("#globalTerm").onkeydown = (ev) => {
    if (ev.key === "Enter") search();
  };
}

let reminderDay = today();
setInterval(() => {
  const day = today();
  if (active && day !== reminderDay && !document.querySelector("dialog[open]")) {
    reminderDay = day;
    void load();
  }
}, 60000);
