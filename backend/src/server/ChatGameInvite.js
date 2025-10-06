import { manager } from "./game/router.js"
import { get_target_name, CheckIfConnected, getBlockedUsers } from "./ChatHandler.js"

export function getKeyByValue(map, searchValue) {
  for (const [key, value] of map.entries()) {
    if (value === searchValue) {
      return key;
    }
  }
  return null;
}

export function HandleInvitePlayer(splitted, ClientsMap, connection, caller)
{
    if (splitted[0] == "/invite" && splitted[1]) {
        let arr = get_target_name(splitted);
        if (caller == arr[0])
		{
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "You can't invite yourself!"}));
			return true;
		}
        console.log("Target invite = ", arr[0]);
        if (!CheckIfConnected(arr[0], ClientsMap))
            connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "Player not connected!"}));
        else
        {
			let row = getBlockedUsers(arr[0]);
			if (row.includes(caller))
				return true;
            manager.createRoom(connection);
            connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: arr[0] + " has been invited waiting for him to accept!"}));
            let targetSocket = getKeyByValue(ClientsMap, arr[0]);
            targetSocket.send(JSON.stringify({type: "chat", author: 'SERVER', msg: caller + " has invited you to a game! /accept " + '"' + caller + '"'}));
        }
        return true;
    }
    return false;
}

export function HandleAcceptPlayer(splitted, ClientsMap, connection, caller)
{
    if (splitted[0] == "/accept" && splitted[1]) {
        let arr = get_target_name(splitted);
        if (caller == arr[0])
		{
			connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "You can't accept yourself!"}));
			return true;
		}
        console.log("Target accept = ", arr[0]);
        if (!CheckIfConnected(arr[0], ClientsMap))
            connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "Player not connected!"}));
        else
        {
            let game = manager.findGameBySocket(getKeyByValue(ClientsMap, arr[0]));
            if (!game) {
                connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: arr[0] + " have not invited you yet!"}));
                return;
            }
            game.setPlayer2(connection);
            connection.send(JSON.stringify({type: "chat", author: 'SERVER', msg: "Game is starting..."}));
            game.init(connection, true);
        }
        return true;
    }
    return false;
}