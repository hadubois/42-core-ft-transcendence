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

function broadcastMsg(Clients, msg) {
	console.log(Clients);
  for (const [key, value] of Clients)
  {
    key.send(msg);
  }
}

export function handleChatWss(connection, data, username, ClientsMap) {

    const ws = connection;
	const msg = JSON.parse(data.toString());
	console.log(data.toString());
	console.log(msg);
	console.log(msg.type);
	broadcastMsg(ClientsMap, JSON.stringify({type: "chat", author: username, msg: msg.data.message}));
};
