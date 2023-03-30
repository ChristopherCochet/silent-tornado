generate-secret:
	openssl rand -base64 32
build-docker-containers:
	docker compose build
run-docker-containers:
	docker compose up
prune-docker-containers:
	docker system prune -a