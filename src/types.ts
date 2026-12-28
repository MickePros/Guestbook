export interface Message {
    id: string;
    name: string;
    message: string;
    createdAt: string;
}

export interface Guestbook {
    messages: Message[];
    isEmpty: boolean;
}