export type Message = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  deleted: boolean;
  replyToId?: string;
  replyToPayload: OMEETMessagePayload | null;
  replyToSequence: null;
  searchContent: string;
  sequence: number;
  pinned: boolean;
  payload: OMEETMessagePayload & OMEETMessageFilePayload | null; // null when the message is already deleted;
  fileIds?: Array<string>;
  fileInfos?: Array<AttachedFile>;
  icons?: Array<any>;
  senderName: string;
  senderAvatar?: string;
  reactions?: OMEETReaction[];
  replyToMessage: Message | null;
  participantId: string;
  conversationId: string;
};

export type OMEETMessagePayload = {
  type: OMEETMessageType;
  content: string;
  fileIds?: Array<string>;
}

export type OMEETMessageFilePayload = {
  type: OMEETMessageType;
  caption: string;
  fileIds?: Array<string>;
}

export enum OMEETMessageType {
  TEXT = 'text',
  MEDIA = 'media',
}

export type AttachedFile = {
  id: string;
  url: string;
  mimeType: string;
  name: string;
  sizeByte: number;
};

export type OMEETReaction = {
  createdBy: string;
  messageId: string;
  participantId: string;
  symbol: string;
  updatedAt: string;
}


export const OMeetDataReaction = [
  {
    id: 1,
    icon: "1f44d",
  },
  {
    id: 2,
    icon: "2764-fe0f",
  },
  {
    id: 3,
    icon: "1f606",
  },
  {
    id: 4,
    icon: "1f62e",
  },
  {
    id: 5,
    icon: "1f62d",
  },
  {
    id: 6,
    icon: "1f621",
  },
]
