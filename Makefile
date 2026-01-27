# Tiago Dev PWA - Deployment Makefile
# Single source of truth for Docker build, push, and Kubernetes deployment

# Variables from IAC .envrc (source ../iac/.envrc before running)
REGISTRY := ghcr.io/arisecloudsolutions
IMAGE_NAME := ogaitashtar
NAMESPACE := ogaitashtar
HELM_CHART := .helmcharts
GITHUB_USERNAME := 	arisecloudsolutions
GITHUB_TOKEN := $(GITHUB_TOKEN)

# Dynamic variables
GIT_SHA := $(shell git rev-parse --short HEAD)

# Environment-specific settings
DOMAIN := ogaitashtar.arisecloudsolutions.com

FULL_IMAGE := $(REGISTRY)/$(IMAGE_NAME):latest

.PHONY: help
help: ## Show this help
	@echo "Tiago Dev PWA Deployment"
	@echo ""
	@echo "Usage: make [target]"
	@echo "Note: Production-only deployment"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'
.PHONY: build
build: ## Build Docker image locally (no env vars needed in build)
	@echo "🐳 Building Docker image: $(FULL_IMAGE)"
	@docker build -t $(FULL_IMAGE) .
	@echo "✅ Build complete: $(FULL_IMAGE)"

.PHONY: login
login: ## Login to GitHub Container Registry
	@echo "🔐 Logging into GitHub Container Registry..."
	@echo $(GITHUB_TOKEN) | docker login ghcr.io -u $(GITHUB_USERNAME) --password-stdin
	@echo "✅ Login successful"

.PHONY: push
push: login ## Push Docker image to registry
	@echo "📤 Pushing image: $(FULL_IMAGE)"
	@docker push $(FULL_IMAGE)
	@echo "✅ Push complete"

.PHONY: create-namespace
create-namespace: ## Create Kubernetes namespace if it doesn't exist
	@kubectl create namespace $(NAMESPACE) --dry-run=client -o yaml | kubectl apply -f -

.PHONY: create-secret
create-secret: ## Create Kubernetes secret for GitHub Container Registry
	@echo "🔐 Creating Kubernetes secret for GitHub Container Registry..."
	@kubectl create secret docker-registry ghcr-login-secret \
		--namespace=$(NAMESPACE) \
		--docker-server=ghcr.io \
		--docker-username=$(GITHUB_USERNAME) \
		--docker-password=$(GITHUB_TOKEN) \
		--dry-run=client -o yaml | kubectl apply -f -
	@echo "✅ Secret created"	

.PHONY: deploy
deploy: login ## Deploy to Kubernetes using Helm
	@echo "🚀 Deploying to Kubernetes..."
	@echo "   Namespace: $(NAMESPACE)"
	@echo "   Domain: $(DOMAIN)"
	@echo "   Image: $(FULL_IMAGE)"
	@kubectl create namespace $(NAMESPACE) --dry-run=client -o yaml | kubectl apply -f -
	@helm upgrade --install ogaitashtar $(HELM_CHART) \
		--values $(HELM_CHART)/values.yaml \
		--namespace $(NAMESPACE) \
		--set image.repository=$(REGISTRY)/$(IMAGE_NAME) \
		--set image.tag=latest
	@echo "✅ Deployment complete"
	@echo ""
	@echo "🌐 Access at: https://$(DOMAIN)"

.PHONY: all
all: build push create-secret deploy ## Build, push and deploy (complete workflow)

.PHONY: status
status: ## Check deployment status
	@echo "📊 Deployment Status"
	@echo ""
	@kubectl get pods -n $(NAMESPACE) -l app=ogaitashtar
	@echo ""
	@kubectl get ingress -n $(NAMESPACE)

.PHONY: logs
logs: ## View application logs
	@kubectl logs -n $(NAMESPACE) -l app=ogaitashtar --tail=100 -f

.PHONY: uninstall
uninstall: ## Remove deployment from cluster
	@echo "🗑️  Removing deployment..."
	@helm uninstall ogaitashtar -n $(NAMESPACE) || true
	@echo "✅ Cleanup complete"

