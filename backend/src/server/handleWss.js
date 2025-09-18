import fastifyWebsocket from "@fastify/websocket";
import { openDB } from "../db/connections.ts";

const { db, dbPath } = openDB();

function blockUser(Caller, Target) {
  const row = getBlockedUsers(Caller);
  if (row.includes(Target))
    return;
  row.push(Target);
  const result = db.prepare("INSERT INTO BLOCKED_USERS VALUES (?, ?) " + "ON CONFLICT(owner) DO UPDATE SET blocked_users=?").get(Caller, row, row);
}

function UnblockUser(Caller, Target) {
  const row = getBlockedUsers(Caller);
  if (row.includes(Target))
  {
    row = row.filter(x => x !== Target)
  	const result = db.prepare("INSERT INTO BLOCKED_USERS VALUES (?, ?) " + "ON CONFLICT(owner) DO UPDATE SET blocked_users=?").get(Caller, row, row);
  }
}

function getBlockedUsers(Caller) {
	const row = db.prepare("SELECT * FROM BLOCKED_USERS WHERE owner = ?").get(Caller);
  if (!row)
    return [];
  return JSON.parse(row);
}

let Clients = new Set();
function broadcastMsg(Clients, msg) {
  for (const key of Clients)
  {
    key.send(msg);
  }
}

export function handleWss(app) {

  app.get("/chatwss", { websocket: true }, (connection, req) => {
    const ws = connection;
    Clients.add(ws);
    console.log("Added ws to Clients Set");
    ws.on("message", (raw) => {
      const msg = JSON.parse(raw.toString());
      console.log(raw.toString());
      console.log(msg);
      console.log(msg.type);
      app.log.info("[Chat Websocket] received: %s", msg.data);
      if (msg.type === "chat")
        broadcastMsg(Clients, JSON.stringify({type: "chat", author: msg.data.author, msg: msg.data.message}));
    });
    ws.on("close", () => app.log.info("[ws] close"));
  });
}
