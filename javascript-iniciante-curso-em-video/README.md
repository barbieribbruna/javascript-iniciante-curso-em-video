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

    - exemplo: 'n = n - 5' se transforma em 'n -= 5' que se transforma em 'n--'

    *>> DIFERENÇA ENTRE INCREMENTO E DECREMENTO ANTES E DEPOIS DA VARIÁVEL:*
        a) depois da variável (ex: x++): primeiro usa o valor e depois altera
            - exemplo:
            var x = 5
            console.log(x++) -> mostra 5 (usa primeiro)
            console.log(x) -> agora mostra o valor de 'x' valendo 6

        b) antes da variável (ex: ++x): primeiro altera e depois usa o valor
            - exemplo:
            var x = 5
            console.log(++x) -> mostra o valor atualizado sendo 6 (altera antes)
            console.log(x) -> 'x' continua valendo 6 (apenas mostra)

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

>> Se em uma mesma expressão houver **operadores aritméticos**, **relacionais** e **lógicos**, a ordem abaixo de precedência deve ser seguida:
    
* 1º: todos os operadores aritméticos
* 2º: todos os operadores relacionais
* 3º: todos os operadores lógicos
* 4º: operador ternário

>> Se em uma mesma expressão houver, além dos casos acima, mais de um operador **lógico**, também é necessário seguir a ordem de precedência abaixo:
    
* 1º: '!' (NOT/NÃO)
* 2º: '&&' (AND/E)
* 3º: '||' (OR/OU)

>> Se em uma expressão houver o **operador ternário**, além dos operadores acima, , aquele é o último a ser resolvido

### 5.5. Operador Ternário ('?' e ':')

É um jeito curto de escrever um `if/else`, ou seja, serve para escolher entre dois valores com base em uma condição

O formato do operador ternário é:

*teste ? true : false*
    
`condição ? valorSeVerdadeiro : valorSeFalso` // se a condição for verdadeira, retorna valorSeVerdadeiro (espaços são opcionais)

- exemplo:
    idade >= 18 ? "Adulto" : "Menor" // se a idade for maior ou igual a 18, retorne "Adulto"; se não, retorne "Menor"


