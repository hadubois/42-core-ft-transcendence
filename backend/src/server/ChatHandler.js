import fastifyWebsocket from "@fastify/websocket";
import { openDB } from "../db/connections.ts";
import { log } from "console";
import { HandleInvitePlayer, HandleAcceptPlayer, getKeyByValue} from "./ChatGameInvite.js"


const { db, dbPath } = openDB();

function blockUser(Caller, Target, connection) {
	const row = getBlockedUsers(Caller);
	if (row.includes(Target))
	{
		connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: Target + " is already blocked!"}));
		return;
	}
	row.push(Target);
	const result = db.prepare(`
        INSERT INTO BLOCKED_USERS (owner, blocked_users)
        VALUES (?, ?)
        ON CONFLICT(owner) DO UPDATE SET blocked_users = ?
    `).run(Caller, JSON.stringify(row), JSON.stringify(row));
	connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: Target + " has been blocked!"}));
	return result;
}

function UnblockUser(connection, Caller, Target) {
	let row = getBlockedUsers(Caller);
	if (!row.includes(Target))
	{
		connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: Target + " is not blocked!"}));
		return;
	}
	row = row.filter(x => x !== Target)
	const result = db.prepare(`
		INSERT INTO BLOCKED_USERS (owner, blocked_users)
		VALUES (?, ?)
		ON CONFLICT(owner) DO UPDATE SET blocked_users = ?
	`).run(Caller, JSON.stringify(row), JSON.stringify(row));      
	connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: Target+ " has been unblocked!"}));
}

export function getBlockedUsers(Caller) {
	const row = db.prepare("SELECT blocked_users FROM BLOCKED_USERS WHERE owner = ?").get(Caller);
	if (!row)
		return [];
	return (JSON.parse(row.blocked_users));
}

/**
 * envoyer un msg server a tous les clients
 *
 * @param {Map} Clients - map de tous les clients
 * @param {string} msg - msg a envoyer
 */
export function brodcastServerMsg(Clients, msg) {
	for (const [key, value] of Clients)
	{
		let msgBuilt = JSON.stringify({type: "chat", author: 'SERVER', msg: msg});
		key.send(msgBuilt);
	}
}

function broadcastMsg(Clients, msg, username) {
	for (const [key, value] of Clients)
	{
		let row = getBlockedUsers(value);
		if (row.includes(username))
			continue;
		key.send(msg);
	}
}

export function CheckIfConnected(name, ClientsMap) {
	for (const [key, value] of ClientsMap)
	{
		if (value == name)
			return true;
	}
	return false;
}

export function get_target_name(splitted) {
	let msgCmdLess = "";
	let i = 2;
	let Target = splitted[1];

	if (!splitted[2] && splitted[1].indexOf('"') != -1)
    {
        console.log(splitted[1]);
        Target = splitted[1].split('"').join('');
    }
	else if (splitted[1][0] == '"')
	{
		Target = Target.substring(1);
		while (splitted[i] && splitted[i].indexOf('"') == -1)
		{
			Target += " " + splitted[i];
			i++;
		}
		console.log("targ -> ", Target);
		console.log("split -> ", Target);
		
		if (splitted[i] && splitted[i].indexOf('"') != -1) {
			Target += " " + splitted[i].substring(0, splitted[i].indexOf('"'));
			msgCmdLess += splitted[i].substring(splitted[i].indexOf('"') + 1);
			console.log("test");
		}
		else
		{
		    Target = splitted[1].split('"').join('');
		    i = 1;
		}
		i++;
	}
	while (splitted[i])
	{
		msgCmdLess += splitted[i++].toString();
		if (splitted[i])
			msgCmdLess += " ";
	}
	let arr = [Target, msgCmdLess];
	return arr;
}

function HandlePrivateMSG(splitted, ClientsMap, connection, caller)
{
	if (splitted[0] == "/pm" && splitted[1]) {
		let arr = get_target_name(splitted);
		if (caller == arr[0])
		{
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "You can't msg yourself!"}));
			return true;
		}
		console.log("Target = ", arr[0]);
		if (!CheckIfConnected(arr[0], ClientsMap))
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "Player not connected!"}));
		else
		{
			let row = getBlockedUsers(arr[0]);
			if (row.includes(caller))
				return true;
			connection.send(JSON.stringify({type: "chat", author: 'You to ' + arr[0], msg: arr[1]}));
			getKeyByValue(ClientsMap, arr[0]).send(JSON.stringify({type: "chat", author: 'PM from ' + caller, msg: arr[1]}));
		}
		return true;
	}
	return false;
}

function HandleBlockUser(splitted, connection, caller)
{
	if (splitted[0] == "/block" && splitted[1]) {
		let arr = get_target_name(splitted);
		if (caller == arr[0])
		{
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "You can't block yourself!"}));
			return true;
		}
		blockUser(caller, arr[0], connection);
		return true;
	}
	return false;
}

function HandleUnBlockUser(splitted, connection, caller)
{
	if (splitted[0] == "/unblock" && splitted[1]) {
		let arr = get_target_name(splitted);
		if (caller == arr[0])
		{
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "You can't unblock yourself!"}));
			return true;
		}
		UnblockUser(connection, caller, arr[0]);
		return true;
	}
	return false;
}

function ParseClientMsg(connection, caller, msg, ClientsMap) {
	let splitted = msg.data.message.split(' ');

	if (HandleBlockUser(splitted, connection, caller))
		return;
	if (HandleUnBlockUser(splitted, connection, caller))
		return;
	if (HandlePrivateMSG(splitted, ClientsMap, connection, caller))
		return;
	if (HandleInvitePlayer(splitted, ClientsMap, connection, caller))
		return;
	if (HandleAcceptPlayer(splitted, ClientsMap, connection, caller))
		return;
	console.log("name -> ", caller)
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

	const msg = JSON.parse(data.toString());
	console.log(data.toString());
	console.log(msg);
	console.log(msg.type);
	console.log(msg.type);
	ParseClientMsg(connection, ClientsMap.get(connection), msg, ClientsMap);
};
