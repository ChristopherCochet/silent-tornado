generate-secret:
	openssl rand -base64 32
build-docker-containers:
	DOCKER_DEFAULT_PLATFORM=linux/amd64 COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker compose build
run-docker-containers:
	DOCKER_DEFAULT_PLATFORM=linux/amd64 docker compose up
prune-docker-containers:
	docker system prune -a
run-postgres-db:
	docker run --name database -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=postgres -p 5432:5432 -d postgres