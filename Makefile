generate-secret:
	openssl rand -base64 32
build-docker-containers:
	docker compose build
run-docker-containers:
	docker compose up
prune-docker-containers:
	docker system prune -a
run-postgres-db:
	docker run --name database -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=postgres -p 5432:5432 -d postgres