import fastifyWebsocket from "@fastify/websocket";
import { openDB } from "../db/connections.ts";
import { log } from "console";

const { db, dbPath } = openDB();

function blockUser(Caller, Target) {
	const row = getBlockedUsers(Caller);
	if (row.includes(Target))
		return;
	row.push(Target);
	const result = db.prepare("INSERT INTO BLOCKED_USERS VALUES (?, ?) " + "ON CONFLICT(owner) DO UPDATE SET blocked_users=?").get(Caller, row, row);
	return result;
}

function UnblockUser(connection, Caller, Target) {
	let row = getBlockedUsers(Caller);
	if (row.includes(Target))
	{
		row = row.filter(x => x !== Target)
		const result = db.prepare("INSERT INTO BLOCKED_USERS VALUES (?, ?) " + "ON CONFLICT(owner) DO UPDATE SET blocked_users=?").get(Caller, row, row);
	} 
	else
		connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: Target + " is already blocked!"}));         
}

function getBlockedUsers(Caller) {
	const row = db.prepare("SELECT * FROM BLOCKED_USERS WHERE owner = ?").get(Caller);
	if (!row)
		return [];
	return (JSON.parse(row));
}

function broadcastMsg(Clients, msg, username) {
	console.log(Clients);
	for (const [key, value] of Clients)
	{
		// let row = getBlockedUsers(key);
		// if (row.includes(username))
		// 	continue;
		key.send(msg);
	}
}

// function getPlayerName(connection, ClientsMap){
// 	for (const [key, value] of ClientsMap)
// 	{
// 		if (key == connection)
// 		{
// 			return value;
// 		}
// 	}
// 	return "not Connected";
// }

function CheckIfConnected(name, ClientsMap) {
	for (const [key, value] of ClientsMap)
	{
		if (value == name)
			return true;
	}
	return false;
}

function ParseClientMsg(connection, caller, msg, ClientsMap) {
	let splitted = msg.data.message.split(' ');

	// if (splitted[0] == "/block" && splitted[1])
	// {
	// 	blockUser(caller);
	// 	connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: splitted[1] + " has been blocked!"}));
	// 	return;
	// }
	// if (splitted[0] == "/unblock" && splitted[1])
	// {
	// 	UnblockUser(caller);
	// 	return;
	// }
	if (splitted[0] == "/pm" && splitted[1])
	{
		let msgCmdLess = "";
		let i = 2;
		while (splitted[i])
		{
			msgCmdLess += splitted[i++].toString();
			if (splitted[i])
				msgCmdLess += " ";
		}

		if (!CheckIfConnected(splitted[1], ClientsMap))
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "Player not connected!"}));
		else
			connection.send(JSON.stringify({type: "chat", author: 'PM from ' + caller, msg: msgCmdLess}));
		return;
	}
	broadcastMsg(ClientsMap, JSON.stringify({type: "chat", author: caller, msg: msg.data.message}), caller);
}

/**
 * wss cote chat
 *
 * @param {WebSocket} connection - socket client
 * @param {string} data - texte reçu
 * @param {string} username - identifiant du client
 * @param {Map<string, WebSocket>} ClientsMap - map contenant tous les sockets connectés
 */
export function handleChatWss(connection, data, ClientsMap) {

		const ws = connection;
	const msg = JSON.parse(data.toString());
	console.log(data.toString());
	console.log(msg);
	console.log(msg.type);
	console.log(msg.type);
	ParseClientMsg(connection, ClientsMap[connection], msg, ClientsMap);
};
