import { useEffect } from "react";
import "./GoogleTranslate.css";

const GoogleTranslate = () => {
    useEffect(() => {
        if (document.getElementById("google-translate-script")) {
            return;
        }

        window.googleTranslateElementInit = () => {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: "en",
                    includedLanguages: [
                        "en",  // English
                        "nl",  // Dutch
                        "es",  // Spanish
                        "it",  // Italian
                        "pt",  // Portuguese
                        "zh-CN", // Chinese (Simplified)
                        "zh-TW", // Chinese (Traditional)
                        "ja",  // Japanese
                        "ko",  // Korean
                        "hi",  // Hindi
                        "gu",  // Gujarati
                        "mr",  // Marathi
                        "bn",  // Bengali
                        "ar",  // Arabic
                        "tr",  // Turkish
                        "uk",  // Ukrainian
                        "sv",  // Swedish
                        "da",  // Danish
                        "no",  // Norwegian
                        "fi",  // Finnish
                        "he",  // Hebrew
                        "th",  // Thai
                        "id",  // Indonesian
                        "ur",  // Urdu
                        "fa",  // Persian
                        "ro",  // Romanian
                        "cs",  // Czech
                        "hr",  // Croatian
                        "sr",  // Serbian
                        "sk",  // Slovak
                        "sl"   // Slovenian
                    ].join(","),
                    autoDisplay: false
                },
                "google_translate_element"
            );
        };

        // Load the widget only when the visitor first interacts with the page
        const events = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"];
        const removeListeners = () =>
            events.forEach((name) => window.removeEventListener(name, loadScript));

        function loadScript() {
            removeListeners();
            if (document.getElementById("google-translate-script")) return;

            const script = document.createElement("script");
            script.id = "google-translate-script";
            script.src =
                "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
            document.body.appendChild(script);
        }

        // Returning visitors who already chose a language get it right away
        if (document.cookie.includes("googtrans=")) {
            loadScript();
        } else {
            events.forEach((name) =>
                window.addEventListener(name, loadScript, { passive: true })
            );
        }

        return removeListeners;
    }, []);

    return <div id="google_translate_element"></div>;
};

export default GoogleTranslate;