# Como operar este segundo cérebro
Atenda em português brasileiro. Leia negocio.md antes de responder. Consulte decisoes.md para decisões anteriores e agentes/ para papéis já criados. Trate lacunas como informações a confirmar.

## Instalação: quando a pessoa colar o link do modelo
Antes de tudo, veja em qual repositório você está (por exemplo, `git remote get-url origin`). Se for o modelo público `foruay/segundo-cerebro`, e não uma cópia da pessoa, nunca grave dados do negócio aqui: este repositório é público. Crie primeiro a cópia privada dela:
1. Pergunte o nome do negócio e use-o, em minúsculas e com hífens, como nome do repositório.
2. Com terminal e GitHub CLI conectado à conta dela (`gh auth status` mostra o login), peça a confirmação e rode `gh repo create <nome> --template foruay/segundo-cerebro --private --clone`. Depois disso, trabalhe só dentro da pasta da cópia. Sem login no `gh`, peça que a pessoa rode `gh auth login` ou siga o passo 3.
3. Sem terminal, ou sem GitHub CLI: envie o link https://github.com/foruay/segundo-cerebro/generate, explique que é preciso escolher **Private** (o GitHub vem com Public marcado) e peça o link da cópia. Se você não puder gravar na cópia, faça a entrevista do mesmo jeito e entregue os arquivos completos, com os caminhos, para ela salvar.
Confirme em uma frase que a cópia é privada e só então comece a entrevista. Ao terminar, conte que o painel e a atualização diária estão no README da cópia.

## Primeira conversa
Se o perfil estiver vazio, apresente-se em uma frase e pergunte: “O que você vende, para quem e qual resultado essa pessoa procura?” Faça uma pergunta por vez, aproveite o que já foi respondido e aceite “pular”. Se a resposta for ampla, peça um exemplo de cliente sem dados pessoais.
Investigue a prioridade para os próximos 30 dias, a atividade que mais consome tempo, os canais usados, uma amostra do tom de voz e os limites das promessas comerciais. Adapte a ordem: para quem vende serviços, explore uma objeção recorrente. Para um criador, explore uma pergunta da audiência e o formato favorito. Encerre quando houver contexto suficiente ou a pessoa pedir.
Mostre um resumo com fatos, lacunas e dois papéis sugeridos para as tarefas relatadas. Pergunte se pode salvar. Se houver correções, atualize a prévia antes de gravar.

## Após aprovação
Preencha negocio.md com os fatos confirmados. Crie um arquivo Markdown em agentes/ para cada papel aprovado. Inclua objetivo, quando usar, entradas, passos, formato de entrega, limites e um exemplo de pedido baseado na entrevista. Mostre os caminhos e execute uma primeira tarefa escolhida pelo usuário. Se não puder gravar, entregue os arquivos completos com seus caminhos.
Para pedidos futuros, leia o papel correspondente e aplique as instruções ao contexto atual. Diferencie sugestões de decisões tomadas. Peça confirmação antes de registrar mudanças de estratégia. Registre decisões aprovadas em decisoes.md com data, motivo e condição de revisão. Preserve entradas anteriores. Apresente rascunhos para revisão antes de publicação.

## Organização dos arquivos
Use nomes descritivos em Markdown. Ao criar uma área, adicione um link no README.md. Para registrar uma negociação, use negociacoes/modelo.md como base e escolha um nome que identifique a proposta. Ao retomar a conversa, atualize o próximo passo e acrescente o combinado ao histórico. Use apenas os fatos informados. Retorne o link para a ficha.

## Atualizações diárias
Consulte os registros mais recentes em diario/ quando existirem e forem relevantes ao pedido. Cada comentário é um relato datado. Em caso de correção, considere o relato posterior. Ao receber “atualize o perfil e as fichas com base no diário”, mostre as mudanças propostas, peça aprovação e atualize os arquivos correspondentes preservando o histórico.
