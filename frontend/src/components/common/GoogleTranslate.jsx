import { useEffect } from "react";

function GoogleTranslate() {
  useEffect(() => {
    const initTranslate = () => {
      const container = document.getElementById("google_translate_element");
      if (!container || container.dataset.initialized === "true") {
        return;
      }

      container.dataset.initialized = "true";

      if (!window.google?.translate?.TranslateElement) {
        return;
      }

      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,mr",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        "google_translate_element"
      );
    };

    window.googleTranslateElementInit = initTranslate;

    if (window.google?.translate?.TranslateElement) {
      initTranslate();
      return undefined;
    }

    const script = document.createElement("script");
    script.src = "https://translate.googleapis.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;

    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      id="google_translate_element"
      aria-hidden="true"
      className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
    />
  );
}

export default GoogleTranslate;