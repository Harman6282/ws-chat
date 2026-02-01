export type Message = {
    id: string;
    content: string;
    senderId: string | null;
    createdAt: Date;
}

export type User = {
    id: string;
    username: string;
}

export type sendMessagePayload = {
    content: string;
    senderId: string;
}