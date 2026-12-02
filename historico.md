# Histórico de vídeos — TikTok Pensativo
PAUSADO DE VEZ 23/11/2026: o usuário NÃO quer mais posts automáticos. Não reativar a tarefa agendada, não postar nem repostar nada. Os vídeos agora são só CRIADOS e entregues na conversa; postagem só se o usuário pedir explicitamente.
REGRA DO USUÁRIO (23/11): ao terminar qualquer publicação (vídeo novo ou repostagem), SEMPRE mandar também o MP4 publicado na conversa com SendUserFile.
REGRA DO USUÁRIO (01/12) — VÍDEOS HIPOTÉTICOS ("e se você..."/"e se toda mentira virasse verdade"): a história inteira é sobre QUEM ASSISTE ("você"), para a pessoa se sentir especial. Continuar a história hipotética com situações legais e concretas que vão escalando (ex.: "você diz que tem 1,80 de altura → sai de 1,70 pra 1,80"). PROIBIDO nesses vídeos: "mas as outras pessoas também têm esse poder", "uma pesquisa mostrou", estatísticas e dados reais. A virada acontece dentro da própria história do "você". (Vídeos de ciência/curiosidade real continuam com fatos e fontes.)
REGRA DO USUÁRIO (01/12) — QUALIDADE ALTA: todo vídeo é renderizado com template/lineart/render.py HQ (captura 2x em PNG, lanczos para 1080x1080, x264 High CRF 12 preset slow tune animation, AAC 256k, +faststart). Nunca voltar ao render JPEG antigo.
REGRA DO USUÁRIO (01/12) — ABERTURA FIXA: todo roteiro começa com "Pensa comigo: e se..." (marca do perfil Pensante), seguido da hipótese do tema na 2ª pessoa (ex.: "Pensa comigo: e se você descesse no buraco mais fundo que o ser humano já cavou?"). O resto do gancho vem logo depois, nos 2 primeiros segundos. Não usar outra abertura.
REGRA DO USUÁRIO (23/11) — NARRATIVA FÁCIL: o roteiro inteiro tem que ser entendido de primeira por qualquer pessoa. Nada de metáfora, ironia ou referência que precise ser decifrada; frases literais e diretas. A pergunta final é concreta e fácil de responder (sim/não, um número ou uma escolha entre 2 opções) e NUNCA contradiz o que o vídeo disse antes. Ex. ruim (vídeo do apagão): "você teria coragem de apertar o primeiro botão?" depois de dizer "não existe um botão". Ex. bom: "Quantas horas você aguentaria sem luz?". Antes de gerar a voz, releia o roteiro como se fosse alguém que nunca ouviu falar do tema e corte tudo que for confuso.
REGRA DO USUÁRIO (23/11) — INTERESSANTE E FÁCIL, NARRATIVA E CENAS: a história tem que prender (gancho forte; a cada ~10 s um detalhe novo SOBRE O MESMO TEMA — nunca mudar de assunto: se o vídeo é sobre avião, é avião do começo ao fim; virada surpreendente) E ser fácil de acompanhar. As CENAS seguem o mesmo padrão: cada cena mostra exatamente o que a voz está dizendo, de forma literal e óbvia (fala "carro" → aparece o carro), uma ideia por vez, sem símbolo abstrato que precise ser interpretado. Teste: quem vê sem som entende a cena em 1 segundo.
REGRA DO USUÁRIO (23/11) — FINAL COM REFLEXÃO + DETALHES COLORIDOS: (1) o vídeo termina com uma REFLEXÃO calma, no estilo do vídeo de referência do usuário (cristao2d): luz de holofote caindo sobre o boneco, 1-2 perguntas para a pessoa fazer a si mesma aparecendo em pílulas ("da próxima vez que..., pergunte também: ...?"), e um objeto simbólico da história nascendo/acendendo devagar (ex.: broto que cresce com a ponta dourada). Sem "comenta 1 ou 2" nesse final; o tom é de pensar, não de enquete. (2) O vídeo continua preto e branco, mas ALGUNS objetos ganham a COR REAL deles como destaque: sol e ouro em dourado (#F2B53A), água/chuva em azul (#4DA6E8), planta/folha em verde (#5CC97A), fogo em laranja (#FF8A3D), milho/trigo em amarelo-dourado, palavras-chave do título podem ter a mesma cor do objeto. No máximo 1-2 cores por cena, só nos objetos que a voz está citando; boneco, chão e textos normais continuam brancos.
PULAR 23/11/2026 18h: o usuário pediu outra versão do tema (o_que_semear.mp4, Gálatas 6:7) e vai aprovar o horário na conversa — a rodada das 18h não produz nem posta nada. (O vídeo regras_todo_mundo.mp4 foi CANCELADO pelo usuário, não postar.)


REPOSTAR 24/11/2026 12h: cafe_nove_dias.mp4 — legenda: "Seu cansaço não some com o café. Ele só fica na fila. ☕ #fyp #viral #cafe #cerebro #curiosidades"
REPOSTAR 24/11/2026 18h: brasil_modelo_eua.mp4 — legenda: "Você trocaria o modelo do Brasil pelo dos Estados Unidos? 🇺🇸🇧🇷 #fyp #viral #economia #estadosunidos #brasil"


| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-21 | Roubo do Banco Central (Fortaleza 2005 + golpe C&M 2025) | roubo_banco_central.mp4 | 21/11 ~20:08 | Sincronia por palavra (transcrição ElevenLabs) |
| 2026-11-21 | D.B. Cooper (sequestro de avião 1971) | dbcooper.mp4 | 21/11 21:08 | Mais movimento: respiração/balanço dos bonecos, câmera em drift, poeira, parallax, chuva |
| 2026-11-21 | Roubo do Louvre (out/2025) + senha "LOUVRE" | louvre.mp4 | 22/11 09:00 | Cronômetro, faíscas, estilhaços, fuga com rua em movimento |

## Como usar o template
- `template/page_louvre.html` = página mais recente (helpers, person() com movimento idle, acessórios vest/shades/chute, prop briefcase, camera drift + poeira em render()). Troque só o bloco de cenas (entre os helpers e `// ===== render =====`), `window.T` (DUR/CUE) e `TONES`.
- `render.py`, `snap.py`, `audio.py` usam caminhos absolutos: troque `/home/claude/louvre` pela pasta do projeto. `audio.py` lê `aud/voz.mp3` (take único) e gera out/voice.wav + out/fx.wav.
- Mix final: compressão na voz + amix + loudnorm 2 passagens I=-14 TP=-1.5.

## 2026-11-22 — Novo motor 3D
- Usuário pediu TUDO em 3D de verdade e movimentos melhores. Criado `template/3d/` (Three.js + WebGL headless): personagens 3D articulados com caminhada de 4 poses, cenários/objetos/ícones 3D, sombras, bloom, câmera com drift. Teste aprovado para uso: `teste3d.mp4` (rua à noite + cofre).
- A partir de agora TODOS os vídeos usam `template/3d/` (o template 2D antigo fica só como referência de sons).

- 22/11: formato mudou para VERTICAL 9:16 1080x1920 + legenda dinâmica palavra por palavra + gancho em texto grande nos 2 primeiros segundos (padrão dos vídeos 3D que viralizam no BR, ex.: @zenkairo02 ~999 mil views com o roubo do Banco Central em 3D). Nossos vídeos 4:3 ficavam em ~100 views.
- 22/11: usuário apontou cadeado irreconhecível (alça virou uma 'cúpula'). Refeito: corpo de latão com fechadura + alça em U (2 pernas + arco) que levanta e gira. LIÇÃO: todo objeto 3D tem que ser reconhecível de perto — conferir em close (snap com câmera próxima) antes de renderizar.


## 22/11/2026: novo estilo visual (pedido do usuário com referências)
- Mudou para **3D neon minimalista**: fundo preto, ícones/objetos 3D glossy com destaque verde neon, poucos elementos por plano, câmera orbitando. Template em `template/icones/` (vira o padrão). Bonecos 3D só às vezes, quando a história tem pessoa.
- Lições do teste: símbolos extrudados precisam de `scale(sc,-sc,-sc)` (senão as faces somem); fonte helvetiker não tem Ã → usar Poppins TTF; branco puro estoura no bloom → usar cinza claro 0xd9d9d9 e env 0.38; cards 3D muito perto da câmera saem cortados.

## 22/11/2026 (12h20): estilo trocado de novo — "ícones brilhantes 3D", SEM personagens
- O usuário achou o teste "3D neon" (glossy, boneco no pedestal, muitos objetos) horrível e mandou 5 referências: ícones brancos com verde-menta, brilho suave, fundo preto, um ícone por vez montando por partes; ícone de app 3D com notificações empilhando.
- Novo padrão: template/icones/. Sem personagens; preferir temas que se contam só com ícones/objetos (notícias, descobertas, dinheiro, tecnologia, ciência, curiosidades).
- Lições: bloom forte estoura tudo (usar s .45 / th .8); ícone grande demais cobre o gancho; lookAt mais baixo sobe o conteúdo na tela.
- Revisão pedida pelo usuário (12h28): o teste tinha BRILHO ESTOURADO e a escola com partes faltando/borradas (porta e janelas cinza por causa do bloom). Correção: bloom "crisp" (glow só em volta, ícone nítido por cima), porta em arco com moldura menta, escada encostada no prédio, build começando em -0.15 s. Checklist de revisão de imagem adicionado ao template/icones/README.md — SEMPRE seguir antes de postar.
- 12h36: usuário pediu BRILHO MENOR em tudo e ícones/objetos/ambientes IGUAIS ao modelo das referências (sem ficar inventando). Aplicado: bloom s .32, branco/menta mais escuros, balanço menor, ícones um pouco menores, cena de notificações com fundo azul-marinho com grade + reflexo. Regras fixas no topo do template/icones/README.md.
- 12h42: usuário pediu fundo preto/cinza (sem azul) e REMOVER o brilho. Aplicado: E.BLOOM.off, sem glow no gancho, cena de notificações em fundo preto.
- 12h50: teste de 20 s (Vênus) com narração no estilo ícones. Melhorias: legenda não mistura frases, sem flash cinza na troca, ícones novos (planeta, sol, órbita, calendário, seta de giro, interrogação, nascer do sol).
- 12h51: usuário pediu CORES CERTAS para cada objeto/ambiente (estava tudo branco e verde). Todos os ícones do kit agora têm cores reais (galeria_icones.jpg). Verde-menta fica só como cor de destaque do texto (gancho/legenda).
- 12h55: usuário pediu para REMOVER AS LEGENDAS. Template sem legenda (só gancho no início).
- 12h59: usuário pediu MAIS COISAS NA CENA representando a narrativa. Novo padrão: ícone principal + 2-4 ícones de apoio + rótulos + fundo (estrelas etc.). Ícones novos: earth, snail, clock, compass, starfield, side(), label().
- 13h07: usuário lembrou que pediu OBJETOS EM 3D. Agora: peças grossas com chanfro + luz/sombra, esferas para planetas, texto 3D nos rótulos, câmera levemente de cima. Fonte 3D não tem '=' (virou quadrado) → usar ':'.
- 13h14: usuário disse que o texto do gancho no início ainda parecia legenda → removido. Sem nenhum texto sobreposto; só rótulos 3D curtos dentro das cenas.
- 13h18: usuário: o rótulo 'LÁ' em cima de Vênus era desnecessário — só mostrar o objeto. Regra: rótulo só quando acrescenta informação.
- 13h20: usuário aprovou o estilo (Vênus final). Daqui pra frente: cenas de acordo com tema, narrativa e TOM DA VOZ (mapa tom→animação no README).
- 14h58: restavam 3.853 créditos no ElevenLabs (~2 vídeos; renova 18/12). Usuário vai recarregar; manter tudo igual. Tarefas checam créditos antes e avisam se faltar (regra no README).

## 22/11/2026 (20h) — Voyager 1 a um dia-luz da Terra
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-22 | Voyager 1 cruzou 1 dia-luz (18/11/2026) — 24 h de sinal, computador < foto de celular, rádio de 22 W, disco de ouro | voyager.mp4 | 22/11 20:00 (postId 41e62a6f, agendado) | 1º vídeo de ESPAÇO/ciência no estilo ícones 3D; 24 planos sincronizados palavra por palavra; ondas de rádio viajando entre Terra e sonda; caminho pontilhado Terra→sonda; luzes da cena apagando em "escuro"; painel de instrumentos apagando um por um |
- Padrão de gancho usado: "objeto antigo + feito inédito AGORA" ("Uma nave lançada em 1977 acabou de fazer algo que nenhum objeto humano jamais fez") + data concreta ("Na última quarta-feira") nos 10 primeiros segundos; viradas a cada ~10 s: "E aí vem o problema", "E o mais absurdo é o que tem lá dentro", "Mas a energia está acabando", pergunta final que provoca opinião ("será que vai entender quem nós somos?").
- Kit novo em template/icones/icons.js: voyager (sonda 3D com antena parabólica, corpo dourado de 10 lados, RTGs, magnetômetro), groundDish, waveArc, trophy, speedometer (I.needle), chip, phonePhoto, fridge, battery (I.levels), nuclear, camera3 (I.x), lampPanel (I.on/I.off), goldDisc, note, picture.
- Template page.html: helpers dots() e waves(); shot aceita mx, t0 (objeto principal entra depois), lead (1º quadro já montado), sw, push; L(x) converte tempo absoluto da fala em tempo do plano — atenção: renderAt precisa fazer CUR = si (senão L() dentro de post/extra usa o plano errado e as ondas somem).

### LIÇÕES (22/11 noite)
1. Nossos 10 últimos vídeos ficaram em 60–130 views (o do Louvre com ~1 view em 8 h); os de "roubo/golpe" não destravaram. Os outliers BR do mês em ciência/espaço com animação 3D + narração (ex.: Voyager 1 "49 anos no espaço" ~674 mil; chuva de meteoros "Olha o que vai acontecer na madrugada do dia 17" ~2,5 mi) usam EVENTO DATADO e ATUAL + número concreto já na 1ª frase. Aplicado: tema de notícia da semana (18/11) + "1977" + "Na última quarta-feira".
2. Comparação com objeto do dia a dia faz o número grande "caber na cabeça" (computador < foto do celular; rádio < lâmpada da geladeira). Aplicado: 2 comparações seguidas no meio do vídeo (ponto onde a retenção costuma cair).
3. Pergunta final de OPINIÃO (sim/não fácil de responder) rende mais comentário do que pergunta de conhecimento. Aplicado: "será que vai entender quem nós somos?".
- Legenda do post: "Uma nave de 1977 acabou de bater um recorde que nada feito pelo homem tinha batido. 🚀 #fyp #viral #voyager1 #nasa #espaco". Revisão: 71,7 s (fala 70,8 s), 1080x1920 30 fps, -14,2 LUFS, true peak -2,0 dB. Créditos ElevenLabs restantes após este vídeo: ~2.600 (dá para ~2 vídeos).
- 22/11 noite: usuário achou que tinha whoosh demais no vídeo da Voyager (24, um por troca). Regra nova: whoosh só em 3-4 momentos específicos (viradas, algo passando rápido, revelação); trocas normais só com pop. Padrão do shot no template mudou para só pop.

## 22/11/2026 (23h) — E se você acordasse com o conhecimento do Nikola Tesla?
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-22 | E se você acordasse com o conhecimento do Tesla (visualizar antes de construir, pensar em sistema/corrente alternada, previsão do celular em 1926, morreu endividado em 1943) | tesla_conhecimento.mp4 | 22/11 ~23:00 (imediato) | NOVO ESTILO pedido pelo usuário a partir de um vídeo de referência: quadrado 1080x1080, preto e branco, line-art branco com glow, boneco cápsula sem rosto, título digitado no topo, câmera andando de lado entre cenas, ícones com rótulo, X/✓, contadores. Estrutura "e se você acordasse... A primeira / a segunda / a terceira... a parte que quase ninguém conta... pergunta de opinião". Template em template/lineart/ |
- Legenda: "E se você acordasse amanhã com a mente do Nikola Tesla? ⚡ #fyp #viral #nikolatesla #curiosidades #historia"
- Revisão: 75,6 s, -14,3 LUFS, true peak -1,5 dB.
- 22/11 23h: post publicado — https://www.tiktok.com/@pensante_4/video/7711179929261509895
- **22/11 23h: usuário definiu o estilo line-art preto e branco (template/lineart/) como PADRÃO dos próximos vídeos**, no lugar dos ícones 3D coloridos.

## 23/11/2026 (12h) — E se você virasse presidente: esquerda × direita
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | E se você virasse presidente — de esquerda/socialista ou de direita/capitalista (proposta + crítica de cada lado, Dinamarca ~45% do PIB em impostos, China abriu o mercado em 1978) | esquerda_direita.mp4 | 23/11 12:00 (agendado) | Câmera vai para a ESQUERDA do mundo na parte da esquerda e para a DIREITA na parte da direita (pan longo entre os lados); estrutura simétrica (4 propostas + crítica com exemplo histórico para cada lado); boneco presidente com faixa; ícones novos: governo, fábrica, hospital, escola, peso, prateleira, loja, gráficos subindo/descendo, rede de proteção, carteira, cofre, púlpito, caneta, pino, porta, slider Estado↔Mercado |
- Tema político: mantido neutro — cada lado com a mesma estrutura (o que propõe + o que os críticos dizem), sem partidos nem políticos atuais; pergunta final de opinião ("mais Estado ou mais mercado?").
- Revisão: 83,7 s, -14,1 LUFS, true peak -1,5 dB.
- ATENÇÃO: créditos do ElevenLabs praticamente zerados após este vídeo (~12 restantes; renova ~18/12). Próximos vídeos precisam de recarga ou de take enviado pelo usuário.
- 22/11 23h15: usuário pediu MELHORES CENAS, NOVOS AMBIENTES e NOVOS OBJETOS nos próximos vídeos (os dois primeiros line-art ficaram com fundo vazio — só chão + ícones). Regras novas na skill: ambiente de fundo completo em line-art por cena, 3 camadas com parallax, personagem interagindo com objetos, transições "entrando" no ambiente e lista de objetos já usados (abaixo) para não repetir.

### Objetos/ambientes JÁ USADOS no estilo line-art (não repetir sem redesenhar)
Tesla: cama, despertador, casa, celular, banco, moeda, máquina com engrenagens, balão de pensamento, chave inglesa, usina, torre de energia, casinhas, tomada, plugue, olho, calendário, globo, documento, quarto de hotel (porta, janela com lua, cama), notas de dívida, lâmpada, escudo, botão seguir, cursor, balão de comentário.
Esquerda × direita: púlpito, faixa presidencial, caneta, cofre, multidão, bifurcação, prédio do governo, fábrica, hospital, escola, peso "IMPOSTO", engrenagem parando, prateleira vazia, loja, pilha de papéis, gráfico subindo/descendo, rede de proteção, carteira vazia, pino de mapa, slider Estado↔Mercado, porta.


## 23/11/2026 (00h) — E se você acordasse em 1994 com uma nota de 100?
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Inflação desde o Plano Real: nota de R$100 de jul/1994 (1,5 salário mínimo, 1,5 cesta básica SP, pão R$0,09, gasolina R$0,55; +4.000% nos 12 meses antes do Real; hoje equivale a ~R$890) | nota100_1994.mp4 | 23/11 ~00:30 (imediato) | 1º vídeo com as regras de CENAS RICAS: 8 ambientes em line-art de fundo com parallax (quarto 1994, supermercado, posto, mercado 1993 em flashback com moldura tracejada e flicker, quarto à noite com timelapse 1994→2026 onde a TV de tubo vira TV de tela plana e o telefone fixo vira celular, lupa, quarto 2026 com skyline na janela, rua com prédios e carro passando) |
- Tema escolhido pela pesquisa: vídeos de dinheiro/inflação em animação simples de boneco viralizando no BR (ex.: "R$ 10.000 não é dinheiro de rico" 182x a mediana; "Por que seu dinheiro não rende"). Nosso ângulo próprio: viagem no tempo com a nota de 100 + colchão.
- Narração gerada na CONTA NOVA do ElevenLabs (plano Free, 10.000 créditos/mês; este vídeo gastou ~1.130).

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Nota de R$100 desenhada, carrinho de supermercado enchendo, cesta básica (e meia), pão francês, etiqueta de preço pendurada, bomba de gasolina com visor, carro antigo, balança de pratos com cartões de salário, lata, maquininha de etiqueta (remarcadora), gráfico explodindo, colchão levantando, TV de tubo, TV de tela plana, telefone fixo, celular, quadro na parede, luminária pendente, janela com sol/lua/skyline, lupa, sacolas de compra, cofrinho de porquinho, prédios da rua com janelas acendendo.

- 23/11 00:32: usuário achou o vídeo da nota de 1994 CONFUSO (cenário de fundo demais). Regra nova: voltar ao nível do vídeo do TESLA (fundo preto limpo, boneco + 1-3 objetos por momento, título digitado, 1-2 pílulas). Cenário só quando a história pede e com poucos traços. Continua valendo: objetos novos a cada vídeo e muito movimento.


## 23/11/2026 (~06h40) — E se você acordasse no corpo do tubarão que mora no Amazonas?
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Tubarão-cabeça-chata no rio Amazonas: sangue salgado + glândula que joga o sal fora, fígado com menos gordura (vive até ~30 m), sobe >3.000 km até Iquitos (fêmeas grávidas, rio-berçário), pescado em Santarém/Tapajós em 2016; virada: a orca do rio Sena (2022) não sobreviveu 2 meses de água doce | tubarao_amazonas.mp4 | 23/11 ~06:40 (imediato) — https://www.tiktok.com/@pensante_4/video/7711250871572532488 | 1º vídeo com AMBIENTE DE ÁGUA (linha de superfície ondulando + leito com algas) no lugar do chão; boneco "vira" tubarão (água sobe na transformação); mapa com rio sinuoso e tubarãozinho viajando + contador de km; texto da virada SUBINDO DE DENTRO DA ÁGUA com bolhas; vinheta escura nos trechos sussurrados |
- Tema em alta: "E se uma orca caísse no rio Amazonas?" (@paulo00238, 371 mil views, 669x a mediana, 15/11) + "E se você fosse um lobo-guará?" (404 mil). Padrão de gancho: animal fora do lugar + hipótese "e se".
- Nosso ângulo diferente do viral: o viral faz a ORCA enfrentar 6 desafios (pororoca, ariranha, candiru, arraia, Rio Negro, rede). O nosso é sobre o animal que DE FATO vive lá (tubarão-cabeça-chata), em 2ª pessoa ("você é o tubarão"), estrutura primeira/segunda/terceira com adaptações reais + prova (Santarém 2016); a orca entra só como contraste na virada.
- Fontes: Portal Amazônia (INPA, bióloga Lucia Rapp), Catraca Livre, Euronews e Phys.org (orca do Sena, maio/2022).
- Legenda: "Existe um tubarão vivendo a mais de 3.000 km do mar, no meio da Amazônia. 🦈 #fyp #viral #tubarao #amazonia #curiosidades"
- Revisão: 78,8 s, 1080x1080, -14,1 LUFS, true peak -1,6 dB. Créditos ElevenLabs após o vídeo: ~7.600.
- Código: template/lineart/page_tubarao.html + scenes_tubarao.js (kit: shark(), orca(), wave(), drop(), liver(), canoe(), flag(), tree(), oceanWave(), bubbles()) + main_tubarao.js.
- LIÇÃO técnica: linha vertical/horizontal pura com filter="url(#tg)" SOME (caixa do filtro com largura 0) — desenhar sem filtro ou dentro de um grupo com outros elementos.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Superfície da água ondulando, leito do rio com algas, barbatana cortando a água com rastro, tubarão line-art (boca com dentes, barriga grávida tracejada, filhotes), tubarão inchando, gota de sangue com cristais de sal, glândula pulsando soltando sal, fígado com gota de gordura, seta para baixo, régua de profundidade com linha "30 M", mapa com rio sinuoso + onda do mar + bandeira (Iquitos), barreira tracejada "MAR", canoa com 2 pescadores e linha de pesca, respingos, texto subindo da água com bolhas, orca line-art com coroa, rio que afunila (Sena), contador de dias, pele descamando, margem do rio com barbatana circulando, pílulas SIM/NÃO.


## 23/11/2026 (~06:45) — E se você parasse de tomar café amanhã?
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Cafeína não dá energia, bloqueia a adenosina (a molécula do sono); cérebro cria mais receptores com o uso diário; ao parar, abstinência começa em ~12 h, pior entre o 1º e o 2º dia, normaliza em até ~9 dias; meia-vida ~5 h (café das 16h ainda pela metade às 21h) | cafe_nove_dias.mp4 | 23/11 ~06:45 (imediato) — https://www.tiktok.com/@pensante_4/video/7711298505871985941 | 1º vídeo de CIÊNCIA DO CORPO no line-art; "encaixes" (receptores em U numa membrana) com moléculas que entram/saem: adenosina = hexágono com "Z", cafeína = hexágono+pentágono; fila de cansaço numa caixa tracejada que invade tudo de uma vez; boneco "por dentro" (contorno com líquido pela metade); ciclo café→noite ruim→cansaço com setas girando |
- Tema em alta: "Energia emprestada" (@vsr..lobaoo1, 264 mil views, 242x a mediana, 12/11 — porco e lobo falando de Red Bull/cafeína). Padrão de gancho: afirmação que contraria o senso comum ("não dá energia") + promessa de explicação.
- Nosso ângulo diferente do viral: o viral conta a HISTÓRIA da marca de energético com personagens animais; o nosso é a hipótese "e se você PARASSE amanhã", com o mecanismo de encaixe visual, a linha do tempo da abstinência (12 h → pior dia 1-2 → dia 9) e a virada da meia-vida (café das 4 da tarde ainda está pela metade às 9 da noite).
- Fontes: StatPearls/NCBI (Caffeine Withdrawal; meia-vida ~5 h, sintomas 12–24 h, pico 20–51 h, duração 2–9 dias), Canaltech ("o café não te dá mais energia, te empresta"), Correio Braziliense.
- Legenda: "O café não te dá energia. Ele só empresta... e cobra depois. ☕ #fyp #viral #cafe #cerebro #curiosidades"
- Revisão: 84,3 s, 1080x1080, -14,2 LUFS, true peak -1,7 dB. Créditos ElevenLabs após o vídeo: ~6.260.
- Código: template/lineart/scenes_cafe.js + main_cafe.js (usar com page_tubarao.html renomeado para page.html; carrega scenes.js e main.js).
- LIÇÃO: ElevenLabs Free às vezes responde "Free generations are busy" — nada é cobrado; esperar ~1-2 min e tentar de novo resolve. Câmera com zoom 1,1-1,2 nas cenas de "diagrama" deixa os objetos pequenos legíveis, mas conferir margens (boneco na ponta saía do limite de 12%).

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Xícara/caneca com vapor e pires, raio riscado, lençol cobrindo o boneco ("cansaço escondido"), comanda/conta saindo da xícara, mesa simples, sol nascendo, contorno tracejado de xícara sumida, cérebro line-art, molécula de adenosina (hexágono com Z), molécula de cafeína (hexágono + pentágono), membrana com receptores em U ("encaixes") e trava, caixa tracejada "FILA", fileira de 7 xícaras, banquinho com xícara caindo, ampulheta virando, linhas de dor em volta da cabeça, peso "SONO" caindo na cabeça, rabisco de irritação, régua de dias 1-9 com marcador, proveta com líquido baixando, relógio de 5 horas, sol se pondo + lua com estrelas, boneco transparente com líquido pela metade, balão com xícara, ciclo de 3 setas, fileira de 9 xícaras com X, pílulas AGUENTO/NÃO AGUENTO, botão SEGUIR com ícone de pessoa.


## 23/11/2026 (07:38) — E se o Brasil adotasse o modelo econômico dos EUA? (TEMA PEDIDO PELO USUÁRIO)
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Brasil funcionando como os EUA: carga tributária ~32% do PIB (2025, recorde) × ~25% nos EUA (OCDE); 1.500 h/ano para pagar imposto (Banco Mundial, Doing Business 2020) × <200 h; investidor rápido e empresas de garagem que valem trilhões; renda por pessoa >8x; outro lado: sem SUS, conta de hospital vira dívida, >20 milhões sem plano de saúde, sem 13º nem férias pagas por lei; fecho "mais liberdade e dinheiro × mais responsabilidade" | brasil_modelo_eua.mp4 | 23/11 07:38 (agendado 9 min à frente pelo pacing do vidIQ) — https://www.tiktok.com/@pensante_4/video/7711314379089677589 | Bandeiras line-art BR e EUA (EUA "se desenhando" listra por listra), boneco ACORDANDO deitado no chão, placa "SUA CIDADE", livro de regras que vira a capa BR→EUA, bolso de calça com notas, pizza da produção com fatia saindo (32% × 25%), placa CONTRATA-SE balançando, rolo de papel desenrolando com contador 1.500 H, garagem que vira arranha-céu com janelas acendendo, pilhas de moedas 1 × 8, cartão SUS com X, ambulância, prancheta "$$$$" caindo, grade de pessoinhas, envelope 13º e guarda-sol com X, gangorra LIBERDADE/DINHEIRO × RESPONSABILIDADE, mochila caindo nas costas do boneco |
- Pedido do usuário: tema dele e com MAIS PRÓS do modelo americano. Feito: 3 blocos de prós (bolso, papelada, investimento/renda) + 1 bloco curto do outro lado (saúde, 13º/férias) para dar credibilidade e puxar comentário; sem partidos nem políticos.
- Fontes: Receita Federal/Tesouro (carga 32,4% do PIB em 2025 — Folha PE, Times Brasil), OCDE Revenue Statistics (EUA ~25%), Banco Mundial Doing Business 2020 (Brasil 1.501 h × EUA 175 h; Tax Foundation), CMS/AMA (gastos de saúde dos EUA), CRS (sem seguro).
- Legenda: "E se o Brasil funcionasse igual aos Estados Unidos amanhã? 🇺🇸🇧🇷 #fyp #viral #economia #estadosunidos #brasil"
- Revisão: 74,2 s, 1080x1080, -14,1 LUFS, true peak -1,6 dB. Créditos ElevenLabs após o vídeo: ~5.000.
- Código: template/lineart/scenes_eua.js + main_eua.js.
- LIÇÃO: o vidIQ avisa "pacing too_close" quando 2 posts saem com menos de ~1 h; seguir o suggestedPublishAt.
- 23/11 ~07:50: o USUÁRIO APAGOU do TikTok os vídeos do café (06:45) e do Brasil x EUA (07:38) — o do café ficou sem nenhuma view (provável análise/restrição por postar rápido demais). Eles NÃO contam para o intervalo mínimo de 4 h. Os MP4 continuam no repo (cafe_nove_dias.mp4, brasil_modelo_eua.mp4); só repostar se houver linha "PRÓXIMA RODADA: repostar ..." pedida pelo usuário. Ritmo novo: 3 vídeos/dia (12h, 18h, 21h).

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Bandeira do Brasil line-art, bandeira dos EUA line-art, mastro, boneco deitado levantando, placa "SUA CIDADE", livro de regras, bolso de calça com notas, pizza com fatia, pote, nota de $, placa CONTRATA-SE, gravata desenhada, rolo de papel desenrolando, folha única, quadro "RANKING BANCO MUNDIAL", garagem com portão, estrela de ideia, saco de dinheiro, arranha-céu com janelas, pilhas de moedas, cartão SUS, ambulância com sirene, prancheta de conta, grade de pessoinhas, envelope 13º, guarda-sol, gangorra, mochila, setas de troca ⇄.

## 23/11/2026 — Regras que funcionam pra todo mundo (TEMA PEDIDO PELO USUÁRIO) — agendado 18:00
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Inspirado na frase viral "a gravidade não quer saber se você acredita em Deus" (sem copiar a frase): 4 regras que funcionam igual pra todos — gravidade (martelo e pena na Lua, Apollo 15, 1971), juro composto (a favor: cresce sozinho; contra: rotativo do cartão > 400% a.a.), corpo (~18 h acordado ≈ reflexos de quem bebeu), tempo (86.400 s/dia pra todo mundo); virada respeitosa: fé e essas regras não brigam, uma não cancela a outra | regras_todo_mundo.mp4 | 23/11 18:00 (AGENDADO no vidIQ, postId 06ed70b9) | Superfície da Lua curva com crateras + Terra pequena no céu, astronauta (boneco com capacete), martelo e pena caindo juntos com poeira, seta gigante que o boneco empurra sem mover, quadro "REGRAS DO JOGO", bola de neve rolando e crescendo na rampa, árvore de dinheiro crescendo, cartão de crédito com setas de rotativo girando, taça balançando, bola que o boneco não pega (reflexo), 3 bonecos (gravata/normal/coroa) com o mesmo contador de segundos, quebra-cabeça FÉ + REGRAS encaixando, casa com telhado + escada (boneco recua da beira), tesoura cortando o cartão, fileira final 1-4 para comentar o número |
- Tom: respeitoso com a fé (nunca diz que orar não adianta); a mensagem é "fé + conhecer as regras".
- Fontes: NASA (Apollo 15 hammer-feather drop), Banco Central via Jornal do Comércio (rotativo 444,9% a.a. em ago/2026), Williamson & Feyer 2000 (17-19 h acordado ≈ 0,05% de álcool no sangue).
- Legenda: "Existem regras que não perguntam no que você acredita. Elas só funcionam. 🌍 #fyp #viral #reflexao #gravidade #curiosidades"
- Revisão: 79,4 s, 1080x1080, -14,2 LUFS, true peak -1,7 dB. Créditos ElevenLabs após o vídeo: ~3.700 (a rodada das 12h de hoje também gasta).
- Código: template/lineart/scenes_regras.js + main_regras.js.

## 23/11/2026 (12h) — Se o país inteiro apagasse, quem liga tudo de novo? (black start)
| Data | Tema | Arquivo | Post (BRT) | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Religar um país depois de um apagão: usina precisa de energia pra ligar (bateria morta); hidrelétrica liga sozinha (comporta → água → turbina = black start, "partida no escuro"); não dá pra ligar tudo de uma vez (frequência cai, usina engasga e cai de novo) → bairro por bairro; Espanha abr/2025 religou com hidrelétricas + França e Marrocos, quase tudo só na manhã seguinte; Tucuruí (PA) fez o teste anual de black start em ~28 min (nov/2026) | apagao_religar.mp4 | 23/11 11:36 (imediato) — https://www.tiktok.com/@pensante_4/video/7711375485439102228 | Postes com cone de luz apagando um por um, botão ON gigante que racha ("não existe um botão"), boneco com CAPACETE de operador, painel com alavancas, gerador com tomada vazia "0% ENERGIA", carro que não pega (CLIC CLIC + fumaça) com bateria vazia, barragem com comporta subindo + água tracejada correndo até a turbina girando, medidor de frequência 60 Hz caindo/estabilizando, 4 blocos-bairro acendendo em sequência com faíscas no fio, contorno da Península Ibérica com cidades apagando/religando + setas FRANÇA/MARROCOS + relógio digital 12:33→07:00 "+1 DIA", cronômetro 00:00→28:08, botão "LIGAR" no pedestal com onda de luz |
- Tema em alta: "APAGÃO MUNDIAL dia 17 de novembro às 21h07?" (@guiatoptec, 787 mil views, 832x a mediana, 11/11) — simulação hora a hora de sobrevivência + kit de 72 h da UE. Padrão de gancho: boato datado + "e se for verdade?".
- Nosso ângulo diferente do viral: em vez de "como sobreviver sem luz" (hora a hora, Pix, torres, água, kit), o nosso é "QUEM RELIGA o país e COMO" — a engenharia da volta (black start, bairro por bairro), com prova real (Espanha 2025) e notícia brasileira da semana (Tucuruí). Virada: "não existe um botão" → no fim "você teria coragem de apertar o primeiro botão?".
- ATENÇÃO/LIÇÃO: o 1º roteiro (sobrevivência hora a hora) gastou 1.389 créditos e foi DESCARTADO depois de assistir ao viral, porque repetia a estrutura e os exemplos dele. LIÇÃO: assistir ao viral (vidiq_watch_shortform_content) ANTES de escrever/gerar a voz.
- Fontes: Times Brasil e Aos Fatos (boato do dia 17/11), Yahoo/AP e PBS (Espanha 99% restabelecida na manhã seguinte), Atalayar e Morocco World News (ajuda do Marrocos e da França), DOE (hidrelétricas como recurso de black start), Cenário Energia (Tucuruí: teste anual de black start em 28 min 8 s, nov/2026).
- Legenda: "Se o país inteiro apagasse agora, não existe um botão pra ligar de novo. ⚡ #fyp #viral #apagao #energia #curiosidades"
- Revisão: 80,5 s, 1080x1080 30 fps, -14,3 LUFS, true peak -1,4 dB. Créditos ElevenLabs após o vídeo: 24 (praticamente zerado; o 2º take custou ~1.870 caracteres). A rodada das 21h não terá créditos — precisa de recarga ou narração gravada; renova ~23/12.
- Código: template/lineart/scenes_apagao.js + main_apagao.js. Correção: medidor usa ângulo (ang-180) para 90 = ponteiro em pé.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Poste de rua com cone de luz, botão ON gigante rachando, capacete de operador, painel com 3 alavancas e luzinhas, gerador com bobina, plugue + tomada, pílula "0% ENERGIA", carro de lado (hatch) tremendo, bateria de carro com +/−, fumaça do escapamento, barragem com reservatório ondulado e comporta, água tracejada correndo, turbina com pás girando, medidor de frequência 60 Hz, blocos-bairro com 9 janelas, fio com faíscas viajando, contorno da Península Ibérica com pontos de cidade, setas de ajuda (FRANÇA/MARROCOS), carimbo "REAL", relógio digital, cronômetro, botão "LIGAR" em pedestal, botão SEGUIR com "+".

## 23/11/2026 — Dois vizinhos, a mesma oração (pedido do usuário, baseado num vídeo de referência) — postado e depois APAGADO pelo usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Mesma mensagem do vídeo de referência (Deus governa por leis; Gálatas 6:7 "o que o homem semear, isso também colherá"; a oração não substitui a sua parte; pergunta final), contada como HISTÓRIA SIMPLES: dois vizinhos fazem a mesma oração; o 1º volta pra casa e espera, o 2º ara, planta e tira o mato; a mesma chuva e o mesmo sol caem nos dois (Mt 5:45); 3 meses depois milho × mato; "Deus respondeu: a chuva caiu, só não tinha semente"; exemplos: curso à noite (emprego), primeira nota guardada (dívidas); pergunta: "você é o 1 ou o 2?" | dois_vizinhos_semente.mp4 | postado 23/11 ~14:33 e APAGADO pelo usuário (não era pra postar) | 1º vídeo com as regras NARRATIVA E CENAS FÁCEIS: tudo literal, mesmo tema do começo ao fim, números 1 e 2 acompanhando os vizinhos o vídeo inteiro (fácil de seguir e vira a pergunta final) |
- Diferente da referência (gravidade/prédio, sistema solar, sorteio, livro/treino, engrenagem, Jesus no monte, vela) e da versão anterior o_que_semear.mp4 (penhasco, presente caindo do céu, pote de sementes, barra de 30 anos).
- Narração: o usuário gerou no app do ElevenLabs (voz Dallin, eleven_v4) por fora e mandou o MP3; tempos das palavras com faster-whisper local (o conector ElevenLabs foi removido; a conta grátis nova levou bloqueio "abuse detection").
- Revisão: 82,3 s, 1080x1080, -14,2 LUFS, true peak -1,7 dB. LIÇÃO: o MP3 do app saiu alto — depois do loudnorm o pico foi a +1,1 dB; colocar alimiter (0.79) depois do loudnorm e medir de novo.
- Código: template/lineart/scenes_vizinhos.js + main_vizinhos.js.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Ondas de oração em volta da cabeça, pílulas numeradas 1/2 sobre os bonecos, cerca de madeira, casinha com porta que fecha + "Z", enxada, canteiro de terra com sulcos, sementes caindo, mato (tufos), pé de milho crescendo com espiga, cesta com espigas, nuvem com chuva, sol com raios girando, Bíblia fechada com cruz, balão "POR QUÊ?", contorno tracejado de sementes ausentes no subsolo, livro aberto escrevendo linhas, seta, maleta, notebook, lua, etiqueta DÍVIDA, nota caindo no pote, broto nascendo.

## 23/11/2026 — Dinheiro parado no telhado (limpeza de placa solar) — AGENDADO 20:00 a pedido do usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Renda extra honesta que ninguém enxerga: limpar placa solar. Brasil com mais de 2 milhões de casas com energia solar (Canal Solar, jul/2026); poeira, folha e cocô de passarinho fazem a placa gerar até 20% menos (Canal Solar, Click Petróleo e Gás); o dono não sobe; serviço com água, escova macia e rodo, sem produto forte; ~10 placas por casa, limpar mais de 1x/ano → cliente recorrente; segurança: curso de trabalho em altura + cinto | placa_solar_dinheiro.mp4 | AGENDADO no vidIQ para 23/11 20:00 BRT (postId 5a834c42), a pedido do usuário | 1º vídeo com CORES REAIS (sol/moedas/raio/aviso/cinto em dourado, água/balde em azul, folha e setas de repetição em verde) e FINAL DE REFLEXÃO (holofote no boneco, 2 pílulas com a pergunta, janelas das casas da rua acendendo em dourado), sem "comenta" |
- Tema em alta: "jeitos honestos de ganhar dinheiro que ninguém enxerga" (@ottoffortuna, 554 mil views, 48x a mediana, 19/11 — limpeza de caixa d'água em animação). Nosso ângulo: outro serviço (placa solar), gancho "dinheiro parado no telhado do seu vizinho", dados reais, aviso de segurança e reflexão "o que as pessoas daqui precisam e ninguém está fazendo?". Sem preço (não achamos valor confiável).
- Narração: o usuário gerou no app do ElevenLabs (Dallin) e mandou o MP3; tempos por faster-whisper local.
- Revisão: 68,0 s (fala 66,1 s), 1080x1080, -14,1 LUFS, true peak -1,9 dB.
- Código: template/lineart/scenes_solar.js + main_solar.js (cores: const GOLD/BLUE/GREEN + PC() = traço colorido; gradiente "cone" para o holofote).

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Casa com placa solar no telhado, moedas douradas girando no telhado, olho riscado, fileira de 5 casas solares, contador "2.000.000+ CASAS", sol dourado, placa solar grande em cavalete com brilho passando, pontos de poeira, folha verde caindo, passarinho voando + cocô, raio dourado encolhendo, pílula "−20% ENERGIA", etiqueta de preço "R$ $$$", raios caindo da placa, dono de gravata tremendo, pílulas SEM TEMPO/SEM ESCADA/MEDO DE ALTURA com relógio/escada/ondas, balde azul com água, gotas azuis, escova macia esfregando, rodo, brilhos de limpo, borrifador com X, grade de 10 placas, setas verdes de repetição "ANO", celular tocando "CLIENTE", triângulo de aviso dourado, boneco no telhado balançando, certificado "CURSO TRABALHO EM ALTURA", cinto dourado com corda até a ancoragem, holofote (cone de luz), casinhas da rua com janela acendendo dourada.

## 23/11/2026 — Cupins: a construção que dá pra ver do espaço — NÃO POSTADO, entregue ao usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | ~200 milhões de montes de cupim no sertão do Nordeste, área quase do tamanho do estado de SP, alguns com ~4 mil anos; os montes não são a casa: é a terra tirada dos túneis; na África, torres de cupim se refrescam sozinhas (ar quente sai por cima, ar fresco entra por baixo); o Eastgate Centre (Zimbábue) copiou e gasta <10% da energia de um prédio comum; reflexão "o que mais a natureza sabe fazer que a gente ainda não aprendeu?" | cupins_espaco.mp4 | não postado | Roteiro reescrito 3x a pedido do usuário até ficar uma história só, em ordem (o que é → por que existe → o truque → quem copiou → reflexão), com a LIGAÇÃO explícita entre cada parte. Cores: Terra/oceano azul, continente verde, terra/montes/túneis marrom-barro, cupim creme com cabeça marrom, ar quente laranja, ar fresco azul, sol e brilhos dourados, barra de energia dourada |
- Tema em alta: cupinzeiro que "respira" (@canteirolab, 153 mil views, 44x, 19/11). Nosso ângulo: a "megalópole" de cupins do Nordeste vista do espaço + o prédio que copiou a torre.
- LIÇÃO DO USUÁRIO: quando o roteiro junta dois fatos (cupim → prédio), explicar o PORQUÊ da ligação em palavras simples ("o prédio se refresca sozinho, quase sem ar-condicionado, POR ISSO gasta menos energia"). Evitar acumular números soltos (porta, Jesus, pirâmides) — um número forte por parte.
- Fontes: Revista Pesquisa FAPESP e Olhar Digital (Martin et al. 2018, Current Biology), Wikipedia (Eastgate Centre), Fórum Econômico Mundial.
- Revisão: 68,2 s, 1080x1080, -14,2 LUFS, true peak -2,0 dB. Código: template/lineart/scenes_cupim.js + main_cupim.js.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Terra vista do espaço (azul + continente verde) com pontinhos marrons e círculo tracejado, cupim (creme + cabeça marrom, patas andando), mandacaru verde, montes de cupim em 3 fileiras em perspectiva, retângulo tracejado de área, pílula dourada de anos, corte do subsolo com túnel marrom e cupins andando, terra voando do buraco e monte crescendo, torre de cupim africana com chaminé e interior azul, ondas de calor laranja, setas de ar quente (laranja) subindo e ar fresco (azul) entrando, prédio com chaminé no topo, lápis dourado, ar-condicionado com X, barras de energia (comum × prédio-cupim), holofote final com cupinzeiro e brilhos dourados.

## 24/11/2026 — rodada diária NÃO PRODUZIU vídeo: ElevenLabs desconectado
- O conector ElevenLabs estava "precisa reconectar" e o vidIQ tinha só 2 créditos (não deu para assistir ao viral nem usar voz alternativa). Sem voz → sem vídeo.
- Pesquisa feita: viral "Será que o Peru cabe na Tcheca?" (@destino.das.nacoes, 316 mil views, 497x a mediana, 19/11 — comparação de tamanho em mapa). Nosso ângulo: Mercator encolhe o Brasil (Brasil ~3,9x a Groenlândia, África ~14x) + resolução da ONU de 4/9/2026 (164 a favor) recomendando mapas de área real (Equal Earth). Roteiro pronto em roteiros/2026-11-24_mapa_mercator.txt — próxima rodada pode usar se houver voz (ou o usuário manda o MP3).

## 23/11/2026 (noite) — E se você batesse a cabeça e acordasse sabendo tudo? (TEMA DO USUÁRIO) — AGENDADO 24/11 07:00 a pedido do usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Hipótese: acordar sabendo tudo (7 mil+ línguas, pilotar avião, cirurgia, qualquer prova); problema: saber ≠ conseguir fazer (dedos nunca treinaram o violão → precisa praticar); caso real: Jason Padgett (2002, pancada num assalto → passou a ver formas de matemática e virou gênio dos desenhos geométricos), síndrome de savant adquirida, raríssima, bater a cabeça quase sempre só machuca, ninguém deve tentar; reflexão: "se pudesse aprender uma coisa só, qual seria? o que te impede de começar hoje?" | saber_tudo.mp4 | AGENDADO no vidIQ para 24/11 07:00 BRT (postId 756255dc), a pedido do usuário | Queda na casca de banana (amarela) com estrelinhas douradas, cabeça acendendo com raios dourados, balões de línguas coloridos, violão cor de madeira com notas tortas (vermelhas), barras CABEÇA 100% × MÃOS 5%→enchendo, formas geométricas douradas em volta do Jason, placa PARE vermelha "NÃO TENTE", livro aberto com luz dourada no final |
- Fontes: NBC News e Scientific American (Jason Padgett), Brain & Life (savant adquirida), Ethnologue (~7 mil línguas).
- Revisão: 69,2 s, 1080x1080, -14,1 LUFS, true peak -2,0 dB. Código: template/lineart/scenes_saber.js + main_saber.js.
- LIÇÃO técnica: com a câmera dando zoom no final (cy 580, zoom 1.05), pílulas em y 380 do mundo sobem até encostar no subtítulo; no final com holofote usar pílulas em y 440/500.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Casca de banana, boneco escorregando e deitado, estrelinhas de tontura, raios dourados na cabeça, Terra pequena, balões de fala com "OLÁ/HELLO/HOLA/CIAO/HALLO/SALUT", contador de línguas, avião, bisturi, cruz médica verde, prova com nota 10, pílula PROBLEMA, SABER ≠ FAZER, violão, notas musicais tortas, barras CABEÇA × MÃOS, carimbo REAL, pílula 2002, estrela de impacto, polígonos dourados girando, folha com desenho geométrico, médico com estetoscópio, campo de pontos com 1 dourado (raro), boneco com curativo, placa PARE "NÃO TENTE", livro aberto brilhando.

## 23/11/2026 (noite) — Planária: corta ao meio e ganha dois — AGENDADO 24/11 12:30 a pedido do usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-11-23 | Planária: cortada ao meio vira duas; vermezinho achatado, menor que uma unha, vive em rios e lagos (inclusive no Brasil); cabeça e rabo nascem de novo em poucos dias; pedaço de menos de 1% do corpo vira planária inteira (Morgan); segredo: células-tronco que viram olho, boca, cérebro; experimento de memória (Tufts 2013): treinadas a achar comida, cabeça cortada, cabeça nova ainda lembrava o caminho; pesquisadores estudam para o corpo humano se consertar; reflexão "se seu corpo pudesse fazer nascer de novo uma parte, qual escolheria?" | planaria.mp4 | AGENDADO no vidIQ para 24/11 12:30 BRT (postId 6c022afb), a pedido do usuário | Planária desenhada como forma paramétrica (corpo achatado cor de pele com aurículas e 2 olhinhos) que pode ser CORTADA em qualquer ponto e REGENERAR (parte cresce de volta), lâmina descendo + flash de corte, contador DIA 1→5, lente dourada no pedaço <1%, pontos verdes (células-tronco) com linhas até olho/boca/cérebro, labirinto com comida dourada e planária percorrendo o caminho antes e depois do corte |
- Tema em alta: "O Verme mais Apelão que Existe" (@sangue.fri0, 98 mil views, 267x, 17/11). Nosso ângulo: explicar o COMO (células-tronco) + a memória que sobrevive ao corte + por que a ciência estuda.
- Fontes: Tufts University (2013), NIGMS/NIH, Whitehead Institute/MIT, Exploratorium.
- Revisão: 68,0 s, 1080x1080, -14,8 LUFS, true peak -1,9 dB (o take saiu com pico alto; usei volume -0,6 dB + alimiter 0.74). Código: template/lineart/scenes_planaria.js + main_planaria.js.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Planária (corpo cortável/regenerável), lâmina descendo, flash de corte, linhas de água azuis, dedo com unha, plantas aquáticas verdes, pílula BRASIL verde, contador DIA, lente tracejada dourada, pílula "MENOS DE 1%", pontos verdes de células-tronco, olho, boca, cérebro (ícones), labirinto, comida dourada, microscópio, jaleco, brilhos verdes de cura.

## 24/11/2026 (rodada diária) — de novo NÃO PRODUZIU vídeo
- ElevenLabs continua "precisa reconectar" e o vidIQ segue com 2 créditos (renova 21/12). Sem voz → sem vídeo. Usuário avisado. O roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) continua pronto para quando houver voz.

## 25/11/2026 (rodada diária) — NÃO PRODUZIU vídeo (3º dia seguido)
- ElevenLabs continua "precisa reconectar" (o conector não carrega na sessão) e o vidIQ segue com 2 créditos (renova 21/12). Sem voz → sem vídeo. Usuário avisado. Roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) segue pronto.

## 26/11/2026 (rodada diária) — NÃO PRODUZIU vídeo (4º dia seguido)
- ElevenLabs continua "precisa reconectar" (conector não carrega na sessão) e o vidIQ segue com 2 créditos (renova 21/12). Sem voz → sem vídeo. Usuário avisado. Roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) segue pronto.

## 27/11/2026 (rodada diária) — NÃO PRODUZIU vídeo (5º dia seguido)
- ElevenLabs continua "precisa reconectar" (conector não carrega na sessão) e o vidIQ segue com 2 créditos (renova 21/12). Sem voz → sem vídeo. Usuário avisado. Roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) segue pronto.

## 28/11/2026 (rodada diária) — NÃO PRODUZIU vídeo (6º dia seguido)
- ElevenLabs continua "precisa reconectar" (conector não carrega na sessão). Sem voz → sem vídeo. Usuário avisado. Roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) segue pronto.

## 29/11/2026 (rodada diária) — NÃO PRODUZIU vídeo (7º dia seguido)
- ElevenLabs continua "precisa reconectar" (conector não carrega na sessão). Sem voz → sem vídeo. Usuário avisado. Roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) segue pronto.

## 30/11/2026 (rodada diária) — NÃO PRODUZIU vídeo (8º dia seguido)
- ElevenLabs continua "precisa reconectar" (conector não carrega na sessão). Sem voz → sem vídeo. Usuário avisado. Roteiro do mapa de Mercator (roteiros/2026-11-24_mapa_mercator.txt) segue pronto.

## 01/12/2026 (rodada diária) — O buraco mais fundo do mundo (poço de Kola) — NÃO POSTADO, entregue ao usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-01 | Poço superprofundo de Kola (Rússia): tampa de metal enferrujada no chão; 23 cm de largura (um prato) e 12 km de fundo (mais que o ponto mais fundo do oceano, ~11 km); começou em 1970, quase 20 anos para chegar ao fundo; a ~7 km, microfósseis de 2 bilhões de anos; depois, água quente presa na rocha; esperavam ~100 °C e o termômetro marcou 180 °C; a rocha ficou mole e fechava o buraco; virada: só 1/3 da crosta daquele lugar e menos de 1% do caminho até o centro; hoje está lacrado e o recorde continua; pergunta "alguém ainda vai cavar mais fundo? sim ou não" | buraco_mais_fundo.mp4 | entregue ao usuário; POSTADO a pedido dele em 01/12 (imediato, vidIQ postId d63feb99) — https://www.tiktok.com/@pensante_4/video/7714431835945880852 | Primeiro vídeo em CORTE DO SUBSOLO (chão em cima, terra marrom embaixo, buraco descendo com régua de km); comparação lado a lado oceano (azul) × buraco; termômetro com marca tracejada "esperado 100°" riscada; paredes de rocha "massinha" que estufam e fecham o buraco entortando o cano; corte da Terra com camadas (laranja/dourado) e ponto dourado minúsculo na superfície |
- Primeira rodada com voz desde 23/11: ElevenLabs voltou a funcionar (plano starter, ~35.900 caracteres livres antes do vídeo; este gastou 1.241).
- Tema em alta: "Enfiaram 12 km no buraco do Gabriel e não chegou no fundo!" (@alem_do_.obvio, 380 mil views, 68x a mediana, 24/11 — 3D com humor). O vidIQ só tinha 1 crédito, então NÃO deu para assistir ao viral (vidiq_watch_shortform_content custa 10); usei a descrição do outlier search. Padrão de gancho do viral: número absurdo + piada visual. 
- Nosso ângulo diferente: sem humor, contado como "descida" literal com uma surpresa a cada ~10 s (largura de prato → mais fundo que o oceano → 20 anos → fósseis → água → calor 180° → rocha fecha o buraco) e a virada "só 1/3 da casca / menos de 1% até o centro"; abertura e fecho na TAMPA enferrujada (objeto real do local).
- Fontes: Scientific American (12.262 m, 23 cm, ~20 anos, 180 °C, rocha "como plástico", tampa soldada), EarthDate (24 espécies de microfósseis a ~6,7 km, água a ~7 km, esperado 100 °C, 1/3 da crosta, 0,19% até o centro), Olhar Digital (datas 1970–1992, Fossa Challenger ~11 km).
- Legenda sugerida: "Existe um buraco de 12 km na Rússia... e ele tem a largura de um prato. 🕳️ #fyp #viral #curiosidades #ciencia #terra"
- Revisão: 80,5 s (fala 79,3 s), 1080x1080 30 fps, -14,2 LUFS, true peak -1,9 dB. Código: template/lineart/scenes_kola.js + main_kola.js (usar com page_tubarao.html renomeado para page.html).
- LIÇÃO: cenas de corte do subsolo precisam do chão em y ≥ 420 (com câmera cy ~580), senão a torre/régua encosta no título; torre pequena (escala 0,2) só como referência no topo. Paredes do buraco precisam começar largas (±40 px) para o "fechar" ficar visível.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Tampa de metal redonda enferrujada com parafusos (perspectiva), abertura do buraco vista de cima, régua dourada "23 CM", prato visto de cima, corte do subsolo com riscos marrons, poço descendo com seta, pílula de km contando, coluna do oceano azul com barquinho, torre de perfuração treliçada com motor, alavanca, broca girando, placa de ANO contando 1970→1989, régua de profundidade 0–12 KM, alvo dourado no 7 km, testemunho de rocha (cilindro marrom), bolha de lupa com microfósseis dourados, bloco de rocha rachando com gotas azuis e vapor laranja, termômetro com líquido laranja e marca 100° riscada, ondas de calor laranja, paredes de rocha mole fechando o buraco com cano entortando, coluna da crosta com chave dourada "1/3", corte da Terra com núcleo dourado, medalha dourada "12.262 METROS", faíscas de solda laranja.
- 01/12: o TikTok estava desconectado do vidIQ; o usuário reconectou pelo link OAuth e pediu para postar este vídeo. Rotina diária segue SEM postar até o usuário mandar mudar.

## 01/12/2026 (tarde) — Pensa comigo: e se você tivesse super força? (TEMA DO USUÁRIO) — NÃO POSTADO, entregue ao usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-01 | Acordar 10x mais forte: levanta um carro popular de ~1.000 kg (recorde mundial de levantamento terra = 510 kg, Hafþór Björnsson 2025 → "você faria o dobro"); problema: músculo mais forte, osso igual — músculo forte demais quebra o próprio osso (choque elétrico forte causa contrações que fraturam ossos); por isso o cérebro tem um freio: no dia a dia usamos ~65% da força, o resto fica trancado; na emergência o freio afrouxa — Tom Boyle (EUA) levantou um carro para tirar um menino preso e quebrou 8 dentes de tanto apertar a boca; virada: você já tem um pedaço dessa super força guardado; pergunta: "ia querer, mesmo com o risco de quebrar os próprios ossos? sim ou não" | super_forca.mp4 | POSTADO 01/12 22:45 BRT (agendado a pedido do usuário) — https://www.tiktok.com/@pensante_4/video/7714516767455841543 | 1º roteiro com a abertura fixa "Pensa comigo: e se..."; barra de força com 65% dourado + parte hachurada trancada com cadeado que abre na emergência; osso + músculo vermelho que engrossa e QUEBRA o osso (2 vezes: força e choque); carro levantado sobre o boneco; carro espelhado com a frente erguida e o menino deslizando para fora; fileira de 8 dentes rachando um a um com contador |
- Fontes: Barbend/Tribune (recorde 505 kg e depois 510 kg em 2025), MSD Manuals (choque elétrico forte → contrações que causam fraturas e luxações), Psychology Today (Jeff Wise: ~65% da força máxima no dia a dia; Tom Boyle levantou um Camaro e quebrou 8 dentes), National Geographic (só usamos uma fração da força; o cérebro tem proteções contra sobrecarga).
- Legenda sugerida: "Pensa comigo: e se você acordasse amanhã com super força? 💪 #fyp #viral #superforca #corpohumano #curiosidades"
- Revisão: 85,6 s (fala 84,4 s), 1080x1080 30 fps, -14,0 LUFS, true peak -2,1 dB. Código: template/lineart/scenes_forca.js + main_forca.js. Voz: 1.376 caracteres.
- LIÇÃO técnica: SFX "snap" fortes deixam o premix com true peak +1,3 dB; loudnorm linear não segura — usar volume manual (+9,4 dB) + aresample 192k + alimiter 0.78 + aresample 48k e medir com ebur128.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Anéis de energia dourados em volta do boneco, raios dourados girando, contador "10X", sedã de lado (rodas girando, farol dourado), etiqueta pendurada "1.000 KG", barra com anilhas, colunas comparativas RECORDE × VOCÊ, "2X", osso branco + músculo vermelho com fibras, rachadura dourada, raio de choque, faíscas, cérebro line-art, alavanca/pedal de FREIO vermelho, barra de força 0–100% com parte hachurada, cadeado abrindo, escudo azul, pílula EMERGÊNCIA, menino deitado saindo de baixo do carro, fileira de 8 dentes rachando, boca apertando, núcleo dourado dentro do boneco com círculo tracejado e cadeado, haltere dourado brilhando.

## 01/12/2026 (noite) — Pensa comigo: e se aquele susto de cair na hora de dormir fosse o seu cérebro tentando te salvar? — NÃO POSTADO, entregue ao usuário (para outro dia)
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-01 | Abalo hípnico: deitado, quase dormindo, parece que caiu de um degrau, a perna chuta e acorda com o coração acelerado; tem nome e acontece com ~7 em cada 10 pessoas; ao dormir os músculos relaxam de uma vez, o cérebro se confunde, acha que você está caindo e dá um tranco para você se segurar; teoria (sem certeza): reflexo herdado de primatas que dormiam em árvores; fica mais forte com café à noite, estresse e dormir pouco; virada: é da mesma família do soluço (mioclonia) e quase sempre é só um alarme falso; pergunta "já aconteceu com você essa semana? sim ou não" | susto_dormir.mp4 | entregue ao usuário; AGENDADO a pedido dele para 02/12 06:00 BRT (vidIQ postId de3d2eb3) | Cama baixa em line-art com boneco DEITADO que dá o tranco (corpo pula, linhas de impacto, flash), balão de sonho com boneco caindo do degrau, coração vermelho pulsando + BPM subindo, grade de 10 pessoinhas com 7 douradas, barra TENSÃO caindo a 0% e voltando a 100% no tranco, raio dourado do cérebro até o corpo, árvore com macaco dormindo no galho que escorrega e se segura, ícones café+lua / cabeça estressada / relógio 4H, dois bonecos SOLUÇO × SUSTO com chave "MESMA FAMÍLIA", sino de alarme parando |
- Tema escolhido pelo usuário entre 4 sugestões tiradas do outlier search: "Já sentiu que estava CAINDO enquanto pegava no sono?" (@aprendefatos, 957 mil views, 190x a mediana, 18/11). Nosso ângulo: hipótese "e se fosse o cérebro te salvando", mecanismo literal (tensão 100%→0%→tranco), teoria dos primatas e a virada do soluço.
- Fontes: Sleep Foundation (até 70%, gatilhos, inofensivo, tipo de mioclonia), CNN Brasil (~70%, soluço como exemplo de mioclonia, café/estresse/cansaço), Live Science (teoria do reflexo de primata que cai da árvore).
- Legenda sugerida: "Pensa comigo: e se aquele susto de cair na hora de dormir fosse o seu cérebro te salvando? 😴 #fyp #viral #sono #cerebro #curiosidades"
- Revisão: 76,8 s (fala 75,6 s), 1080x1080 30 fps, -14,1 LUFS, true peak -2,4 dB. Código: template/lineart/scenes_susto.js + main_susto.js. Voz: 1.238 caracteres.
- LIÇÃO: o primeiro macaco parecia um rato (orelhas em cima); macaco = orelhas dos LADOS da cabeça + focinho escuro + olhos + braços + rabo enrolado, e pílula "PRIMATA".

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Cama baixa com travesseiro, boneco deitado (corpo + cabeça) que dá tranco, Z Z Z flutuando, lua dourada com estrelas, cérebro dourado com anel, balão de sonho com degrau e boneco caindo, "!" de susto, coração vermelho pulsando + BPM, pílula ABALO HÍPNICO, grade 2x5 de pessoinhas (7 douradas), "7/10", barra TENSÃO %, balão com seta para baixo, raio dourado tracejado, árvore (tronco marrom + copa verde) com galho, macaco line-art, xícara marrom com vapor + lua, cabeça estressada com rabisco vermelho, relógio "4H", HIC!, chave dourada MESMA FAMÍLIA, sino de alarme balançando, pílula ALARME FALSO.
- 01/12: usuário decidiu postar só no TikTok (nada de YouTube).

## 01/12/2026 (noite) — Pensa comigo: e se você encostasse num poraquê? — NÃO POSTADO, entregue ao usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-01 | Poraquê (peixe elétrico da Amazônia): choque de até 860 V (E. voltai, maior voltagem já medida num animal) × tomada 127/220 V → quase 4x; parece cobra mas é peixe; ~80% do corpo é órgão elétrico (milhares de células empilhadas que disparam juntas); respira ar, sobe mais ou menos a cada 10 min; encurralado, pula e encosta o queixo (fora da água o choque vai direto pro corpo); virada: no Pará (Terra do Meio, rio Iriri) cientistas viram ~100 poraquês caçando juntos, cercando um cardume e dando choque ao mesmo tempo; calma: não ataca à toa, morte é muito rara, o maior perigo é desmaiar na água; pergunta "teria coragem de nadar num rio com poraquê? sim ou não" | poraque_choque.mp4 | entregue ao usuário; AGENDADO a pedido dele para 02/12 17:00 BRT (vidIQ postId 884e7f3d) | Poraquê desenhado como corpo ondulante paramétrico (verde-oliva com contorno branco, olho, nadadeira tracejada) que ganha CARGA dourada em 80% do corpo; boneco dentro do rio (parte submersa escurecida); tomada brasileira de 3 pinos; colunas 220 V × 860 V; pilha de células com − / + piscando; relógio 10 MIN + bolhas + anel na superfície; pedras no fundo; pulo para fora da água com corrente dourada tracejada no corpo; ~12 poraquês girando em volta de um cardume que acende dourado + onda de choque; triângulo de aviso |
- Tema da lista de virais: "Um peixe que trava a presa sem encostar nela 😳 Até 860 volts..." (@bronkk__, 274 mil views, 271x a mediana, 21/11, 3D). Nosso ângulo: hipótese "e se você encostasse", comparação com a tomada de casa, pulo para fora da água e a caçada em grupo como virada.
- Fontes: Agência FAPESP (860 V, E. voltai 2019, até 2,5 m; caçada em grupo de ~100 no Pará, observada em 2012, publicada 2021), Natural History Museum (80% do corpo é órgão elétrico, respira ar a cada ~10 min, não é enguia, pulo e encosta o queixo, mortes raras / risco de afogar), Smithsonian.
- Legenda sugerida: "Pensa comigo: e se você encostasse sem querer num poraquê? ⚡ #fyp #viral #poraque #amazonia #curiosidades"
- Revisão: 71,2 s (fala 69,9 s), 1080x1080 30 fps, -14,2 LUFS, true peak -2,4 dB. Código: template/lineart/scenes_poraque.js + main_poraque.js. Voz: 1.146 caracteres.
- LIÇÃO: boneco "dentro do rio" precisa dos pés em y ≈ 710 com a superfície em 620 (cabeça e ombros fora); a função waterSurface tinha tinta azul de só 420 px e criava uma faixa — usar 800.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Poraquê line-art ondulante (carga dourada 80%), superfície de rio azul ondulando + fundo escurecido, leito do rio, pílula AMAZÔNIA verde, raio dourado gigante + contador de volts, tomada brasileira 3 pinos, colunas TOMADA × PORAQUÊ, "~4X", cobra cinza com língua vermelha, pílula PEIXE, pilha de 6 células −/+ acendendo, faíscas douradas, bolhas azuis, relógio 10 MIN, anel na superfície + "AR", pedras no fundo, margem do rio, corrente dourada tracejada no corpo, pílula PARÁ, cardume de peixinhos acendendo, anel de choque, "~100", triângulo de aviso, boneco desmaiando inclinado na água.

## 01/12/2026 (noite) — Pensa comigo: e se toda mentira que você conta virasse verdade? (TEMA DO USUÁRIO) — POSTADO NA HORA a pedido dele
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-01 | Mundo onde toda mentira vira verdade: "tô com febre" → termômetro 39° e você fica doente de verdade; "já tô chegando" → você some da cama e aparece na porta do trabalho às 08:00; "tenho um milhão" → saldo do banco pula para R$ 1.000.000; problema: as mentiras dos outros também viram verdade (vendedor "é o último" → loja esvazia; amigo "vi um fantasma" → fantasma aparece); a gente mente 1–2 vezes por dia × 8 bilhões = bilhões de mudanças por dia; virada: numa pesquisa nos EUA, 5% das pessoas contaram metade das mentiras; pergunta "se esse poder fosse seu, você ia usar? sim ou não" | mentira_verdade.mp4 | POSTADO na hora a pedido do usuário (01/12 noite) — https://www.tiktok.com/@pensante_4/video/7714459416732454164 | 1º vídeo em QUALIDADE ALTA (pedido do usuário: os downloads estavam com baixa qualidade): render a 2x (2160x2160, PNG sem perda) reduzido com lanczos para 1080x1080, x264 High CRF 12 preset slow tune animation, áudio AAC 256k, faststart. Balão de fala "MENTIRA" tracejado que gira e vira "VERDADE" dourado com brilhos; celular com bolha de chat verde; termômetro subindo a 39,0°; cama de lado + despertador 08:47 vermelho tremendo; boneco some em fumaça (poof) e aparece na porta TRABALHO; app do banco com saldo contando + moedas caindo; balcão de loja com prateleiras coloridas que esvaziam; fantasma line-art; Terra com balões "..." e contador "MENTIRAS HOJE"; grade de 20 pessoinhas com 1 dourada (5%) + pizza METADE |
- Fontes: Serota, Levine & Boster 2010 (1.000 americanos: 59,9% não mentiram nas 24 h; metade das mentiras veio de 5,3% das pessoas) via Scientific American e BPS Research Digest; média ~1–2 mentiras/dia (DePaulo; Markowitz 1,08/dia).
- Legenda: "Pensa comigo: e se toda mentira que você contasse virasse verdade? 🤥 #fyp #viral #mentira #reflexao #curiosidades"
- Revisão: 77,0 s (fala 75,8 s), 1080x1080 30 fps, -14,3 LUFS, true peak -2,3 dB. Código: template/lineart/scenes_mentira.js + main_mentira.js; template/lineart/render.py agora é o render HQ (trocar /home/claude/PROJETO). Render HQ com 3 processos leva ~6–8 min.
- REGRA DO USUÁRIO (01/12): vídeos SEMPRE em qualidade alta — usar o render.py HQ (2x + PNG + CRF 12 slow).

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Balão de fala MENTIRA tracejado → VERDADE dourado, brilhos dourados (+), Terra azul com continentes verdes, celular retrato com bolha de chat verde "TÔ COM FEBRE" + "enviado ✓", termômetro clínico vermelho 39,0°, gotas de suor azuis, pílula DOENTE vermelha, cama de lado com cabeceira, despertador digital 08:47 tremendo, fumaça "poof", porta com placa TRABALHO abrindo, app do banco (SALDO + botão PIX), moedas douradas caindo, balcão de loja com prateleiras de produtos coloridos, vendedor atrás do balcão, fantasma line-art, balões "..." em volta da Terra, contador MENTIRAS HOJE, grade 2x10 de pessoinhas cinza com 1 dourada, pizza METADE dourada, pílula 5% DAS PESSOAS.

## 01/12/2026 (noite) — Mentira vira verdade V2 (refeito com o feedback do usuário) — NÃO POSTADO, entregue ao usuário
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-01 | Mesma abertura, mas a história inteira é do "você" e só escala: diz que tem 1,80 → estica de 1,70 pra 1,80 e a calça fica curta; "ganhei na loteria" → celular apita, número sorteado; "vou ser promovido" → no dia seguinte, sala com o seu nome na porta; diz que fala inglês → entende tudo; diz que sabe dirigir → sai num carro novo; erro: "tô morrendo de fome" → fome que não passa, cuidado com cada palavra; parte bonita: "tá tudo bem" → fica tudo bem de verdade (sol nasce, brotos crescem); pergunta: "qual contaria primeiro, a da altura ou a da loteria?" | mentira_verdade_v2.mp4 | NÃO POSTAR — usuário disse que não precisa postar (01/12) | Sem pesquisa, sem "os outros também" (regra nova). Régua de altura 1,50–1,90 com o boneco crescendo e linha dourada na cabeça; calça azul curta; bolas da loteria douradas + confete; chefe de gravata; porta "SALA DE VOCÊ" dourada; balões em inglês; conversível dourado com linhas de velocidade; mesa com prato de comida sumindo e pilha de pratos + "RONC!"; balão com zíper dourado; sol nascendo + brotos verdes; escolha final ALTURA × LOTERIA. Render HQ. |
- LIÇÃO DO USUÁRIO: em vídeos hipotéticos a pessoa precisa se sentir especial — a história continua sendo sobre ela; nada de estatística nem de "todo mundo também".
- Legenda sugerida: "Pensa comigo: e se toda mentira que você contasse virasse verdade? 🤥 #fyp #viral #mentira #eseVoce #curiosidades"
- Revisão: 72,2 s (fala 71,0 s), 1080x1080 30 fps, -14,3 LUFS, true peak -2,3 dB. Código: template/lineart/scenes_mentira2.js + main_mentira2.js.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Régua de altura com marcas 1,50–1,90, calça curta azul, bolas de loteria douradas numeradas, confete colorido, gravata do chefe, quadro "DIA +1", porta "SALA DE VOCÊ", balões HELLO/HOW ARE YOU/NICE TO MEET YOU, carro conversível dourado, linhas de velocidade, mesa com prato e comida, pilha de pratos, "RONC!", balão com zíper, sol nascendo com raios, brotos verdes.

## 02/12/2026 — Pensa comigo: e se você tivesse a mente do Daniel Vorcaro? (TEMA DO USUÁRIO, caso real) — entregue; O USUÁRIO VAI POSTAR ELE MESMO
| Data | Tema | Arquivo | Post | Melhorias aplicadas |
|---|---|---|---|---|
| 2026-12-02 | História real contada em 2ª pessoa: 2018 compra o Banco Máxima e troca o nome para Banco Master; CDB pagando até 130% do CDI com a garantia do FGC; mais de 1,5 milhão de pessoas investem; o banco cresce como foguete (jatinho, fama, gente poderosa); para pagar juros altos o dinheiro precisa entrar sem parar; segundo a PF, o Master vendeu ao BRB pelo menos R$ 12 bi em créditos que não existiam; nov/2025 preso no aeroporto prestes a embarcar no jatinho; o Banco Central fecha o Master; virada: o FGC teve que devolver ~R$ 40 bi, o maior resgate da história; hoje: preso desde março/2026, indiciado pela PF, nega todas as acusações, caso não julgado; pergunta "trocaria a sua vida pela dele? sim ou não" | vorcaro_banco_master.mp4 | NÃO POSTAR por aqui — o usuário posta | Prédio de banco com colunas (placa MÁXIMA → MASTER girando), colunas OUTROS × MASTER, cartão "130% DO CDI", escudo verde FGC, fila de pessoinhas entrando no banco + contador, gráfico subindo com foguete, jatinho, estrela, convidados de gravata, moedas entrando/saindo, caixas tracejadas "?" indo do MASTER para o BRB, "R$ 12 BI", jatinho na pista + mala, policiais com boné PF + luzes vermelha/azul, algemas, carimbo FECHADO, moedas do FGC para as pessoas, grade de cela, documento INDICIADO, balão NEGA TUDO, ampulheta SEM JULGAMENTO. Render HQ. |
- Tom jurídico: tudo que é acusação vem com "segundo a PF"; diz que ele nega e que não foi julgado.
- Fontes: Wikipedia (Daniel Vorcaro / Banco Master), CNN Brasil (2º indiciamento 30/11/2026), Folha de Dourados/agências (preso desde 4/3/2026, 1º indiciamento out/2026, delações rejeitadas), Correio Braziliense (defesa nega, 1/12/2026), Bloomberg Línea (1,6 milhão de pessoas com CDB do Master), Monitor do Mercado (maior resgate da história do FGC).
- Legenda sugerida: "Pensa comigo: e se você tivesse a mente do dono do Banco Master? 🏦 #fyp #viral #bancomaster #vorcaro #historiareal"
- Revisão: 87,5 s (fala 86,3 s), 1080x1080 30 fps, -14,3 LUFS, true peak -2,3 dB. Código: template/lineart/scenes_vorcaro.js + main_vorcaro.js.

### Objetos/ambientes usados neste vídeo (acrescentar à lista JÁ USADOS)
Prédio de banco com frontão e 4 colunas, placa do banco girando, cartão de investimento dourado, escudo FGC verde, gráfico com foguete, jatinho particular, estrela dourada, boné PF, luzes de viatura, algemas, carimbo FECHADO vermelho, caixas tracejadas com "?", grade de cela, documento com carimbo INDICIADO, ampulheta dourada.
