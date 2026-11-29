import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    connect() {
        this.motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        this.onMotionChange = () => {
            if (this.motionPreference.matches) {
                this.observer?.disconnect();
                this.animation?.cancel();
            }
        };
        this.motionPreference.addEventListener("change", this.onMotionChange);

        // Le contenu est visible par défaut, même si l’API ou JavaScript manque.
        if (this.motionPreference.matches || !("IntersectionObserver" in window) ||
            typeof this.element.animate !== "function" ||
            this.element.getBoundingClientRect().top < window.innerHeight) {
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) {
                return;
            }

            this.observer.disconnect();
            if (!this.motionPreference.matches) {
                this.animation = this.element.animate(
                    [
                        { opacity: 0, transform: "translateY(12px)" },
                        { opacity: 1, transform: "translateY(0)" },
                    ],
                    { duration: 400, easing: "cubic-bezier(0.2, 0.65, 0.3, 1)" },
                );
            }
        }, { rootMargin: "0px 0px -32px 0px", threshold: 0 });

        this.observer.observe(this.element);
    }

    disconnect() {
        this.observer?.disconnect();
        this.animation?.cancel();
        this.motionPreference?.removeEventListener("change", this.onMotionChange);
    }
}
