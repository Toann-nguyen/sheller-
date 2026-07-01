import UpstreamMessage from './common';

class ReactMessageMsg implements UpstreamMessage {
  content: Array<any>;

  constructor({
    conversationId,
    messageId,
    symbol,
  }: {
    conversationId: string;
    messageId: string;
    symbol: string;
  }) {
    this.content = [
      's2c',
      conversationId,
      'react',
      { messageId, symbol: symbol },
    ];
  }

  log(): void {
    console.log('');
  }
}

export default ReactMessageMsg;
