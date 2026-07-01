import UpstreamMessage from './common';

class MarkAsSeenMsg implements UpstreamMessage {
  content: Array<any>;

  constructor({
    conversationId,
    fromSequence,
  }: {
    conversationId: string;
    fromSequence: string;
  }) {
    this.content = ['s2c', conversationId, 'mark-seen', fromSequence];
  }

  log(): void {}
}

export default MarkAsSeenMsg;
