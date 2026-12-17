.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1165 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1165 demo
grafico:
	./bin/ara1165 grafico assets/grafico.svg
serve:
	./bin/ara1165 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1165 grafico /tmp/ara1165-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1165-grafico-check.svg
	./bin/ara1165 demo > /dev/null
	./bin/ara1165 routine exemplo/rotina.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
