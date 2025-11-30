# 📚 Resumo das Aulas de JavaScript - Curso em Vídeo

## 1. Data Types (Tipos de Dados)

Em JavaScript, os **tipos primitivos** são valores básicos da linguagem.  
Eles **não são objetos**, **não possuem métodos próprios** (com exceções devido ao autoboxing) e são **imutáveis**.

### Tipos primitivos

- **number** – qualquer número (inteiro, decimal, `NaN`, `Infinity`)
- **string** – `"Olá"`
- **boolean** – `true` ou `false`
- **null** – ausência intencional de valor
- **undefined** – variável declarada, mas sem valor

### Características importantes dos tipos primitivos

- **imutáveis**: os valores são fixos na memória, ou seja, qualquer operação que parece alterá-los, na verdade cria um novo valor em memória e a variável passa a apontar para esse novo valor (ex: `var x = 10` -> `x = x + 5` -> não mudou o valor 10, o que aconteceu foi que o programa criou um novo valor na memória para o 15 e atualizou a var x para apontar para esse novo valor)
- **comparação de valor**: dois números iguais são considerados iguais (ex: `10 === 10` -> `true`)
- **armazenados diretamente na variável**: tipos primitivos guardam o valor diretamente na variável, sem compartilhar memória com outras variáveis (ex: `var a = 10` -> 'a' guarda o valor 10 diretamente -> `var b = a` -> 'b' recebe uma cópia do valor 10 -> `b = 20` -> mudar 'b' não afeta 'a' -> `console.log(a)` -> mostra '10' -> `console.log(b)` -> mostra '20')

---

## 2. Verificação de Tipo (`typeof`)

Comando usado para verificar o **tipo de dado** de uma variável (ex: `typeoff 10` -> mostra como sendo do tipo `number`).

---

## 3. Manipulação e Conversão de Dados

### Entrada de Dados

A função **`window.prompt()`** é utilizada para capturar dados do usuário, mas **sempre retorna uma `string`**.

* Exemplo: Se o usuário insere `5` e `5` e eles são somados, o resultado é a concatenação `"55"`.

### Convertendo `string` para `number`

Como `window.prompt()` recebe string e caso haja operações matemáticas, é preciso converter `string` em `number` utilizando uma das seguintes funções:

- `Number.parseInt(n)` - converte para **inteiro** e força o uso do inteiro
- `Number.parseFloat(n)` - converte para **float** e força o uso do float
- `Number(n)` - conversão genérica (retorna o melhor tipo), ou seja, ele tenta transformar qualquer valor em um número

### Convertendo `number` para `string`

Já a conversão de `number` para `string` é feita utilizando um das duas funções:

- `String(n)` - converte qualquer valor para `string` de forma segura, mesmo que seja `null` ou `undefined`
- `n.toString()` - converte o valor para `string`, mas só funciona se o valor existir e possuir o método

---

## 4. Formatando Strings e Números

### Template Strings (interpolação)

Permitem embutir variáveis ou expressões diretamente na string usando a sintaxe `` ${expressão} `` (interpolação de expressões), eliminando a necessidade de concatenação com `+`

* Usa-se o **acento grave** (backtick: \`\`) em vez de aspas
* `${}` -> esse símbolo é chamado de *place holder*, que é o espaço onde a variável ou expressão é colocada

* Exemplo:
nome = 'Bruna'
idade = 35
nota = 5.5
`A aluna ${nome} com ${idade} anos tirou ${nota} pontos na prova.`
resultado: A aluna Bruna com 35 anos tirou 5.5 pontos na prova.

Obs: Não esquecer que, para formatação de strings, também há a concatenação através de '+' (ex: 'A aluna ' + nome + 'tirou' + nota + 'pontos na prova.')

### Métodos (formatação) do tipo `string`

**s.lenght**: informa o número de caractereses da string

**s.toUpperCase()**: transforma todos os caracteres **MAIÚSCULAS**

**s.toLowerCase**():** transforma todos os caracteres em **minúsculas**

### Métodos (formatação) do tipo `number`

**toFixed()**: arredonda um número e define quantas casas decimais ele deve ter
* Exemplo:
let n1 = 6.789
n1.toFixed(2) // "6.79"

**replace()**: troca parte de um texto por outra coisa
* Exemplo:
let n1 = 1545.50
n1.replace('.', ',') // "1545,50"

**toLocaleString**: formata um número como moeda, seguindo padrões regionais
Exemplo:
let n1 = 1545.50
n1.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}) // "R$ 1,545.50" -> na execução correta do Node, aparece "R$ 1.545,50"
    // transforma um número em reais com vírgula e símbolo R$, conforme moeda corrente nacional do Brasil
    // pt-BR é o idioma do país
    // style: 'currency' é estilo de formatação da moeda
    // currency: 'BRL' é o tipo de moeda

---

## 5. Operadores em JavaScript

### 5.1. Operadores Aritméticos

Usados para fazer cálculos

`+` (adição)
`-` (subtração)
`*` (multiplicação)
`/` (divisão real, que é a divisão normal e que pode resultar em número decimal -> ex: 10 / 3 = 3.33333)
`%` (módulo/resto, que é o que sobra depois de fazer uma divisão inteira -> ex: na divisão 10 / 3, o dividendo 10 dividido pelo divisor 3 dá o quociente 3 (3 x 3 = 9) e sobra um resto 1 -> portanto, 10 % 3 = 1)
`**` (potência)

**Obs.:** Há, também, o operador aritmético //, que é a divisão inteira sem resto (quando um número cabe exatamente dentro do outro, sem sobrar nada, ou seja, o resto é 0), mas que NÃO se aplica ao JavaScript

#### Precedência dos operadores aritméticos (ordem de resolução)
1. `()`
2. `**`
3. `*` `/` `%` (se todos juntos, sempre da esquerda para direita)
4. `+` `-` (se todos juntos, sempre da esquerda para direita)

### 5.2. Operadores de Atribuição

Guarda valores dentro de variáveis ou atualiza esses valores

`=` (atribuição):
    - exemplo:
        var a = 5 + 3
    - exemplo (autoatribuição):
        var n = 3
        n = n + 4 (soma o valor de n com 4 e autoatribui em n)

`+=` (soma e depois atribui)
    - exemplo:
        n = n + 4 se transforma em n += 4

`-=` (subtrai e depois atribui)
    - exemplo:
        n = n - 5 se transforma em n -= 5

**Obs.:** Essa simplificação de atribuição em casos de autoatribuição (ex: `+=`) se aplica a todos os operadores aritméticos.

**Obs.:** Há, também, **incremento** e **decremento** nas atribuições. É uma forma de simplificar, ainda mais, a atribuição. Incremento e decremento são representados por `++` e `--`, apenas.

**exemplo:** 'n = n - 5' se transforma em 'n -= 5' que se transforma em 'n--'

DIFERENÇA ENTRE INCREMENTO E DECREMENTO ANTES E DEPOIS DA VARIÁVEL:*
a) depois da variável (ex: x++): primeiro usa o valor e depois altera
exemplo:
`var x = 5`
`console.log(x++)` -> mostra 5 (usa primeiro)
`console.log(x)` -> agora mostra o valor de 'x' valendo 6

b) antes da variável (ex: ++x): primeiro altera e depois usa o valor
exemplo:
`var x = 5`
`console.log(++x)` -> mostra o valor atualizado sendo 6 (altera antes)
`console.log(x)` -> 'x' continua valendo 6 (apenas mostra)

### 5.3. Operadores Relacionais (Comparação)

Comparam valores e retornam `true` ou `false` (valor booleano)

`>` (maior)
`<` (menor)
`>=` (maior ou igual)
`<=` (menor ou igual)
`==` (igual -> compara apenas o valor)
`===` (estritamente igual -> compara valor e tipo)
`!=` (diferente -> compara apenas o valor)
`!==` (estritamente diferente -> compara valor e tipo)

### 5.4. Operadores Lógicos

Servem para combinar condições

`&&` (AND/E) - só é verdadeiro se **TODAS** as condições forem verdadeiras
`||` (OR/OU) - é verdadeiro se pelo menos **UMA** for verdadeira
`!` (NOT/NÃO) - inverte o valor: se true, vira false, e vice-versa

#### Precedência Lógica dos *Operadores Lógicos*
1.  **NOT** `!`
2.  **AND** `&&`
3.  **OR** `||`

*   **OUTRAS PRECEDÊNCIAS**

Se em uma mesma expressão houver **operadores aritméticos**, **relacionais** e **lógicos**, a ordem abaixo de precedência deve ser seguida:
    
* 1º: todos os operadores aritméticos
* 2º: todos os operadores relacionais
* 3º: todos os operadores lógicos
* 4º: operador ternário

Se em uma mesma expressão houver, além dos casos acima, mais de um operador **lógico**, também é necessário seguir a ordem de precedência abaixo:
    
* 1º: '!' (NOT/NÃO)
* 2º: '&&' (AND/E)
* 3º: '||' (OR/OU)

Se em uma expressão houver o **operador ternário**, além dos operadores acima, , aquele é o último a ser resolvido

### 5.5. Operador Ternário ('?' e ':')

É um jeito curto de escrever um `if/else`, ou seja, serve para escolher entre dois valores com base em uma condição

O formato do operador ternário é:

*teste ? true : false*
    
`condição ? valorSeVerdadeiro : valorSeFalso` // se a condição for verdadeira, retorna valorSeVerdadeiro (espaços são opcionais)

- exemplo:
    idade >= 18 ? "Adulto" : "Menor" // se a idade for maior ou igual a 18, retorne "Adulto"; se não, retorne "Menor"

---

## 6. Introdução ao DOM (Document Object Model)

DOM é uma representação da página que o JavaScript usa para modificar tudo que o usuário vê no navegador, organizando a página web e tornando-a interativa. Ele transforma o HTML em objetos que o JS consegue acessar e alterar.

Ele transforma os elementos HTML em objetos manipuláveis pelo JavaScript, permitindo:

* alterar textos e atributos

* mudar estilos

* criar ou remover elementos

* reagir a eventos (cliques, teclas, formulários etc.)

###🌳 Exemplo simplificado de árvore DOM
````
window (é a **raiz**)
│
├── location (URL)
│
├── history (histórico de navegação)
│
└── document (permite acessar o HTML inteiro)
    │
    └── html (é pai de <head> e <body>)
        │
        ├── head
        │   │
        │   ├── meta
        │   ├── title
        │   └── link
        │
        └── body (é pai de <header>, <main> e <footer>)
            │
            ├── header (é pai de <h1>)
            │   └── h1
            │
            ├── main
            │   ├── section
            │   │   ├── h2
            │   │   └── p
            │   └── article
            │       └── p
            │
            └── footer
                └── p
````

## Objeto Global `window`

~`window` é o **objeto** principal do navegador, a raiz de tudo. Ele contém várias funções e propriedades que permitem controlar a página e o próprio navegador.~

~* `window` = objeto~

~* `window.algumaCoisa()` = função (método dentro do objeto)~

~Exemplo:~
~`window.alert()`, `window.open()`, `window.setTimeout()` são **funções** que fazem parte do objeto `window`.~

~No JavaScript, quando `window.` é digitado, o navegador mostra uma lista de tudo o que esse objeto oferece: funções, propriedades e outros objetos internos.~

A explicação e os exemplos acima estão obsoletos. A explicação mais moderna sobre o assunto segue abaixo:

* O HTML define os elementos que aparecerão na interface.
* O navegador converte esse HTML em objetos DOM, que passam a existir dentro do `document`.
* O JavaScript seleciona esses elementos pelo `document` usando métodos como:
    `getElementById()`
    `querySelector()`
* Depois de selecionado, o elemento pode ser manipulado, por exemplo:
    modificando seu texto com `textContent`
    inserindo conteúdo com `innerHTML`
    alterando estilos via `style`
    registrando eventos como clique ou teclado
* O resultado é atualizado dinamicamente na página, sem recarregar o navegador.

Exemplo de criação de elemento no HTML:
    <p id="mensagem"></p>
* `<p>` é o elemento da página
* `id="mensagem"` é um identificador único usado pelo JavaScript

Exemplo de quando o JavaScript encontra esse elemento:
    const mensagem = document.getElementById("mensagem");
* `document` representa toda a página
* `getElementById` é o método de busca
* `"mensagem"` é o id do elemento
* `mensagem` passa a ser uma referência direta ao elemento `<p>` da página

Exemplo de quando o script modifica o elemento
    mensagem.textContent = "Conteúdo atualizado pelo script.";
* `textContent` altera o texto interno do elemento

### Métodos de Acesso dos Elementos

**Atenção** aos nomes dos métodos: getElement**s**By() faz uma busca múltipla (de coleção) e é preciso usar os colchetes `[]` para localizar um item específico; getElementBy() faz uma busca única e retorna um único elemento

* por **Marca** (Tag Name): busca elementos pela tag HTML e retorna uma coleção contendo todos os elementos com o mesmo nome, não apenas um elemento
    `document.getElementsByTagName('p')[0]`
-> dentro dos parênteses é colocado o nome da tag HTML (sem <>), como exemplo: `'p'`, `'div'`, `'h1'`
-> como retorna uma coleção, o uso dos colchetes `[]` serve para acessar um item específico dessa lista, onde o `[0]` é o primeiro

* por **ID**: seleciona um atributo **id**, que deve ser único na página, e retorna **um único elemento**
    `document.getElementById('titulo')`
-> dentro dos parênteses é colocado o valor do atributo `id` de um elemento, exatamente como está no HTML
-> exemplo: **HTML** -> `<p id="titulo"></p>` **JS** -> `getElementById('titulo')`

* por **Nome** (Name): busca elementos pelo atributo **name**, bastante comum em formulários, e retorna uma coleção contendo todos os elementos com o mesmo nome
    `document.getElementsByName('email')[0]`
-> dentro dos parênteses é colocado o valor do atributo `name`, usado principalmente em formulários
-> exemplo: **HTML** -> `<input name="email">` **JS** -> `getElementsByName('email')`

* por **Classe** (Class Name): seleciona todos os elementos que possuem uma classe específica e o retorno é uma coleção contendo todos esses elementos encontrados da classe específica
    `document.getElementsByClassName('ativo')`
-> dentro dos parênteses é colocado exatamente o nome da classe
-> como retorna uma coleção, o uso dos colchetes `[]` serve para acessar um item específico dessa lista
-> exemplo: **HTML** -> `<div class="ativo"></div>`
            **HTML** -> `<p class="ativo"></p>`
            **JS** -> `document.getElementsByClassName('ativo')`

* por **Seletor CSS** (Query Selector): é usado para selecionar um único elemento da página, usando qualquer seletor CSS; ele recebe uma string, dentro dos parênteses, que é exatamente um seletor do CSS, e retorna o(s) elemento(s) que combina(m) com esse seletor conforme o que foi usado (*vide* abaixo)
    `querySelector()` → retorna o primeiro elemento encontrado
    `querySelectorAll()` → retorna todos os elementos que combinam

-> dentro dos parênteses é colocado o mesmo tipo de seletor usado em CSS, a saber:
*   * seleção por ID
    `document.querySelector("#titulo");`
    
    * seleção por classe
    `document.querySelector(".botao");`

    * seleção por tag
    `document.querySelector("p");`

    * seleção por hierarquia
    `document.querySelector("section p");`

    * seleção por atributo
    `document.querySelector("input[type='text']");`

    * seleção por classe dentro de classe
    `document.querySelector(".card .titulo");`

    * seleção por ID dentro de algo
    `document.querySelector("header #menu);`

-> exemplo:
**HTML** -> `<p class="mensagem">Olá!</p>`
**JS** -> `const msg = document.querySelector(".mensagem");`
                      `msg.textContent = "Texto alterado";`

**Atenção - Como funcionam os seletores**
* `#id` representa um ID: é um identificador único de um elemento e apenas existe uma vez na página (identifica um item específico)
-> exemplo: `<p id="titulo">Meu título</p>`
            `<div id="menu"></div>`
            **como seleciona no JS**: `document.querySelector("#titulo")`

* `.classe` representa uma classe: pode ser usada por vários elementos ao mesmo tempo e serve, por exemplo, para aplicar o mesmo estilo ou lógica a diversos itens
-> exemplo: `<p class="destaque">Texto A</p>`
            `<p class="destaque">Texto B</p>`
            `<div class="destaque"></div>`
            **como seleciona no JS**: `document.querySelector(".destaque")`

* `tag` seleciona por nome de elemento
-> exemplo: `document.querySelector("div");`

---

## 7. Eventos DOM (Document Object Model)

Eventos são ações ou ocorrências que acontecem na página e que o JavaScript pode capturar e responder. Eles representam situações como:

* clique
* digitação
* movimento do mouse
* envio de formulário

-> exemplo: 
            `botao.addEventListener("click", () => {
            console.log("Botão clicado!");
            });`


Eventos são fundamentais para interatividade, pois permitem executar funções quando o usuário age na página.

---

## 8. Condições

Condições em JavaScript são regras que o código usa para decidir o que fazer.

Elas funcionam como perguntas de "sim" ou "não" e, a depender da resposta, o programa toma um caminho diferente.

**Como funciona**

Escreve-se uma expressão que pode ser `true` ou `false` e, com base nesse resultado, o JavaScript executa um bloco de código específico.

* Exemplo simples:
````
let idade = 18;

if (idade >= 18) {
    console.log("Pode entrar);
} else {
    console.log("Não pode entrar");
}
````
* Tradução:
    - `if` pergunta: "a idade é maior ou igual a 18?"
    - `true`? executa-se o código dentro do primeiro bloco e exibe "Pode entrar"
    - `false`? pula para o `else` e exibe "Não pode entrar"

**Para que servem?**

As condições servem para tomar decisões dentro do programa, controlar o fluxo de aplicação e reagir a diferentes situações.

**Tipos mais comuns de condições**

* `if` (se) -> verifica uma condição
* `if ... else` (se ... senão) -> faz uma coisa se for `true` e outra se for `false`
* `else if`(caso contrário, se ...) -> permite várias verificações em sequência
* `switch` (seleção de casos) -> útil quando há muitos casos diferentes

* Exemplo simples:
````
if (x > 10) { // se x for maior que 10
    ...
} else if (x > 5) { // senão, se x for maior que 5
    ...
} else { // senão
    ...
}

switch (cor) { // escolha a cor
    case "vermelho": // caso seja "vermelho"
        console.log("Pare");
        break;

    case "amarelo": // caso seja "amarelo"
        console.log("Atenção");
        break;

    case "verde": // caso seja "verde"
        console.log("Siga");
        break;
    
    default: // caso contrário
        console.log("Cor inválida");
}
````

### 8.1. Condições Aninhadas

São estruturas onde um `if` é colocado dentro de outro `if`. Elas são usadas quando uma verificação só faz sentido depois que a outra já foi confirmada.

Exemplo:
````
if (idade >= 18) {
  if (temDocumento) {
    console.log("Pode entrar");
  } else {
    console.log("Precisa apresentar um documento");
  }
} else {
  console.log("Menores de idade não podem entrar");
}
````

Esse tipo de lógica permite criar decisões mais detalhadas, organizando regras do mais genérico para o mais específico.

### 8.2. Condições Múltiplas

A condição múltipla é usada quando é necessário testar várias possibilidades (valores fixos) dentro da mesma estrutura de decisão. Em JavaScript, isso é feito com `if`, `else if` e `else`.

Ela permite verificar diferentes cenários de forma organizada, sem precisar aninhar vários `if` dentro de outros.

Exemplo:
````
if (nota >= 90) {
  console.log("A");
} else if (nota >= 80) {
  console.log("B");
} else if (nota >= 70) {
  console.log("C");
} else {
  console.log("Reprovado");
}
````

Cada `else if` representa uma nova condição, testada apenas se as anteriores forem falsas. Isso torna o código mais claro e fácil de manter quando há várias possibilidades diferentes.

### 8.2.1. Condções Múltiplas (com switch)

A condição múltipla também pode ser feita com `switch`, uma estrutura usada quando você precisa comparar um mesmo valor contra várias possibilidades, ou seja, quando há comparação de um único valor com várias opções iguais (ex: País === Brasil / EUA / Portugal).

Ela deixa o código mais limpo e organizado quando há muitas opções fixas.

Exemplo:
````
switch (cor) {
  case 'vermelho':
    console.log('Pare');
    break;
  case 'amarelo':
    console.log('Atenção');
    break;
  case 'verde':
    console.log('Siga');
    break;
  default:
    console.log('Cor inválida');
}
````

## 9. Repetições (Loops)

Repetições (loops) são estruturas que permitem executar um bloco de código várias vezez, de forma automática, enquanto uma condição for verdadeira. Isso deixa o código mais eficiente.

### Tipos Principais

*   `while` (enquanto): avalia uma condição antes de cada repetição e, quando **verdadeira**, executa o bloco enquanto essa condição permanecer verdadeira; do contrário, se for **falsa**, para e o loop é encerrado.

É um tipo de repetição baseado em *condição contínua*, ou seja, ideal para processos que dependem de uma condição que pode mudar dinamicamente (não se sabe quantas vezes haverá repetição). Usa-se quando: a) precisa **esperar** algo acontecer; b) precisa **repetir até que algo deixe de ser verdadeiro**; e c) não quer amarrar a lógica a um contador. 

É uma estrutura de repetição com teste lógico no início.

>> Estrutura:
>>> while (condição) {
>>>     // bloco a ser repetido
>>> }

````
while (i < 5) {                     // enquanto a condição (i menor que 5) for verdadeira, o bloco será repetido
    console.log(i)                  // exibe o valor atual de i no console
    i++                             // incrementa i para evitar loop infinito
}
````

* `for` (para): executa o bloco de código enquanto a condição for **verdadeira**, atualizando o contador a cada ciclo.

É um tipo de repetição baseado em *controle explícito de iteração*, ou seja, é ideal para percorrer sequências, coleções, intervalos e contadores (laços com sequência ou contagens bem definidas). Usa-se quando: a) precisa **iterar sobre algo** con controle preciso; b) quer trabalhar com **índices**; e c) quer deixar explícito onde a repetição começa, como avnaça e quando termina. É um loop "*para cada passo, execute isso*".

É uma estrutura de repetição que controla a repetição por meio de três partes: **início**, **condição** e **encerramento**.

>> Estrutura:
>>> for (inicio; teste; incr) {
>>>     // bloco a ser repetido
>>> }

````
for (let i = 0; i < 5; i++) {     // inicia i em 0 e repete o loop enquanto i for menor que 5, incrementando i a cada volta
    console.log(i)                // exibe o valor atual de i no console
}
````

* `do...while` (faça...enquanto): primeiro executa o bloco de código do `do` sem verificar a condição e, em seguida, o `while` verifica a condição => se for **verdadeira**, o bloco `do` é repetido enquanto a condição for verdadeira; e se for **falsa**, para e o loop é encerrado.

É um tipo de repetição que o bloco deve rodar *pelo menos uma vez*, sendo ideal para ações que precisam ser executadas antes da validação. Usa-se quando: a) a ação precisa acontecer **1 vez antes do teste**; e b) **depende de uma entrada inicial** antes de decidir se continua.

É uma estrutura de repetição com teste lógico no final.

>> Estrutura:
>>> do {
>>>     // bloco a ser repetido
>>> } while (condição)

````
do {                            // o bloco do `do` é executado primeiro sem verificar a condição (true ou false)
    console.log(i)              // mostra o valor atual de i no console
    i++                         // incrementa i para evitar loop infinito

/*
Depois que executa todo o bloco acima, a condição é verificada (i é menor do que 5?)

- Se sim, volta ao `do` e repete o bloco
- Se não, para o loop

Ou seja, o teste acontece APÓS a execução
*/

} while (i < 5)

````

## 10. Variáveis Compostas

Variáveis compostas são variáveis que conseguem **armazenar vários valores ao mesmo tempo** dentro de um único identificador. Ao invés de criar várias variáveis separadas (ex: `v1`, `v2`, `v3`...), usamos uma única estrutura que guarda vários elementos organizados.

Array tem vários elementos, onde cada elemento é composto por seu valor e uma chave de identificação.

Um exemplo mais comum é o **array**:

````
let numeros = [5, 8, 2, 9, 3]       // array de 5 elementos, onde cada elemento tem seu valor e índice
````

No caso acima, `numeros` é uma variável que possui 5 valores.

### Características
* Os valores ficam guardados em **posição**, chamada *índice*.
* Os índices começam no **0**.
* Podemos **acessar**, **alterar** ou **adicionar** valores facilmente.

Exemplo de acesso:

````
let numeros = [5, 8, 2, 9, 3]

numeros[0] = 5
numeros[3] = 9
````

### Quando usar?

As variáveis compostas devem ser usadas quando for preciso trabalhar com **vários valores relacionados**, como listas de números, nomes, produtos etc.

### Métodos úteis para arrays

* `push()`: adiciona um valor no final.

````
let numeros = [5, 8, 2]

numeros.push(7)

resultado: let numeros = [5, 8, 2, 7]
````

* `sort()`: ordena os valores de forma crescente (como strings por padrão).

````
let numeros = [5, 8, 2, 7]

numeros.sort()

resultado: let numeros = [2, 5, 7, 8]
````

* `length()`: retorna quantos elementos existem no array.

````
let numeros = [5, 8, 2, 7]

numeros.length()

resultado: let numeros = 4
````

* `indexOf()`: indica o índice de um valor dentro do array e, caso não exista valor, o retorno é -1.

````
let numeros = [5, 8, 2, 7]

numeros.indexOf(7)
numeros.indexOf(10)

resultado: let numeros = 3             // qual o índice do valor '7' dentro do array? 3
resultado: let numeros = -1             // qual o índice do valor '10' dentro do array? -1 (não existe)
````

## 11. Funções

Funções são blocos criados para executar uma tarefa específica. Elas permitem **reutilizar o código**, organizar melhor o programa e evitar repetição. Ou seja, são **ações** executadas assim que são **chamadas** ou em decorrência de algum **evento**.

### Como funcionam?

Uma função:

* é **declarada** (criada);
* pode receber **parâmetros** ou não;
* executa um **conjunto** de instruções;
* pode **retornar um valor** (opcional); e
* pode ser chamada **várias vezes**.

Exemplo:

````
function somar(a, b) {
    return a + b
}

let resultado = somar(5, 3)
console.log(resultado)          // 8
````

### Por que usar funções?

* Evitam repetir código
* Melhoram a organização
* Deixam o programa mais claro
* Facilitam a manutenção e testes

### Tipos de Funções

#### Funções sem retorno

Uma função pode **não retornar nada**. Nesse caso, ela apenas **executa algo**, como mostrar uma mensagem ou atualizar a tela.

Exemplo:

````
function saudacao() {
    console.log('Olá!')
}

saudacao()                  // executa, mas não retorna valor
````

Usa-se quando o objetivo for **fazer uma ação**, não gerar um resultado.

#### Funções com parâmetros opcionais

Uma função pode ter parâmetros que não são obrigatórias. Se não forem informados, assumem um **valor padrão**.

Exemplo:

````
function multiplicar(a, b = 1) {
    return a * b
}

multiplicar(5)              // 5   (usa o padrão b = 1)
multiplicar(5, 3)           // 15
````

Usa-se quando o objetivo for **evitar erros** por parâmetros faltando.

#### Funções sem parâmetros

Uma função também pode **não receber nenhum valor**.

Exemplo:

````
function mostrarHora() {
    console.log(new Date().getHours())
}
````

Usa-se quando a **função já sabe o que precisa fazer**.

#### Arrow functions (=>)

Arrow functions são uma forma **mais curta** de escrever funções.

* Forma tradicional

````
function dobro(n) {
    return n * 2
}
````

* Arrow function

````
const dobro = n => n * 2
````

#### Função recursiva

Uma função recursiva é uma função que chama **a si mesma** para resolver um problema menor até chegar a um caso base que encerra a recursão. É útil quando um problema pode ser dividido em subproblemas menores da mesma natureza.

Ou seja, a recursão funciona como uma pilha: cada chamada cria outra até chegar ao caso base; depois os valores retornam em ordem inversa, montando o resultado final.

Exemplo:

````
function fatorial(n) {
    if (n == 1) {                                   // caso base
        return 1
    } else {                                        // chamada recursiva
        return n * fatorial(n - 1)
    }
}
````

* Como funciona?

A função se chama repetidamente com valores menores e, quando atinge o **caso base**, para de chamar a si mesma. As chamadas vão retornando em cadeia até formar o resultado final.
