# Segundo Cérebro do Negócio
Guarde o que sua IA precisa saber para ajudar você a criar conteúdo, vender e tomar decisões.

## Comece em 1 minuto
Abra o Claude e cole esta mensagem:

```
Monte o segundo cérebro do meu negócio com o modelo https://github.com/foruay/segundo-cerebro. Leia o AGENTS.md e siga a Instalação.
```

Com o Claude Code (no app do Claude para computador, no terminal ou em claude.ai/code), ele mesmo cria a sua cópia **privada** no GitHub e começa a entrevista. No chat comum do Claude, ele manda o link para você criar a cópia com um clique e conduz a entrevista do mesmo jeito.

Prefere fazer tudo à mão? Veja o [passo a passo com prints](manual/README.md).

## Painel visual
[Abrir a demonstração pública](https://foruay.github.io/segundo-cerebro/painel/). Selecione uma área do mapa, encontre uma ficha e use **Editar no GitHub** para registrar alterações na sua própria cópia.

### Abrir meu painel privado

Prefere seguir com imagens? Veja o [passo a passo com prints](manual/README.md).

1. [Crie sua cópia do modelo](https://github.com/foruay/segundo-cerebro/generate), dê um nome ao negócio e troque a visibilidade de **Public** para **Private** (o GitHub vem com Public marcado).
2. **Dentro da sua cópia**, abra **Code → Codespaces → Create codespace on main**. Na primeira vez, aguarde o GitHub preparar o ambiente.
3. O painel inicia automaticamente. Na primeira abertura o VS Code pergunta se você confia nos autores dos arquivos: escolha **Confiar na pasta e continuar**. Se o navegador não abrir a página, entre na aba **Ports** (em português, **Portas**; pode estar no botão **…**), passe o mouse na porta **8000**, chamada **Meu segundo cérebro**, e clique no ícone de globo. Mantenha a visibilidade **Private**.

Nos próximos acessos, retome o mesmo ambiente em [Meus Codespaces](https://github.com/codespaces). Você pode guardar o endereço privado nos favoritos do celular. Ele funciona com sua conta enquanto o ambiente está em execução. O painel lê os arquivos da cópia de trabalho; se fizer edições no site do GitHub, use **Controle do Código-Fonte → Sincronizar Alterações** no Codespace e recarregue o painel.


## Comece pelo navegador
1. Na página deste projeto no GitHub, use **Use this template → Create a new repository** se disponível. Se você recebeu o ZIP, extraia os arquivos, crie um repositório e use **Add file → Upload files** para enviar o conteúdo. Escolha **Private** para sua cópia de trabalho.
2. Abra sua cópia em um assistente com acesso de escrita ao repositório, como o Codex. Cole: **Leia AGENTS.md e me entreviste para montar o segundo cérebro do meu negócio.**
3. Responda uma pergunta por vez. Confira o resumo e aprove a gravação. Se o assistente trabalhar em uma branch, revise e incorpore as mudanças na sua cópia.
4. Faça seu primeiro pedido: **Use meu perfil para escrever um post sobre a principal dúvida do meu cliente.** Confira se o texto reflete sua oferta, seu tom e seu objetivo.

Se sua IA só conversa, anexe AGENTS.md e negocio.md ao chat. Depois da aprovação, peça cada arquivo completo, crie ou edite os caminhos indicados na sua cópia e salve com **Commit changes**.

## No dia a dia
Para mudar uma oferta, diga “Minha oferta mudou” e descreva a mudança. Para registrar uma decisão, explique o que decidiu e por quê. Mantenha dados pessoais de clientes e credenciais fora das notas.

## Consultar o negócio pelo celular
Abra sua cópia privada no GitHub em qualquer aparelho com acesso à sua conta. As informações salvas no repositório continuam disponíveis mesmo se você trocar ou perder o computador.

- [Perfil do negócio](negocio.md)
- [Decisões](decisoes.md)
- [Agentes personalizados](agentes/README.md)
- [Negociações](negociacoes/) e [modelo de ficha](negociacoes/modelo.md)

Antes de uma reunião, abra a ficha da proposta para consultar o último combinado. Depois, edite o próximo passo e salve com **Commit changes**. Para iniciar uma ficha, peça à IA conectada: “Crie uma negociação chamada consultoria de conteúdo. Combinamos de enviar o orçamento na sexta.”

## Atualização diária do negócio
Na cópia privada, com **Actions** e **Issues** ativos, o GitHub abre uma conversa por dia em **Issues**, por volta das **18h17 de Brasília**. Em contas pessoais, a conversa menciona o dono da cópia. Abra a conversa “Atualização do negócio” e responda em um comentário: o que mudou, o que ficou combinado e qual é o próximo passo. Uma frase basta.

Exemplo: “A cliente aprovou o escopo. Combinei enviar a proposta revisada na sexta.” O GitHub salva o comentário em `diario/AAAA-MM-DD/` e fecha a conversa. Para complementar ou corrigir, acrescente outro comentário. Os registros aparecem na busca do painel ao atualizar o acervo. No Codespace, sincronize as alterações primeiro. A rotina funciona mesmo com o painel fechado.

Para começar hoje, abra **Actions → Atualização diária do negócio → Run workflow** na sua cópia privada. Para mudar o perfil, decisões ou fichas a partir dos relatos, peça à IA: **Atualize o perfil e as fichas com base no diário.** Revise a proposta e confirme.
