(() => {
  const overlay = document.getElementById("intro-negocio");
  const video = document.getElementById("intro-video");
  const btn = document.getElementById("btn-saltar-intro");
  if (!overlay || !video || !btn) return;

  const KEY = "control_negocio_intro_vista";
  if (sessionStorage.getItem(KEY) === "1") {
    overlay.classList.add("is-hidden");
    return;
  }

  const cerrarIntro = () => {
    sessionStorage.setItem(KEY, "1");
    overlay.classList.add("is-hidden");
    video.pause();
  };

  btn.addEventListener("click", cerrarIntro);
  video.addEventListener("ended", cerrarIntro);
})();
