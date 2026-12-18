.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1873 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1873 demo

grafico:
	./bin/ara1873 grafico > assets/grafico.svg

serve:
	./bin/ara1873 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1873 grafico > /tmp/ara1873-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1873-grafico-check.svg
	./bin/ara1873 demo > /dev/null
	./bin/ara1873 prepare exemplo/entrada.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
