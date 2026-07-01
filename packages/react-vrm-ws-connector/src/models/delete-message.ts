import UpstreamMessage from './common';

class DeleteMessageMsg implements UpstreamMessage {
  content: Array<any>;

  constructor({
    conversationId,
    messageId,
  }: {
    conversationId: string;
    messageId: string;
  }) {
    this.content = ['s2c', conversationId, 'del-msg', messageId];
  }

  log() {
    console.log('');
  }
}

export default DeleteMessageMsg;
