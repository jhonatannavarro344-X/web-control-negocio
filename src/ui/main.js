import { PRODUCT_DATA } from "../domain/productData.js";
import { createLandingController } from "../application/landingController.js";
import { whatsappAdapter } from "../infrastructure/whatsappAdapter.js";
import { videoAdapter } from "../infrastructure/videoAdapter.js";

const controller = createLandingController(PRODUCT_DATA, { whatsappAdapter, videoAdapter });

// 1. Enlaces de WhatsApp
const waUrl = controller.getWhatsAppUrl();
["wa-top", "wa-hero"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl;
});

// 2. Renderizado de Video con diagnóstico real y fallback seguro
const videoSlot = document.getElementById("video-slot");
if (videoSlot) {
    const videoCfg = controller.getVideoConfig();
    console.log("VIDEO_CFG =>", videoCfg);

    const renderIframe = (src) => {
        const iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        iframe.title = "Demo Control de Negocio";
        iframe.style.cssText = "width:100%; aspect-ratio:16/9; border:0; border-radius:12px;";
        videoSlot.replaceChildren(iframe);
    };

    const localCandidate = videoCfg.src || PRODUCT_DATA.video?.localSrc || "./assets/video/demo-almacen.mp4";

    if (videoCfg.mode === "video" || (videoCfg.mode === "placeholder" && localCandidate)) {
        const videoEl = document.createElement("video");
        videoEl.controls = true;
        videoEl.playsInline = true;
        videoEl.preload = "metadata";
        videoEl.style.cssText = "width:100%; max-width:960px; max-height:70vh; margin:0 auto; border-radius:12px; display:block; object-fit:contain; background:#000;";

        videoEl.src = localCandidate;

        videoEl.addEventListener("error", () => {
            if (videoCfg.fallbackIframeSrc) {
                renderIframe(videoCfg.fallbackIframeSrc);
            } else {
                const p = document.createElement("p");
                p.className = "lead";
                p.textContent = `No cargó el video en ${localCandidate}. Revisa el archivo en assets/video/.`;
                videoSlot.replaceChildren(p);
            }
        });

        videoSlot.replaceChildren(videoEl);
    } else if (videoCfg.mode === "iframe") {
        renderIframe(videoCfg.src);
    } else {
        const p = document.createElement("p");
        p.className = "lead";
        p.textContent = videoCfg.text;
        videoSlot.replaceChildren(p);
    }
}

// 2b. Video secundario limpio debajo de la demo
const pipEl = document.querySelector(".video-pip");
const pipVideoEl = pipEl?.querySelector(".video-pip__media");
const ambientSrc = PRODUCT_DATA.video?.ambientSrc || "./assets/video/ambiente-mostrador.mp4";

if (pipEl && pipVideoEl) {
    pipVideoEl.src = ambientSrc;
    pipVideoEl.addEventListener("error", () => {
        pipEl.hidden = true;
    });
    pipVideoEl.addEventListener("loadeddata", () => {
        pipEl.hidden = false;
        pipVideoEl.play?.().catch(() => { });
    });
}

// 3. Módulos interactivos
const modules = controller.getModules();
const tabsEl = document.getElementById("module-tabs");
const panelEl = document.getElementById("module-panel");

function renderModule(index) {
    const current = modules[index];
    if (!current || !panelEl || !tabsEl) return;
    panelEl.innerHTML = `<h3>${current.title}</h3><p class="lead">${current.summary}</p>`;
    [...tabsEl.children].forEach((btn, i) => btn.setAttribute("aria-selected", String(i === index)));
}

if (tabsEl && modules.length > 0) {
    const fragment = document.createDocumentFragment();
    modules.forEach((mod, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab";
        btn.role = "tab";
        btn.textContent = mod.title;
        btn.addEventListener("click", () => renderModule(i));
        fragment.appendChild(btn);
    });
    tabsEl.appendChild(fragment);
    renderModule(0);
}

// 4. Licencias y FAQ
function renderDetailsList(containerId, items, titleKey, bodyKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        const p = document.createElement("p");
        summary.textContent = item[titleKey];
        p.textContent = item[bodyKey];
        details.append(summary, p);
        fragment.appendChild(details);
    });
    container.replaceChildren(fragment);
}

renderDetailsList("license-details", controller.getLicenses(), "title", "body");
renderDetailsList("faq-list", controller.getFaq(), "q", "a");

// 5. Copiar referencia
const copyBtn = document.getElementById("btn-copy-ref");
const copyStatus = document.getElementById("copy-status");
copyBtn?.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(controller.getCopyText());
        if (copyStatus) copyStatus.textContent = "Referencia copiada.";
    } catch {
        if (copyStatus) copyStatus.textContent = "No se pudo copiar automáticamente.";
    }
});

// 6. Lightbox
const lightbox = document.getElementById("lightbox");
document.getElementById("btn-open-banner")?.addEventListener("click", () => lightbox?.showModal());
document.getElementById("btn-close-lightbox")?.addEventListener("click", () => lightbox?.close());

// 7. Animaciones al hacer scroll
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("is-visible");
                observer.unobserve(e.target);
            }
        });
    },
    { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
