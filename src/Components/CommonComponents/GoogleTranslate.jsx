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
                        "de",  // German
                        "fr",  // French
                        "nl",  // Dutch
                        "es",  // Spanish
                        "it",  // Italian
                        "pt",  // Portuguese
                        "ru",  // Russian
                        "zh-CN", // Chinese (Simplified)
                        "zh-TW", // Chinese (Traditional)
                        "ja",  // Japanese
                        "ko",  // Korean
                        "hi",  // Hindi
                        "gu",  // Gujarati
                        "mr",  // Marathi
                        "bn",  // Bengali
                        "ta",  // Tamil
                        "te",  // Telugu
                        "ar",  // Arabic
                        "tr",  // Turkish
                        "pl",  // Polish
                        "uk",  // Ukrainian
                        "sv",  // Swedish
                        "da",  // Danish
                        "no",  // Norwegian
                        "fi",  // Finnish
                        "el",  // Greek
                        "he",  // Hebrew
                        "th",  // Thai
                        "vi",  // Vietnamese
                        "id",  // Indonesian
                        "ms",  // Malay
                        "ur",  // Urdu
                        "fa",  // Persian
                        "ro",  // Romanian
                        "cs",  // Czech
                        "hu",  // Hungarian
                        "bg",  // Bulgarian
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

        const script = document.createElement("script");

        script.id = "google-translate-script";
        script.src =
            "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

        document.body.appendChild(script);
    }, []);

    return <div id="google_translate_element"></div>;
};

export default GoogleTranslate;