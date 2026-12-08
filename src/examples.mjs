export const examples = [
  {
    id: 'loop',
    label: 'Laço for',
    code: `int main() {
    int soma = 0;

    for (int i = 1; i <= 5; ++i) {
        soma += i;
    }

    return soma;
}`,
  },
  {
    id: 'function',
    label: 'Função e parâmetros',
    code: `int maior(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main() {
    return maior(3, 7);
}`,
  },
  {
    id: 'types',
    label: 'Tipos e conversões',
    code: `int main() {
    int acertos = 3;
    int total = 5;
    double proporcao = static_cast<double>(acertos) / total;
    bool passou = proporcao >= 0.6;
    return passou ? 0 : 1;
}`,
  },
  {
    id: 'class',
    label: 'Classe e método',
    code: `class Contador {
public:
    void incrementar() {
        ++valor;
    }

private:
    int valor = 0;
};`,
  },
];
