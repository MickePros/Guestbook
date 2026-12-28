import { Message, Guestbook } from "./types.js";

export const guestbook: Guestbook = {
    messages: [],
    isEmpty: true
}

export function addMessage (name: string, post: string): Message | undefined {
    const validationError = validateMessage();

    if (validationError !== null) {
        // todo feedback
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
    addMessage("Mikael", "Test");
    addMessage("Emma", "Hello");
    addMessage("Adam", "New message");
    return guestbook.messages;
}

export function validateMessage (): string | null {
    // todo validate
    return null;
}

