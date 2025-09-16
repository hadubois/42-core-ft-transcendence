type MessageHandler = (data: any) => void;

class WSService {
  private socket: WebSocket | null = null;
  private handlers: {
    [type: string]: MessageHandler[];
  } = {};

  connect(type: string, alias: string) {
    const url = "wss://" + location.host + "/wss";
    this.socket = new WebSocket(url);
    console.log(this.socket);

    this.socket.onopen = () => {
      this.socket?.send(JSON.stringify({ type, name: alias }));
    };

    this.socket.onmessage = (event: MessageEvent) => {
      const msg = JSON.parse(event.data);
      console.log(msg.data);
      if (msg.type && this.handlers[msg.type]) {
        this.handlers[msg.type]?.forEach((cb) => cb(msg.data));
      }
    };
  }

  send(data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }

  on(type: string, handler: MessageHandler) {
    if (!this.handlers[type]) {
      this.handlers[type] = [];
    }
    this.handlers[type].push(handler);
  }
}

export const wsService = new WSService();
