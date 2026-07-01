import { OMEETMessageType } from "./message";
import { User } from "./user";

export type Conversation = {
  conversationId: string;
  conversationName: string;
  conversationImage?: string;
  currentSequence: number;
  lastSeen: number;
  msgCreatedAt: Date;
  msgCreator: string;
  msgPayload: {
    type: OMEETMessageType;
    content: string;
    formatVersion: number;
  };
  participants: Array<User>;
  type?: "GROUP";
  msgDeleted?: boolean;
};

export enum ConversationRole {
  CreateMessage = 'conv.message.create',
  CreateRoom = 'conv.room.create',
  GrantPermission = 'conv.permission.grant',
  Delete = 'conv.delete',
}

