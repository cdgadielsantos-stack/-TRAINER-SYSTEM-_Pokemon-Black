# Pokémon Black Team Planner

Uma Pokédex pessoal para planejar e acompanhar uma campanha de **Pokémon Black Version**, da escolha do inicial até a conclusão da história principal e do trecho pós-Liga planejado.

O projeto reúne dados da equipe, locais de captura, evoluções, golpes, Natures, itens, etapas da jornada e checklists em uma aplicação web responsiva. O progresso fica salvo no navegador, sem conta, servidor ou banco de dados.

> **Escopo:** os dados e recomendações são voltados à versão original **Pokémon Black** (Geração V). Black 2 e White 2 não são tratados como se fossem a mesma versão. Quando algum dado ainda não está confirmado ou só fica disponível mais tarde, a interface o identifica.

## Índice

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Equipe planejada](#equipe-planejada)
- [Capturas e evoluções](#capturas-e-evoluções)
- [Golpes e disponibilidade](#golpes-e-disponibilidade)
- [Natures](#natures)
- [Itens](#itens)
- [Jornada](#jornada)
- [Salvamento e dados do treinador](#salvamento-e-dados-do-treinador)
- [Tecnologias e estrutura](#tecnologias-e-estrutura)
- [Como executar](#como-executar)
- [Fontes e recursos externos](#fontes-e-recursos-externos)
- [Limitações conhecidas](#limitações-conhecidas)
- [Créditos e aviso](#créditos-e-aviso)

## Visão geral

O **Pokémon Black Team Planner** é uma aplicação estática feita com HTML, CSS e JavaScript puro. A interface tem tema escuro inspirado em uma Pokédex, detalhes vermelhos, navegação lateral, cartões interativos e layout adaptado para telas menores.

O planejamento acompanha seis parceiros definidos para a campanha:

1. Emboar
2. Krookodile
3. Excadrill
4. Jellicent
5. Galvantula
6. Haxorus

As telas são preenchidas a partir dos dados centralizados em `js/data.js`. As interações — como marcar uma captura ou selecionar uma Nature — atualizam o estado da aplicação, salvam no armazenamento local e atualizam os indicadores relacionados.

## Funcionalidades

### 1. Dashboard

- Mostra o progresso da jornada e a próxima etapa ainda pendente.
- Exibe os seis Pokémon planejados e quantos já foram marcados como capturados.
- Apresenta a conclusão do checklist geral.
- Oferece atalhos para as fichas da equipe, a jornada e o checklist.
- Atualiza seus indicadores a partir do progresso salvo; eles não são valores fixos de demonstração.

### 2. Minha equipe

- Exibe um cartão expansível para cada Pokémon.
- Apresenta números da Pokédex de Unova e da National Pokédex, nomes e tipos em inglês e português.
- Mostra artwork, com tentativa de fallback para sprite quando o artwork não carregar.
- Detalha linha evolutiva, níveis, habilidades e informações de captura.
- Destaca habilidades preferidas e identifica habilidades ocultas.

### 3. Planejamento de capturas

- Lista os seis Pokémon e suas formas iniciais.
- Mostra método, local recomendado, nível de encontro conhecido e locais alternativos cadastrados.
- Permite marcar e desmarcar cada captura.
- Atualiza o total e a barra de progresso, também refletidos no Dashboard.

### 4. Evoluções

- Apresenta as linhas evolutivas planejadas.
- Permite acompanhar cada evolução individualmente.
- Atualiza os totais e a porcentagem de conclusão.

### 5. Ataques e habilidades

- Exibe os golpes planejados com tipo, categoria, potência, precisão, PP e instruções de obtenção.
- Identifica se cada golpe é planejado para antes da Liga, para o fim de jogo ou para o pós-Liga.
- Permite filtrar os golpes por Pokémon.
- Explica correções de compatibilidade relevantes para a versão original.
- Mostra as habilidades nas fichas da equipe; o checklist permite registrar a habilidade padrão observada no jogo.

### 6. Natures

- Inclui o catálogo das 25 Natures da Geração V.
- Recomenda uma Nature principal e uma alternativa para cada integrante da equipe.
- Permite registrar a Nature obtida para cada Pokémon.
- Informa os atributos aumentados e reduzidos e compara a escolha com as recomendações.
- Trata Natures neutras sem atribuir a elas alterações de atributos.

### 7. Itens e TMs

- Organiza itens equipáveis, itens de cura, berries e máquinas relacionadas aos golpes planejados.
- Apresenta efeitos, locais de obtenção e indicações de uso cadastradas.
- Identifica recomendações opcionais e disponibilidade não confirmada.
- Permite filtrar a lista por categoria.
- As TMs e HMs relacionadas aos golpes são derivadas dos dados de obtenção dos movimentos, reduzindo duplicação.

### 8. Ordem da jornada

- Apresenta dez marcos em ordem, desde o primeiro Ginásio até os objetivos pós-Liga cadastrados.
- Inclui localidades, objetivos da história e notas de equipe e recursos.
- Permite marcar cada marco como concluído.
- Sincroniza o estado com o indicador de progresso da jornada e com o Dashboard.

### 9. Checklist geral

O checklist reúne tarefas independentes em seis grupos:

- Capturas.
- Evoluções.
- Habilidades padrão.
- Natures.
- Golpes planejados.
- Itens equipáveis.

O total e o percentual são calculados a partir dos dados atuais. Com o conteúdo incluído nesta versão, o checklist contém **69 tarefas**. Itens equipáveis têm estados separados para “obtido” e “equipado”; o portador pode ser selecionado quando aplicável. Itens opcionais continuam identificados como opcionais.

### 10. Perfil do treinador

- Permite alterar o nome do treinador (até 20 caracteres).
- Permite escolher entre 12 avatares de Poké Bola: Poké, Great, Ultra, Master, Premier, Luxury, Heal, Quick, Dusk, Dive, Net e Timer Ball.
- Os avatares são desenhados com CSS; não precisam de arquivos de imagem adicionais.
- O perfil aparece no cartão lateral e no rodapé do Dashboard.

### 11. Exportação, importação e reinício

- **Exportar:** baixa o progresso atual como um arquivo JSON.
- **Importar:** carrega um arquivo JSON de progresso compatível.
- **Reiniciar:** pede confirmação antes de restaurar o planejamento e o perfil padrão.

### 12. Integração de dados da PokéAPI (Etapa 2)

- Carrega exclusivamente a Pokédex `original-unova`, identificada pela PokéAPI como pertencente ao grupo de versões `black-white`.
- Confere a região, o grupo de versões, os números regionais de `#000` a `#155` e as 156 entradas esperadas antes de aceitar os dados; Victini permanece no número regional `#000`.
- Mantém em cache local apenas o índice regional por até 30 dias. Se a API falhar depois de um cache válido ter expirado, usa esse cache e informa que está offline.
- O cache usa a chave independente `pokemon-black-unova-dex-cache-v1`; ele não altera o progresso da equipe nem a chave `pokemon-black-team-planner`.
- Esta etapa não substitui nem altera os seis Pokémon já planejados.

### 13. Pokédex regional (Etapa 3)

- A nova seção apresenta as 156 entradas de `original-unova`, com número regional, número nacional, imagem e tipos.
- Permite pesquisar pelo nome em inglês ou pelos números regional/nacional, filtrar por tipo, ordenar e carregar mais resultados em lotes de 24.
- Dados adicionais de imagem e tipo são carregados apenas para os cartões exibidos. Ao aplicar um filtro de tipo, a aplicação carrega os dados de tipo necessários para toda a lista.
- As informações adicionais ficam em cache por até 30 dias usando a chave independente `pokemon-black-unova-pokemon-cache-v1`. O botão **Reiniciar** não apaga esse cache nem o índice da Pokédex.
- Para cada cartão exibido, a aplicação consulta e armazena em cache o nome da espécie em português quando a PokéAPI o disponibiliza. A pesquisa também considera nomes localizados já carregados; quando não há tradução, o nome original em inglês permanece.
- O filtro **Selecionados** usa a equipe ativa do Team Builder independente. **Capturados** continua desativado porque ainda não existe um rastreador independente de captura; nenhum dos filtros lê ou altera o progresso antigo.

### 14. Ficha individual da Pokédex (Etapa 4)

- Clique ou pressione Enter/Espaço em um cartão para abrir a ficha sem sair da Pokédex.
- As abas **Geral**, **Atributos**, **Habilidades**, **Evoluções** e **Golpes** mostram informações sob demanda; chamadas de abas que não estão abertas não são feitas antecipadamente.
- A visão geral apresenta artwork, números regional e nacional, tipos, altura, peso e descrição da Pokédex para Pokémon Black quando disponível. Se não existir texto específico de Black, a ficha identifica a versão da descrição alternativa.
- A aba de atributos exibe HP, Ataque, Defesa, Ataque Especial, Defesa Especial, Velocidade, barras comparativas e total.
- Habilidades e descrições são consultadas na PokéAPI. Para os seis Pokémon do plano atual, a recomendação já cadastrada é indicada também na forma inicial/evoluída correspondente; para as outras espécies não é inventada uma recomendação estratégica.
- A linha evolutiva mostra as formas e imagens, os níveis e as condições retornadas pela PokéAPI.
- A lista de golpes considera somente o grupo `black-white` (Geração V); cada movimento informa tipo, categoria, poder, precisão e métodos de obtenção. Os detalhes são carregados em páginas de 15 para evitar consultas desnecessárias.
- Os detalhes usam o cache independente `pokemon-black-unova-detail-cache-v1`, com validade de 30 dias. Essa chave é separada do progresso `pokemon-black-team-planner` e dos caches do índice e dos cartões; reiniciar o planejamento não remove esses dados nem modifica o time existente.

### 15. Team Builder independente (Etapas 5 e 6)

- Permite criar e nomear equipes alternativas, alternar entre elas e manter até seis espécies por equipe.
- A ficha individual inclui **Adicionar à equipe**. A seleção preenche o próximo espaço vazio; duplicatas na mesma equipe são bloqueadas.
- Cada integrante pode ser removido ou marcado para substituição. A escolha substituta é feita diretamente na Pokédex.
- Os cartões mostram nome, imagem, número nacional e tipos. O filtro **Selecionados** limita a Pokédex à equipe ativa.
- As equipes alternativas não compartilham a chave `pokemon-black-team-planner` e não alteram a equipe de campanha, capturas, evoluções, checklist, jornada ou perfil do treinador.
- Na Etapa 6, as equipes, os integrantes, o nome da equipe ativa e o próximo identificador são salvos automaticamente em `pokemon-black-team-builder-v1`. O formato é versionado para permitir futuras migrações independentes.
- Excluir uma equipe exige confirmação; a última equipe não pode ser excluída. Não há migração, limpeza ou sobrescrita da chave antiga de progresso.
- Se os dados independentes estiverem inválidos ou o navegador bloquear o armazenamento, a aplicação informa o problema e evita substituir dados que não conseguiu ler. Nesse caso, mudanças na sessão não são persistidas.

## Equipe planejada

| Pokémon final | Forma inicial | Tipo(s) | Nature recomendada | Nature alternativa |
| --- | --- | --- | --- | --- |
| Emboar | Tepig | Fire / Fighting — Fogo / Lutador | Adamant — Firme | Jolly — Alegre |
| Krookodile | Sandile | Ground / Dark — Terra / Sombrio | Adamant — Firme | Jolly — Alegre |
| Excadrill | Drilbur | Ground / Steel — Terra / Aço | Adamant — Firme | Jolly — Alegre |
| Jellicent | Frillish | Water / Ghost — Água / Fantasma | Bold — Ousada | Calm — Calma |
| Galvantula | Joltik | Bug / Electric — Inseto / Elétrico | Timid — Medrosa | Modest — Modesta |
| Haxorus | Axew | Dragon — Dragão | Adamant — Firme | Jolly — Alegre |

As Natures são recomendações estratégicas, não requisitos para concluir a campanha. O aplicativo permite registrar outra Nature válida e indica quando ela não corresponde às recomendações.

## Capturas e evoluções

Os locais e níveis abaixo são os cadastrados no projeto para Pokémon Black. A interface também pode mostrar locais alternativos quando disponíveis.

| Forma inicial | Local ou método recomendado | Níveis de encontro cadastrados | Evolução |
| --- | --- | --- | --- |
| Tepig | Escolhido como Pokémon inicial | — | Pignite no nível 17; Emboar no nível 36 |
| Sandile | Route 4 | 15–18 | Krokorok no nível 29; Krookodile no nível 40 |
| Drilbur | Nuvens de poeira em Wellspring Cave | 10–13 | Excadrill no nível 31 |
| Frillish | Surf nas Routes 17 e 18 | 5–15 | Jellicent no nível 40 |
| Joltik | Chargestone Cave | 24–27 | Galvantula no nível 36 |
| Axew | Mistralton Cave | 30–31 | Fraxure no nível 38; Haxorus no nível 48 |

Tepig é obtido pela escolha inicial, não por encontro selvagem. Os níveis e locais podem variar conforme o método ou a área; consulte as notas da própria aplicação e as referências listadas nela.

## Golpes e disponibilidade

Cada Pokémon tem quatro golpes planejados (24 associações Pokémon/golpe no total). Alguns golpes são compartilhados entre mais de um integrante.

| Pokémon | Golpes planejados |
| --- | --- |
| Emboar | Heat Crash, Hammer Arm, Wild Charge, Rock Slide |
| Krookodile | Earthquake, Crunch, Rock Slide, Brick Break |
| Excadrill | Earthquake, Metal Claw, Rock Slide, Swords Dance |
| Jellicent | Surf, Shadow Ball, Ice Beam, Recover |
| Galvantula | Thunder, Bug Buzz, Volt Switch, Energy Ball |
| Haxorus | Dragon Claw, Dragon Dance, Earthquake, X-Scissor |

Os nomes dos golpes aparecem em inglês e, quando cadastrada, em português. A aplicação também mostra dados de combate e como obter cada golpe. Disponibilidade posterior é identificada: por exemplo, Earthquake para Krookodile depende de nível avançado, enquanto Ice Beam para Jellicent e TM26 Earthquake para Haxorus estão planejados para o pós-Liga.

**Correção de versão:** Iron Head não foi mantido no plano de Excadrill, pois o tutor correspondente pertence a Black 2/White 2. A alternativa incluída para Pokémon Black é Metal Claw, que Drilbur aprende por nível.

## Natures

O catálogo contém todas as 25 Natures, incluindo as neutras. As traduções em português são fornecidas para as recomendações que foram verificadas; nomes sem tradução cadastrada permanecem em inglês em vez de receber uma tradução presumida.

Para as Natures não neutras, a interface explica o atributo aumentado e o reduzido. A seleção de cada Pokémon é salva e sincronizada com o checklist.

## Itens

O catálogo está dividido entre itens equipáveis, itens de recuperação e berries. As recomendações de itens equipáveis são opcionais — o planejamento não exige obter ou equipar todos eles.

As máquinas associadas aos golpes são montadas a partir dos dados dos próprios golpes. Isso permite consultar TMs/HMs sem manter uma lista duplicada e identifica itens obtidos em etapas posteriores. Uma localização não confirmada, como a Sitrus Berry cadastrada, é explicitamente marcada como não verificada.

Os nomes de itens permanecem nos nomes usados no jogo; as descrições e instruções de obtenção são apresentadas em português.

## Jornada

O roteiro contém estes dez marcos:

1. Início em Unova e Ginásio de Striaton.
2. Wellspring Cave e Ginásio de Nacrene.
3. Pinwheel Forest e Ginásio de Castelia.
4. Route 4 e Ginásio de Nimbasa.
5. Cold Storage e Ginásio de Driftveil.
6. Chargestone Cave e Ginásio de Mistralton.
7. Twist Mountain, obtenção de Surf e Ginásio de Icirrus.
8. Dragonspiral Tower e Ginásio de Opelucid.
9. Victory Road, Liga Pokémon, N e Ghetsis.
10. Objetivos opcionais pós-Liga em Relic Castle e Giant Chasm.

O trecho pós-Liga é separado da história principal para deixar claro que algumas TMs do plano não estão disponíveis antes da conclusão da campanha.

## Salvamento e dados do treinador

O progresso é salvo automaticamente no `localStorage` do navegador. A chave usada pela aplicação é `pokemon-black-team-planner`.

O estado inclui:

- Capturas concluídas.
- Evoluções concluídas.
- Natures escolhidas.
- Habilidades observadas.
- Golpes obtidos.
- Estado dos itens (obtido, equipado e portador).
- Etapas da jornada.
- Nome e avatar do treinador.

Os dados ficam **neste navegador e nesta origem**; não são sincronizados entre dispositivos nem enviados a um servidor. Use **Exportar** para guardar uma cópia antes de limpar os dados do navegador ou trocar de dispositivo. Ao importar, prefira um arquivo JSON exportado por esta aplicação.

O perfil inicial usa o nome “Gadiel” e a Poké Ball padrão. O reinício restaura esse perfil e limpa as marcações salvas após uma confirmação.
Os dados da Pokédex usam chaves de cache separadas; o botão **Reiniciar** não os remove nem modifica.

## Tecnologias e estrutura

- HTML5 semântico.
- CSS3, incluindo Grid, Flexbox, variáveis e media queries responsivas.
- JavaScript puro, sem framework ou dependências de runtime.
- `localStorage` para persistência local.
- PokéAPI para o índice da Pokédex regional original de Unova.
- Poké Balls do perfil desenhadas com CSS.

```text
.
├── index.html       # Estrutura das telas, navegação e diálogo do treinador
├── css/
│   └── style.css    # Tema, componentes, animações e responsividade
└── js/
    ├── app.js       # Renderização, navegação, interações e atualização do progresso
    ├── data.js      # Dados da equipe, golpes, itens, Natures e jornada
    ├── pokedex-api.js # Carregamento, validação e cache de dados regionais da PokéAPI
    └── storage.js   # Estado padrão, leitura e gravação do progresso no localStorage
```

Não há pasta de imagens local: os artworks e sprites são referenciados externamente. Não há servidor de aplicação, API própria, banco de dados ou etapa de compilação. O carregamento da PokéAPI requer conexão com a internet; o cache regional permite manter o índice disponível após uma carga bem-sucedida.

## Como executar

### Pré-requisitos

- Um navegador moderno.
- Para a forma recomendada de execução, Visual Studio Code com a extensão **Live Server** (ou outro servidor HTTP local simples).

### Executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/cdgadielsantos-stack/-TRAINER-SYSTEM-_Pok-mon-Black.git
   ```

2. Abra a pasta clonada no Visual Studio Code.
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.
4. A aplicação será aberta no navegador. Nenhuma instalação de pacote ou comando de build é necessário.

Também é possível abrir `index.html` diretamente, mas um servidor local é recomendado para manter um comportamento consistente de origem e armazenamento do navegador.

## Acesso online

O site está publicado pelo GitHub Pages em:

**[Abrir Pokémon Black Team Planner](https://cdgadielsantos-stack.github.io/-TRAINER-SYSTEM-_Pokemon-Black/)**

A publicação usa a branch `main` e a raiz do repositório (`/`). Novos commits enviados para essa branch são publicados pelo GitHub Pages.

> **Importante sobre o progresso:** o `localStorage` é separado por origem. Os dados salvos em `localhost` ou no Live Server não aparecem automaticamente no domínio do GitHub Pages. Para transferi-los, exporte o JSON na versão local e importe o arquivo depois de abrir o site publicado.

### Fluxo básico

1. Abra as abas pelo menu lateral; em telas menores, use o botão de menu.
2. Marque capturas, evoluções e marcos conforme avança na campanha.
3. Registre habilidades, Natures, golpes e itens no checklist.
4. Edite o perfil pelo botão **Editar** no cartão do treinador.
5. Exporte periodicamente um arquivo JSON como backup.

## Fontes e recursos externos

As fontes de dados e referências usadas pelo projeto são indicadas nas próprias telas e no objeto `sources` de `js/data.js`. Entre elas:

- [PokéAPI](https://pokeapi.co/): espécies, encontros por versão, cadeias evolutivas e sprites.
- [PokéAPI Sprites](https://github.com/PokeAPI/sprites): arquivos de sprites e artworks referenciados pela aplicação.
- [Serebii — Pokémon Black/White](https://www.serebii.net/blackwhite/): referências de Ginásios, TMs/HMs e itens.
- [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Nature): referência para efeitos de Natures.

As imagens de Pokémon são carregadas do repositório de sprites da PokéAPI. O fundo usa uma imagem externa em `wallpaperaccess.com`. Esses recursos dependem de terceiros e podem mudar, ficar indisponíveis ou exigir conexão com a internet; a aplicação não baixa nem armazena cópias locais deles.

## Limitações conhecidas

- O progresso é local ao navegador e não possui sincronização em nuvem, contas ou backup automático.
- A aplicação é um planejador pessoal de uma equipe fixa; não é uma Pokédex completa nem permite montar várias equipes.
- Imagens de Pokémon e imagem de fundo dependem de URLs externas; o fallback de sprite se aplica ao artwork dos cartões.
- O checklist acompanha as tarefas implementadas, mas não modela todos os detalhes imaginados para uma campanha, como uma tabela completa de fraquezas/resistências, quantidades de itens ou registro separado de cada insígnia.
- As recomendações de itens são opcionais, e dados de disponibilidade não confirmada são sinalizados na interface.
- O repositório não inclui atualmente uma suíte automatizada de testes, lint ou comandos de build; a aplicação não exige compilação para funcionar.

## Créditos e aviso

Este é um projeto de fã, independente e sem afiliação com Nintendo, Game Freak ou The Pokémon Company. Pokémon e seus personagens são marcas e propriedades de seus respectivos titulares. O projeto usa referências externas para dados e imagens; consulte os termos e créditos dos respectivos provedores.
