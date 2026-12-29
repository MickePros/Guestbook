import { Message, Guestbook } from "./types.js";

export const guestbook: Guestbook = {
    messages: [],
    isEmpty: true
}

export function addMessage (name: string = "", post: string = ""): Message | undefined {
    const validationError = validateMessage(name, post);

    if (validationError !== null) {
        const errorElement = document.querySelector<HTMLElement>("#form-error");
        if (errorElement) {
            errorElement.textContent = `${validationError}`;
        }
        return undefined;
    }

    const message: Message = {
        id: crypto.randomUUID(),
        name: name.trim(),
        message: post.trim(),
        createdAt: new Date().toISOString()
    }

    guestbook.messages.push(message);
    guestbook.isEmpty = false;

    // todo save

    console.log(`Message added: ${message.id}`);

    return message;
}

export function removeMessage () {}

export function getMessages (): Message[] {
    return guestbook.messages;
}

export function validateMessage (name: string, message: string): string | null {
    if (name.trim() === "") {
        return "Author name cannot be empty!";
    }

    if (message.trim() === "") {
        return "Message cannot be empty!";
    }

    return null;
}

