import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    static targets = ["menu", "button"];

    connect() {
        this.desktop = window.matchMedia("(min-width: 64rem)");
        this.onResize = () => this.reset();
        this.desktop.addEventListener("change", this.onResize);
        this.reset();
    }

    toggle() {
        if (this.buttonTarget.getAttribute("aria-expanded") === "true") {
            this.close();
            return;
        }

        this.animation?.cancel();
        this.menuTarget.classList.remove("hidden");
        this.menuTarget.inert = false;
        this.buttonTarget.setAttribute("aria-expanded", "true");
        this.animate([
            { opacity: 0, transform: "translateY(-8px)" },
            { opacity: 1, transform: "translateY(0)" },
        ]);
    }

    close(event) {
        if (this.buttonTarget.getAttribute("aria-expanded") !== "true") {
            return;
        }

        this.animation?.cancel();
        this.buttonTarget.setAttribute("aria-expanded", "false");
        const animation = this.animate([
            { opacity: 1, transform: "translateY(0)" },
            { opacity: 0, transform: "translateY(-8px)" },
        ]);
        // Retire immédiatement les liens du parcours clavier pendant la fermeture.
        this.menuTarget.inert = true;
        const hide = () => {
            if (this.buttonTarget.getAttribute("aria-expanded") === "false") {
                this.menuTarget.classList.add("hidden");
            }
        };
        if (animation) {
            animation.finished.then(hide, () => {});
        } else {
            hide();
        }
        if (event?.key === "Escape") {
            this.buttonTarget.focus();
        }
    }

    closeOutside(event) {
        if (!this.element.contains(event.target)) {
            this.close();
        }
    }

    onFocusOut(event) {
        if (event.relatedTarget && !this.element.contains(event.relatedTarget)) {
            this.close();
        }
    }

    animate(keyframes) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            typeof this.menuTarget.animate !== "function") {
            return null;
        }
        this.animation = this.menuTarget.animate(keyframes, {
            duration: 180,
            easing: "ease-out",
        });
        return this.animation;
    }

    reset() {
        this.animation?.cancel();
        this.menuTarget.classList.add("hidden");
        this.menuTarget.inert = !this.desktop.matches;
        this.buttonTarget.setAttribute("aria-expanded", "false");
    }

    disconnect() {
        this.animation?.cancel();
        this.desktop.removeEventListener("change", this.onResize);
    }
}
