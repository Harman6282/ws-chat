export type Message = {
    id: string;
    content: string;
    senderId: string;
    createdAt: Date;
}

export type sendMessagePayload = {
    content: string;
    senderId: string;
}