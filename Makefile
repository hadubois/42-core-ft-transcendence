COMPOSE_FILE = ./docker-compose.yml
COMPOSE      = docker  compose -f $(COMPOSE_FILE)

all: up

up:
	$(COMPOSE) up -d --build

down:
	$(COMPOSE) down

restart:
	$(COMPOSE) down
	$(COMPOSE) up -d --build

logs:
	$(COMPOSE) logs -f

ps:
	$(COMPOSE) ps

clean:
	$(COMPOSE) down --remove-orphans

fclean: clean
	docker system prune -af 

re: fclean all