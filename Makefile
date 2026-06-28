.PHONY: build run stop compose-up compose-down clean

IMAGE_NAME = structview
CONTAINER_NAME = simulador
PORT = 8080

build:
	docker build -t $(IMAGE_NAME):latest .

run:
	docker run -d -p $(PORT):80 --name $(CONTAINER_NAME) $(IMAGE_NAME):latest

stop:
	docker stop $(CONTAINER_NAME) 2>/dev/null || true
	docker rm $(CONTAINER_NAME) 2>/dev/null || true

compose-up:
	docker compose up -d --build

compose-down:
	docker compose down

clean: stop
	docker rmi $(IMAGE_NAME):latest 2>/dev/null || true
