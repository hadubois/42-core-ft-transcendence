type MessageHandler = (data: any) => void;

class WSService {
  private socket: WebSocket | null = null;
  private handlers: {
    [type: string]: MessageHandler[];
  } = {};

  connect(type: string, alias: string) {
    const url = "wss://" + location.host + "/chatwss";
    this.socket = new WebSocket(url);
    console.log(this.socket);

    this.socket.onopen = () => {
      this.socket?.send(JSON.stringify({ type, name: alias }));
    };

    this.socket.onmessage = (event: MessageEvent) => {
      console.log("EVENT = " + event.data);
      const msg = JSON.parse(event.data);
      if (msg.type != "chat")
          return;
      if (msg.type && this.handlers[msg.type]) {
        this.handlers[msg.type]?.forEach((cb) => cb(msg));
      }
    };
  }

  send(data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(data);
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
