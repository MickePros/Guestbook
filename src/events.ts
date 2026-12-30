import { 
    addMessage,
    removeMessage,
    validateMessage
} from "./messages.js";
import { renderApp } from "./render.js";

export function initializeFormEvents(): void {
    const newMessageForm = document.querySelector<HTMLFormElement>("#guestbook-form");

    const nameInput = document.querySelector<HTMLInputElement>("#name");

    const messageInput = document.querySelector<HTMLTextAreaElement>("#message");

    const formError = document.querySelector<HTMLElement>("#form-error");

    if (newMessageForm) {
        newMessageForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = nameInput?.value.trim();

            const message = messageInput?.value.trim();

            const post = addMessage(
                name,
                message
            );

            if (!post) {
                return;
            }

            // Clear the form fields
            if (nameInput)
                nameInput.value = "";
            if (messageInput)
                messageInput.value = "";

            renderApp();
        });
    }
}