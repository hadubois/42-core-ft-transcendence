import fastifyWebsocket from "@fastify/websocket";
import { openDB } from "../db/connections.ts";


function blockUser(Caller, Target) {
  /* REQUETE SQL POUR BLOQUER UN USER */
  let BlockedUsers = await getBlockedUsers(Caller);
  if (!BlockedUsers)
  {
    connection.query("INSERT INTO BLOCKED_USERS VALUES (?, ?)", [Caller, Target],
    function (err, rows) {
      if(err)
      {
        console.log("Query ERROR: " + err);
        Failure(err);
      }
      else
        Success(rows); 
    }
  );
  }
  else
  {
    for (const Targets of BlockedUsers)
    {
      if (Target == Targets)
        return NULL;
    }
    BlockedUsers.push(Target);
    connection.query("INSERT INTO BLOCKED_USERS VALUES (?, ?)", [Caller, BlockedUsers],
    function (err, rows) {
      if(err)
      {
        console.log("Query ERROR: " + err);
        Failure(err);
      }
      else
        Success(rows); 
    });
  }
}

function UnblockUser(Caller, Target) {
    /* REQUETE SQL POUR BLOQUER UN USER */
}

async function getBlockedUsers(User) {
  return new Promise(function(Success, Failure) {
    connection.query("SELECT * FROM BLOCKED_USERS WHERE owner = ?", [User],
      function (err, rows) {
        if(err)
        {
          console.log("Query ERROR: " + err);
          Failure(err);
        }
        else
          Success(rows); 
      }
    );   
  });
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
