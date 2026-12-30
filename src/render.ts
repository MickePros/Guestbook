import type { Message, Guestbook } from "./types.js";

import { 
    getMessages,
    removeMessage,
    guestbook
} from "./messages.js";

function createMessageHtml(message: Message): HTMLLIElement {
    const body = document.createElement("li");
    body.className = "entry";
    body.dataset.messageId = message.id;

    const header = document.createElement("div");
    header.className = "entry-header";

    const text = document.createElement("div");

    const name = document.createElement("h3");
    name.className = "entry-author";
    name.textContent = message.name;

    const time = document.createElement("time");
    time.className = "entry-date";
    time.dateTime = new Date(message.createdAt).toLocaleDateString("sv-SE");
    time.textContent = new Date(message.createdAt).toLocaleDateString("sv-SE", {day: "numeric", month: "short", year: "numeric"}) ;

    text.append(name, time);

    const post = document.createElement("p");
    post.className = "entry-message";
    post.textContent = message.message;

    const remove = document.createElement("button");
    remove.className = "button button-danger";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${message.id}`);

    remove.addEventListener("click", () => {
        removeMessage(message.id);

        renderApp();
    });

    header.append(text, remove);
    body.append(header, post);

    return body;
}

export function renderMessages(messageList: Message[] = getMessages()): void {
    const list = document.querySelector<HTMLUListElement>("#entry-list");
    const count = document.querySelector<HTMLElement>("#entry-count");
    const emptyState = document.querySelector<HTMLElement>("#empty-state");

    if (!list || !count || !emptyState) {
        return;
    }

    list.replaceChildren();

    count.textContent = `${messageList.length}`;

    if (!guestbook.isEmpty) {
        emptyState.hidden = true;
    }else {
        emptyState.hidden = false;
    }

    for (const message of messageList) {
        list.append(createMessageHtml(message));
    }
}

export function renderApp(): void {
    renderMessages();
    console.log(getMessages());
}