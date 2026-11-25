.DEFAULT_GOAL := help

PORT ?= 4321
DEPS := node_modules/.aimath-deps

.PHONY: help install dev check build preview deploy

help:
	@printf '%s\n' \
		'make install         按锁文件安装依赖' \
		'make dev             启动开发服务器' \
		'make check           检查类型和内容结构' \
		'make build           生成静态站点 dist/' \
		'make preview         构建并预览静态站点' \
		'make deploy          检查并构建待部署的 dist/' \
		'make dev PORT=4322   指定本地端口（预览同样支持）'

$(DEPS): package.json package-lock.json
	npm ci
	@touch $@

install: $(DEPS)

dev: $(DEPS)
	npm run dev -- --port $(PORT)

check: $(DEPS)
	npm run check

build: $(DEPS)
	npm run build

preview: build
	npm run preview -- --port $(PORT)

deploy: check
	$(MAKE) build
	@printf '%s\n' '部署产物已就绪：dist/'
