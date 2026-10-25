# ─────────────────────────────────────────────────────────────
#  OcuPaws — Makefile
#
#  Usage:
#    make           # → shows this help
#    make dev       # start local dev server
#    make build     # production build
#    make test      # run tests once
#    make deploy    # build docker image + push (configure REGISTRY)
#    make help      # list all targets
# ─────────────────────────────────────────────────────────────

# ── Variables ─────────────────────────────────────────────────
IMAGE_NAME  ?= ocupaws
TAG         ?= latest
REGISTRY    ?=                       ## e.g. ghcr.io/your-org
PORT        ?= 3000

FULL_IMAGE  := $(if $(REGISTRY),$(REGISTRY)/$(IMAGE_NAME):$(TAG),$(IMAGE_NAME):$(TAG))

# Detect OS for open-browser helper
UNAME := $(shell uname -s 2>/dev/null || echo Windows)
ifeq ($(UNAME),Darwin)
  OPEN := open
else ifeq ($(UNAME),Linux)
  OPEN := xdg-open
else
  OPEN := start
endif

# ── Default target: help ──────────────────────────────────────
.DEFAULT_GOAL := help

.PHONY: help
help: ## Show this help
	@echo ""
	@echo "  OcuPaws make targets"
	@echo "  ─────────────────────────────────────────────"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
	  | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'
	@echo ""

# ── Local development ─────────────────────────────────────────
.PHONY: install
install: ## Install npm dependencies
	npm install

.PHONY: dev
dev: ## Start Vite dev server (http://localhost:5173)
	npm run dev

.PHONY: build
build: ## Production build to ./dist
	npm run build

.PHONY: preview
preview: build ## Preview the production build locally
	npm run preview

# ── Code quality ──────────────────────────────────────────────
.PHONY: lint
lint: ## Run ESLint
	npm run lint

.PHONY: typecheck
typecheck: ## Run TypeScript type checks (no emit)
	npm run typecheck

.PHONY: check
check: lint typecheck ## Run all static checks (lint + typecheck)

# ── Tests ─────────────────────────────────────────────────────
.PHONY: test
test: ## Run test suite once
	npm run test

.PHONY: test-watch
test-watch: ## Run tests in watch mode
	npm run test:watch

.PHONY: test-coverage
test-coverage: ## Run tests with coverage report
	npm run test:coverage

# ── Clean ─────────────────────────────────────────────────────
.PHONY: clean
clean: ## Remove build artifacts
	rm -rf dist
	rm -rf coverage

.PHONY: clean-all
clean-all: clean ## Remove build artifacts and node_modules
	rm -rf node_modules

# ── Docker — production ───────────────────────────────────────
.PHONY: docker-build
docker-build: ## Build the production Docker image
	docker build \
	  --target production \
	  --tag $(IMAGE_NAME):$(TAG) \
	  --tag $(IMAGE_NAME):latest \
	  --build-arg BUILDKIT_INLINE_CACHE=1 \
	  .

.PHONY: docker-run
docker-run: ## Run the production container (port $(PORT))
	docker run --rm \
	  --name ocupaws \
	  -p $(PORT):80 \
	  -e TAG=$(TAG) \
	  $(IMAGE_NAME):$(TAG)

.PHONY: docker-stop
docker-stop: ## Stop the running container
	docker stop ocupaws 2>/dev/null || true

.PHONY: docker-push
docker-push: docker-build ## Tag and push the image to $(REGISTRY)
ifndef REGISTRY
	$(error REGISTRY is not set. Run: make docker-push REGISTRY=ghcr.io/your-org)
endif
	docker tag $(IMAGE_NAME):$(TAG) $(FULL_IMAGE)
	docker push $(FULL_IMAGE)

.PHONY: docker-logs
docker-logs: ## Follow logs of running container
	docker logs -f ocupaws

.PHONY: docker-shell
docker-shell: ## Open a shell inside the running container
	docker exec -it ocupaws sh

# ── Docker — compose (production) ────────────────────────────
.PHONY: up
up: ## Start via docker compose (production mode)
	TAG=$(TAG) PORT=$(PORT) docker compose up --build -d

.PHONY: down
down: ## Stop docker compose services
	docker compose down

.PHONY: compose-logs
compose-logs: ## Follow docker compose logs
	docker compose logs -f

# ── Docker — compose (dev mode with hot-reload) ───────────────
.PHONY: docker-dev
docker-dev: ## Start dev server inside Docker with hot-reload
	TAG=$(TAG) PORT=5173 \
	  docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

# ── Deployment ────────────────────────────────────────────────
## Customise deploy target for your hosting provider.
## Examples: Fly.io, Render, Railway, bare VPS, Kubernetes.
.PHONY: deploy
deploy: check test docker-push ## Full deploy: check → test → push image
	@echo ""
	@echo "  Image $(FULL_IMAGE) pushed."
	@echo "  Trigger your hosting provider to pull the new image."
	@echo ""
	@echo "  Common next steps:"
	@echo "    Fly.io  : fly deploy --image $(FULL_IMAGE)"
	@echo "    Render  : trigger a manual deploy via dashboard or render CLI"
	@echo "    Railway : railway up"
	@echo ""

.PHONY: deploy-fly
deploy-fly: check test docker-build ## Deploy to Fly.io (requires flyctl)
	fly deploy --config fly.toml

.PHONY: deploy-dry-run
deploy-dry-run: check test docker-build ## Dry-run: validate but don't push
	@echo "deploy-dry-run: image $(IMAGE_NAME):$(TAG) built, checks passed."

# ── Utilities ─────────────────────────────────────────────────
.PHONY: open
open: ## Open the dev server in a browser
	$(OPEN) http://localhost:5173

.PHONY: open-prod
open-prod: ## Open the production container in a browser
	$(OPEN) http://localhost:$(PORT)

.PHONY: info
info: ## Print current config variables
	@echo "IMAGE_NAME  = $(IMAGE_NAME)"
	@echo "TAG         = $(TAG)"
	@echo "REGISTRY    = $(REGISTRY)"
	@echo "FULL_IMAGE  = $(FULL_IMAGE)"
	@echo "PORT        = $(PORT)"

# ── CI helper ─────────────────────────────────────────────────
.PHONY: ci
ci: install check test build docker-build ## Full CI pipeline (install → check → test → build → docker-build)
