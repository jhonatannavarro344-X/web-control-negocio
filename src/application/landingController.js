export function createLandingController(data, { whatsappAdapter, videoAdapter }) {
    return {
        getWhatsAppUrl() {
            return whatsappAdapter.buildUrl(data.whatsapp.phone, data.whatsapp.defaultMessage);
        },
        getCopyText() {
            return `${data.brand} — $${data.priceUsd} USD (${data.priceNote})`;
        },
        getVideoConfig() {
            const video = data.video || {};
            const fallbackText =
                video.placeholderText ||
                "Conecta tu ID de YouTube en src/domain/productData.js cuando subas el video demo.";

            return videoAdapter.buildEmbed(
                {
                    localSrc: video.localSrc || "",
                    youtubeId: video.youtubeId || "",
                    placeholderText: fallbackText
                },
                fallbackText
            );
        },
        getAmbientVideoConfig() {
            const video = data.video || {};
            return {
                src: video.ambientSrc || "./assets/video/ambiente-mostrador.mp4",
                caption: video.ambientCaption || "Menos tiempo buscando precios, más tiempo atendiendo."
            };
        },
        getModules() {
            return data.modules;
        },
        getLicenses() {
            return data.licenses;
        },
        getFaq() {
            return data.faq;
        }
    };
}
