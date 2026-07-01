import UpstreamMessage from './common';

class AuthorizeMsg implements UpstreamMessage {
  content: Array<any>;

  constructor({ token }: { token: string }) {
    this.content = ['auth', token];
  }

  log(): void {
    console.log('');
  }
}

export default AuthorizeMsg;
