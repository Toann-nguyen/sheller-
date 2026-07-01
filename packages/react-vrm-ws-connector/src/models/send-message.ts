import { v4 } from 'uuid';
import UpstreamMessage from './common';

interface TextMessage {
  conversationId: string;
  text: string;
}

interface FileMessage {
  conversationId: string;
  fileId: string;
}

class SendMessageMsg implements UpstreamMessage {
  content: Array<any>;

  constructor(input: TextMessage | FileMessage) {
    if ('fileId' in input) {
      this.content = [
        's2c',
        input.conversationId,
        'chat',
        {
          msgClientId: v4(),
          replyToId: null,
          payload: { type: 'media', caption: '', fileIds: [input.fileId] },
        },
      ];
    } else if ('text' in input) {
      this.content = [
        's2c',
        input.conversationId,
        'chat',
        {
          msgClientId: v4(),
          replyToId: null,
          payload: { type: 'text', content: input.text },
        },
      ];
    } else this.content = [];
  }

  log() {
    console.log('');
  }
}

export default SendMessageMsg;
