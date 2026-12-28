const VIDEO_EXT_REGEX = /\.(mp4|webm|ogg)$/i;

export const videoAdapter = {
    buildEmbed(videoConfigOrSource = {}, fallbackTextArg = "Video no disponible.") {
        const isObject = typeof videoConfigOrSource === "object" && videoConfigOrSource !== null;
        const localSrc = isObject ? (videoConfigOrSource.localSrc || "").trim() : "";
        const rawSource = isObject ? (videoConfigOrSource.youtubeId || "").trim() : String(videoConfigOrSource || "").trim();
        const fallbackText = isObject
            ? (videoConfigOrSource.placeholderText || fallbackTextArg)
            : fallbackTextArg;

        const youtubeEmbedUrl = rawSource && !VIDEO_EXT_REGEX.test(rawSource) && !rawSource.startsWith("./") && !rawSource.startsWith("/")
            ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(rawSource)}`
            : null;

        if (localSrc && (localSrc.startsWith("./") || localSrc.startsWith("/") || VIDEO_EXT_REGEX.test(localSrc))) {
            return {
                mode: "video",
                src: localSrc,
                fallbackIframeSrc: youtubeEmbedUrl
            };
        }

        if (rawSource && (rawSource.startsWith("./") || rawSource.startsWith("/") || VIDEO_EXT_REGEX.test(rawSource))) {
            return {
                mode: "video",
                src: rawSource,
                fallbackIframeSrc: null
            };
        }

        if (youtubeEmbedUrl) {
            return {
                mode: "iframe",
                src: youtubeEmbedUrl
            };
        }

        return {
            mode: "placeholder",
            text: fallbackText
        };
    },

    buildAmbient(videoConfig = {}) {
        const ambientSrc = String(videoConfig?.ambientSrc || "./assets/video/ambiente-mostrador.mp4").trim();
        const isValidLocal = ambientSrc.startsWith("./") || ambientSrc.startsWith("/") || VIDEO_EXT_REGEX.test(ambientSrc);
        return {
            enabled: isValidLocal,
            src: isValidLocal ? ambientSrc : "",
            caption: String(videoConfig?.ambientCaption || "Menos tiempo buscando precios, más tiempo atendiendo.").trim()
        };
    }
};
