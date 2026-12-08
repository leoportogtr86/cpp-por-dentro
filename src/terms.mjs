const terms = {
  translation_unit: ['Arquivo C++', 'É a raiz da árvore. Ela reúne tudo que aparece no trecho, como funções, classes e diretivas.'],
  function_definition: ['Definição de função', 'Reúne o tipo de retorno, a assinatura e o corpo com as instruções da função.'],
  function_declarator: ['Assinatura da função', 'Identifica o nome da função e a lista de parâmetros. O tipo de retorno aparece em outra parte da definição.'],
  parameter_list: ['Lista de parâmetros', 'É o trecho entre parênteses que agrupa os parâmetros da função.'],
  parameter_declaration: ['Parâmetro', 'Declara uma entrada da função, normalmente com tipo e nome.'],
  compound_statement: ['Bloco de código', 'As chaves agrupam instruções que pertencem ao mesmo bloco.'],
  declaration: ['Declaração', 'Introduz um nome e o seu tipo. Aqui pode haver também um valor inicial.'],
  init_declarator: ['Declaração com inicialização', 'Agrupa o nome declarado e a expressão usada como valor inicial.'],
  primitive_type: ['Tipo fundamental', 'Especifica um tipo básico da linguagem, como int, bool ou double.'],
  type_identifier: ['Nome de tipo', 'Identifica um tipo nomeado, como uma classe ou um alias.'],
  identifier: ['Identificador', 'É um nome usado no código, por exemplo o nome de uma variável ou função.'],
  field_identifier: ['Nome de membro', 'Identifica um campo ou método de uma estrutura ou classe.'],
  number_literal: ['Literal numérico', 'É um número escrito diretamente no código.'],
  string_literal: ['Literal de texto', 'É uma sequência de caracteres escrita diretamente no código, entre aspas.'],
  for_statement: ['Laço for', 'Repete o bloco enquanto a condição for verdadeira. No for clássico, você encontra inicialização, condição e atualização.'],
  for_range_loop: ['Laço por intervalo', 'Percorre os elementos de uma coleção, um por vez.'],
  while_statement: ['Laço while', 'Testa a condição antes de cada repetição do bloco.'],
  if_statement: ['Condição if', 'Escolhe o que executar de acordo com o resultado de um teste.'],
  condition_clause: ['Condição', 'Agrupa o teste que controla o desvio ou a repetição.'],
  conditional_expression: ['Operador ternário', 'Escolhe entre duas expressões de acordo com uma condição: teste ? valor1 : valor2.'],
  return_statement: ['Retorno', 'Encerra a função e, quando há uma expressão, devolve seu resultado.'],
  expression_statement: ['Instrução de expressão', 'Usa uma expressão como instrução. Normalmente termina com ponto e vírgula.'],
  binary_expression: ['Expressão com dois operandos', 'Combina ou compara dois valores, como em a + b ou i <= 5.'],
  assignment_expression: ['Atribuição', 'Altera o valor de um alvo. Em soma += i, o resultado da soma volta para soma.'],
  update_expression: ['Incremento ou decremento', 'Altera um valor em uma unidade, usando ++ ou --.'],
  call_expression: ['Chamada de função', 'Aplica uma função ou outro objeto chamável a uma lista de argumentos.'],
  argument_list: ['Argumentos da chamada', 'Agrupa os valores passados à função no momento da chamada.'],
  template_function: ['Função com argumentos de template', 'O trecho entre < e > fornece argumentos de template explicitamente.'],
  class_specifier: ['Classe', 'Agrupa dados e comportamentos em um tipo próprio.'],
  struct_specifier: ['Estrutura', 'Define um tipo que agrupa membros. Em struct, o acesso padrão é público.'],
  field_declaration_list: ['Corpo do tipo', 'É a região entre chaves que contém os membros e os controles de acesso.'],
  field_declaration: ['Declaração de membro', 'Declara um campo ou outro membro dentro de um tipo.'],
  access_specifier: ['Controle de acesso', 'Indica se os membros seguintes são public, protected ou private.'],
  comment: ['Comentário', 'É uma anotação do código e não faz parte das instruções executadas.'],
  preproc_include: ['Diretiva #include', 'Pede ao pré-processador para incluir um cabeçalho. O app só reconhece a diretiva; não abre o cabeçalho.'],
  ERROR: ['Trecho não reconhecido', 'O analisador não reconheceu este fragmento. Veja se falta fechar algo ou se o trecho ainda está sendo escrito.'],
};

export function describe(node) {
  if (node.isMissing) {
    return ['Elemento esperado', 'Este ponto marca um elemento que o analisador esperava, mas não encontrou no texto.'];
  }
  return terms[node.type] ?? [
    node.type.replaceAll('_', ' '),
    'Este é um nó da gramática C++. Use os nós vizinhos para ver como ele se encaixa no trecho.',
  ];
}
