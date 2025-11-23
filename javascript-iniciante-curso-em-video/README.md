## RESUMO DAS AULAS

## Data Types:

Em JavaScript, há os tipos primitivos, ou seja, são valores mais básicos da linguagem: eles não são objetos, não têm métodos próprios (com algumas exceções por causa do autoboxing) e não imutáveis. É um tipo básico, fundamental, indivisível, "primeiro". São eles:

- number (qualquer número - inteiro, decimal, NaN, Infinity)
- string ("Olá)
- boolean (true ou false)
- null (ausência intencional de valor)
- undefined (quando uma variável é declarada, mas não recebe valor)
<!-- - object (programação orientada a objetos)
    - Array
- function (tipo primitivo na linguagem JS, pois também funciona no paradigma funcional) -->

Características importantes dos tipos primitivos:
- imutáveis: um "texto" nunca muda, ou seja, ao modificá-lo, na verdade cria-se outro valor
- comparação de valor: dois números iguais são considerados iguais (10 === 10 -> true)
- armazenados diretamente na memória (na variável, como valores reais): ao contrário de objetos, que são armazenados por referência (não armazena diretamente na variável, )

## Comando typeoff
- usado para trabalhar com os tipos de dados acima

## Manipulação de Dados:

window.prompt retorna uma string

o programa entende que são somados duas strings, resultando em 5 + 5 = 55

como window.prompt recebe string, é preciso converter string em number utilizando:
        Number.parseInt(n) - se quero forçar o uso de inteiro
        Number.parseFloat(n) - se quero forçar o uso de float
        Number(n) - mais genérico, se não quero forçar int ou float, e ele retorna conforme cada tipo

conversão de número para string:
        String(n) - mais genérico, ou seja, converte qualquer valor para string de forma segura, funcionando até com null e undefined
        n.toString() - funciona bem para números, mas só funciona se o valor existir e tiver esse método

## Formatando Strings 

>> Template String

É uma forma de escrever texto que permite colocar variáveis dentro dele usando ${ }, sem precisar usar concatenação com +

${} -> interpolação de expressões ("place holder") -> é o espaço onde a variável ou expressão é colocada

Exemplo:
nome = 'Bruna'
idade = 35
nota = 5.5
`A aluna ${nome} com ${idade} anos tirou ${nota} pontos na prova.`
resultado: A aluna Bruna com 35 anos tirou 5.5 pontos na prova.

Obs: Não esquecer que, para formatação de strings, também há a concatenação através de '+' (ex: 'A aluna ' + nome + 'tirou' + nota + 'pontos na prova.')

>> s.lenght: informa quantos caracteres a string tem

>> s.toUpperCase(): transforma tudo em letra MAIÚSCULA

>> s.toLowerCase(): transforma tudo em letra MINÚSCULA

## Escrever na página HTML
>> document.wirte() é uma função que insere texto ou HTML diretamente no corpo da página, enquanto ela está sendo carregada. É usado apenas para aprendizado.
    -- document.writeln ou <br/> dentro dos parênteses: faz quebra de linha

## Formatando Números
>> toFixed(): arredonda um número e define quantas casas decimais ele deve ter
Exemplo:
let n1 = 6.789
n1.toFixed(2) // "6.79"

>> replace(): troca parte de um texto por outra coisa
Exemplo:
let n1 = 1545.50
n1.replace('.', ',') // "1545,50"

>> toLocaleString: formata um número como dinheiro, seguindo os padrões da moeda escolhida
Exemplo:
let n1 = 1545.50
n1.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}) // "R$ 1,545.50"
    // transforma um número em reais com vírgula e símbolo R$, conforme moeda corrente nacional do Brasil
    // pt-BR é o idioma do país
    // style: 'currency' é estilo de formatação da moeda
    // currency: 'BRL' é o tipo de moeda