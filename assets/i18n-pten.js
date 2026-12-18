/* Tradução PT → EN das páginas do laboratório, apoio e loja.
   O texto original (PT) fica no HTML; em EN cada nó de texto é trocado pela versão inglesa.
   Os nós «PT · EN» mostram só a parte da língua escolhida. */
(function(){
var D={
// ---------- Laboratório
"Que palavra procurarias num dicionário de luz?":"Which word would you look up in a dictionary of light?",
"E que palavra acrescentarias?":"And which word would you add?",
"(opcional · optional)":["(opcional)","(optional)"],
"(opcional)":"(optional)",
"Agora tenta descrever essa luz sem usar a palavra que escreveste.":"Now try to describe that light without using the word you wrote.",
"Como se a estivesses a ver: de onde vem? É quente ou fria, dura ou suave? O que ilumina e o que fica na sombra? Mexe-se?":"As if you were looking at it: where does it come from? Is it warm or cold, hard or soft? What does it light and what stays in shadow? Does it move?",
"Por exemplo: «entra baixa e laranja pela janela e desenha a sombra da cadeira na parede».":"For example: “it comes in low and orange through the window and draws the shadow of the chair on the wall”.",
"Não preencher":"Do not fill in",
"É esta?":"Is this it?","Sim":"Yes","Quase":"Almost","Não":"No",
"O que te faz lembrar?":"What does it remind you of?",
"um lugar real":"a real place","um filme, foto ou ecrã":"a film, photo or screen","nada que tenha visto":"nothing I have seen",
"English prompt":["Prompt em inglês","English prompt"],
"Copiar o prompt":"Copy the prompt",
"Copy the English prompt":["Copiar o prompt em inglês","Copy the English prompt"],
"Tens uma fotografia dessa luz que procuras?":"Do you have a photo of the light you are looking for?",
"Tenho 18 anos ou mais e aceito que a minha luz fique guardada, sem o meu nome, no Laboratório Vivo de Luz.":"I am 18 or over and agree that my light may be kept, without my name, in the Living Light Lab.",
"Saber mais":"Learn more",
"· I am 18+ and agree to leave my light here, without my name.":["",""],
"Obrigado. A tua luz ficou no Laboratório.":"Thank you. Your light is now in the Lab.",
"A tua entrada de luz":"Your light entry",
"A luz que desenhaste, com a tua palavra, no mesmo desenho das cartas do Tarot de Luz. Já entrou no Dicionário Vivo de Luz, sem o teu nome, e o dicionário está agora aberto para ti:":"The light you drew, with your word, in the same design as the Tarot de Luz cards. It is already in the Living Dictionary of Light, without your name, and the dictionary is now open to you:",
"vê-a no dicionário":"see it in the dictionary",
". É tua: descarrega-a e partilha-a. · Your light entry, yours to keep and share.":[". É tua: descarrega-a e partilha-a.",". It is yours: download it and share it."],
"Enviar-me a entrada":"Send me the entry",
"O email fica guardado à parte das tuas respostas, que continuam anónimas. Podes pedir para o apagar a qualquer momento.":"Your email is kept apart from your answers, which stay anonymous. You can ask for it to be deleted at any time.",
"Gostaste? Podes":"Did you like it? You can",
"fazer parte do laboratório":"take part in the lab",
": convites para sessões, grupos de conversa e para construir o Dicionário. · Want to take part?":[": convites para sessões, grupos de conversa e para construir o Dicionário.",": invitations to sessions, conversation groups and to build the Dictionary."],
"Queres fazer parte do laboratório?":"Do you want to take part in the lab?",
"criar uma luz":"create a light","grupos de conversa":"conversation groups","construir o Dicionário":"build the Dictionary",
"Autorizo que Pedro Castanheira guarde este contacto, separado das respostas, só para convites do Laboratório Vivo de Luz. Posso pedir para o apagar a qualquer momento, por castanheira.cine@gmail.com.":"I allow Pedro Castanheira to keep this contact, separate from the answers, only for invitations from the Living Light Lab. I can ask for it to be deleted at any time, at castanheira.cine@gmail.com.",
"Apoia o projeto e volta a jogar":"Support the project and play again",
"30 € · mecenas":"30 € · patron",
"Copiar":"Copy",
"Já enviei o apoio · consultar a tua entrada no Dicionário Vivo de Luz →":"I have sent my support · see your entry in the Living Dictionary of Light →",
"Confio em ti: o laboratório fica aberto logo, neste navegador. O apoio e o email ficam à parte das tuas respostas, que continuam anónimas.":"I trust you: the lab opens right away in this browser. Your support and email are kept apart from your answers, which stay anonymous.",
"© 2026 Pedro Castanheira. Fotografias e imagens protegidas por direitos de autor — qualquer utilização requer licença. All images © —":["© 2026 Pedro Castanheira. Fotografias e imagens protegidas por direitos de autor — qualquer utilização requer licença.","© 2026 Pedro Castanheira. All photographs and images are protected by copyright — any use requires a licence."],
"licensing / licenciamento":["licenciamento","licensing"],
"A luz cai sobre":"The light falls on",
"A tua luz":"Your light","A minha luz":"My light",
"ainda não está no dicionário de luz · not in the dictionary of light yet":["ainda não está no dicionário de luz","not in the dictionary of light yet"],
"Ainda não está no dicionário":"Not in the dictionary yet",
"Na mesma letra, o dicionário tem:":"Under the same letter, the dictionary has:",
"Perto, no dicionário:":"Close by, in the dictionary:",
"↻ ao acaso":"↻ at random",
"Seleciona o texto e copia.":"Select the text and copy it.",
"Escreve um email válido.":"Please write a valid email.",
"Enviada. Vê a tua caixa de correio (e o spam, por via das dúvidas).":"Sent. Check your inbox (and spam, just in case).",
"Não foi possível enviar agora. Descarrega a entrada aqui em baixo, ou tenta outra vez.":"It could not be sent right now. Download the entry below, or try again.",
"Escreve o teu email ou número de WhatsApp.":"Write your email or WhatsApp number.",
"Para guardar o contacto, marca a autorização.":"To keep your contact, tick the consent box.",
"Obrigado. Escrevo-te quando houver a próxima sessão.":"Thank you. I will write when the next session is on.",
"Não foi possível guardar agora. Tenta outra vez daqui a pouco.":"It could not be saved right now. Please try again in a moment.",
"O teu nome, como queres aparecer nos créditos de mecenas":"Your name, as you want it to appear in the patron credits",
"O teu nome, para os agradecimentos":"Your name, for the acknowledgements",
"Escreve o teu email, para receberes as luzes novas":"Write your email to receive the new lights",
"Voltar a jogar":"Play again",
"um canto de sala":"a room corner","um rosto":"a face","uma figura":"a figure","uma cadeira":"a chair","uma mesa":"a table","uma jarra com flores":"a vase of flowers","uma planta":"a plant","umas escadas":"a staircase","nada":"nothing",
"canto de sala":"room corner","rosto":"face","figura":"figure","cadeira":"chair","mesa":"table","jarra com flores":"vase of flowers","planta":"plant","escadas":"staircase",
"↻ Outra variação · Another variation":["↻ Outra variação","↻ Another variation"],
"▶ Animar a luz · Animate":["▶ Animar a luz","▶ Animate the light"],
"Quero também receber convites do laboratório: sessões, grupos de conversa, luzes novas. · Also send me invitations.":["Quero também receber convites do laboratório: sessões, grupos de conversa, luzes novas.","Also send me invitations from the lab: sessions, conversation groups, new lights."],
"Descarregar a entrada · Entry":["Descarregar a entrada","Download the entry"],
"Descarregar a luz · Light":["Descarregar a luz","Download the light"],
"Quero ser convidado · Invite me":["Quero ser convidado","Invite me"],
"Enviar por WhatsApp · Send via WhatsApp":["Enviar por WhatsApp","Send via WhatsApp"],
"Guardar imagem · Save image":["Guardar imagem","Save image"],
"Escolhe também: isso é um lugar real, um filme, foto ou ecrã, ou nada que tenhas visto? · Pick one option.":["Escolhe também: isso é um lugar real, um filme, foto ou ecrã, ou nada que tenhas visto?","Also choose: is it a real place, a film, photo or screen, or nothing you have seen?"],
"Temperatura":"Temperature","a tremer":"flickering",
// atributos
"uma palavra · one word":["uma palavra","one word"],
"Imagem da luz descrita · Image of the described light":["Imagem da luz descrita","Image of the described light"],
"É esta a luz?":"Is this the light?","E isso é":"And that is",
"o teu email":"your email","O teu email":"Your email","Email ou WhatsApp":"Email or WhatsApp","Valor do apoio":"Amount",
"O teu nome (opcional, para te agradecer)":"Your name (optional, so I can thank you)","O teu nome":"Your name",
// ---------- Informação
"Fase piloto.":"Pilot phase.",
"O laboratório está a ser testado desde 7 de dezembro de 2026, para afinar as perguntas.":"The lab has been in testing since 7 December 2026, to fine-tune the questions.",
"O que é":"What it is",
"O Laboratório Vivo de Luz é um laboratório de investigação artística de Pedro Castanheira, diretor de fotografia, sobre a luz como forma de pensamento e os novos regimes da imagem cinematográfica, a ser desenvolvido como uma plataforma online: um dicionário vivo da luz onde cada pessoa ensina e recebe. Escreves a luz que queres ver, o laboratório desenha-a e respondes a duas perguntas. É grátis, voluntário e só para quem tem 18 anos ou mais.":"The Living Light Lab is an artistic research lab by cinematographer Pedro Castanheira on light as a form of thought and the new regimes of the cinematic image, being developed as an online platform: a living dictionary of light where everyone teaches and receives. You write the light you want to see, the lab draws it and you answer two questions. It is free, voluntary and only for people aged 18 or over.",
"O que se guarda":"What is kept",
"As tuas respostas, a luz desenhada e a data.":"Your answers, the light drawn and the date.",
"Não se guarda":"Not kept",
"o teu nome, email, telefone ou endereço IP. Se pedires a tua entrada de luz por email, o email fica numa lista à parte, sem ligação às respostas. Tudo fica numa pasta privada de Pedro Castanheira, no Google Drive.":"your name, email, phone number or IP address. If you ask for your light entry by email, the email is kept in a separate list, not linked to your answers. Everything is stored in Pedro Castanheira's private Google Drive folder.",
"O que fica público":"What becomes public",
"A tua palavra e a luz desenhada entram no":"Your word and the light drawn go into the",
"Dicionário Vivo de Luz":"Living Dictionary of Light",
", sem o teu nome, e podem ser mostradas em textos ou exposições, sempre de forma anónima.":", without your name, and may be shown in texts or exhibitions, always anonymously.",
"Como apagar":"How to delete",
"Escreve para":"Write to",
"com a data e as palavras que escreveste, e a tua resposta é apagada.":"with the date and the words you wrote, and your answer will be deleted.",
"Voltar ao laboratório →":"Back to the lab →",
"Laboratório Vivo de Luz":"Living Light Lab",
// ---------- Dicionário vivo
", s.f. — um dicionário que se abre a quem o escreve.":", n. — a dictionary that opens to those who write it.",
"Este dicionário é feito pelas pessoas que participam. Para o abrir, deixa a tua luz no Laboratório Vivo de Luz. Depois volta aqui, no mesmo browser.":"This dictionary is made by the people who take part. To open it, leave your light in the Living Light Lab. Then come back here, in the same browser.",
"Deixar a minha luz":"Leave my light",
", s.f. — um dicionário que continua a ser escrito por quem o lê.":", n. — a dictionary that keeps being written by those who read it.",
"Cada letra recebe as palavras e as luzes deixadas no":"Each letter gathers the words and lights left in the",
": a palavra, a luz que ela desenha e a sua ficha (cor, qualidade, direção, movimento), para que se possam ler e comparar umas com as outras.":": the word, the light it draws and its record (colour, quality, direction, movement), so they can be read and compared with one another.",
"Que palavra falta aqui?":"Which word is missing here?",
"Deixa a tua no Laboratório Vivo de Luz. É anónimo e gratuito, e a tua luz pode entrar nesta página depois de revista.":"Leave yours in the Living Light Lab. It is anonymous and free, and your light may appear on this page once reviewed.",
"Ir ao laboratório":"Go to the lab",
"© 2026 Pedro Castanheira. Laboratório Vivo de Luz, um projeto de investigação artística de Pedro Castanheira. Fotografias protegidas por direitos de autor —":"© 2026 Pedro Castanheira. Living Light Lab, an artistic research project by Pedro Castanheira. Photographs protected by copyright —",
"licenciamento":"licensing","Exposição":"Exhibition","Contact":["Contacto","Contact"],"O":"The","e o":"and the","Letras":"Letters","Filtrar por ficha da luz":"Filter by light record",
"definida no laboratório":"defined in the lab","fotografia de uma sessão no laboratório":"photo from a lab session","fotografia deixada no laboratório":"photo left in the lab",
"palavras do laboratório":"words from the lab","palavras do público":"words from the public","limpar":"clear",
"acrescentada no laboratório":"added in the lab","fotografia do laboratório":"lab photo","dicionário do laboratório":"lab dictionary",
"Abrir imagem":"Open image","Descarregar imagem":"Download image","Ainda sem palavras nesta letra.":"No words under this letter yet.",
"Cor":"Colour","Qualidade":"Quality","Direção":"Direction","Movimento":"Movement",
"quente":"warm","neutra":"neutral","fria":"cold","cor":"colour","suave":"soft","dura":"hard","de cima":"from above","de lado":"from the side","de baixo":"from below","de trás":"from behind","de frente":"from the front","parada":"still","em movimento":"moving",
// ---------- Apoiar
"Support · Apoiar":["Apoiar","Support"],
"Apoia o laboratório de luz":"Support the light lab",
"Dicionário de Luz":["Dicionário de Luz","Dicionário de Luz"],
"fazem parte do Laboratório Vivo de Luz, um laboratório de investigação artística de Pedro Castanheira sobre a luz como forma de pensamento e os novos regimes da imagem cinematográfica. O laboratório está a ser desenvolvido como uma plataforma online, um dicionário vivo da luz onde cada pessoa ensina e recebe, e é ele que precisa de ajuda agora: equipamento, maquetas e dias de filmagem.":"are part of the Living Light Lab, an artistic research lab by Pedro Castanheira on light as a form of thought and the new regimes of the cinematic image. The lab is being developed as an online platform, a living dictionary of light where everyone teaches and receives, and that is what needs help now: equipment, models and shooting days.",
"Cada contributo acende uma parte. · Every contribution lights up a part of it.":["Cada contributo acende uma parte.","Every contribution lights up a part of it."],
"Fazer parte · Join":["Fazer parte","Join"],
"Colaborador ou mecenas do laboratório":"Collaborator or patron of the lab",
"Se gostaste do laboratório e queres ir mais longe, há duas maneiras de fazer parte dele.":"If you liked the lab and want to go further, there are two ways to be part of it.",
"Colaborador(a)":"Collaborator",
"Dás tempo e olhar: vens às sessões do laboratório e aos grupos de conversa, ajudas a construir o":"You give time and attention: you come to lab sessions and conversation groups, help build the",
", fotografas ou filmas luzes. O teu nome fica nos agradecimentos do laboratório.":", photograph or film lights. Your name goes in the lab's acknowledgements.",
"Mecenas":"Patron",
"Dás um apoio maior ou regular, pessoal, de empresa ou de instituição, combinado comigo. O teu nome fica como mecenas no site e nos agradecimentos do laboratório, e és convidado(a) para as sessões e para a exposição.":"You give larger or regular support, personally or as a company or institution, agreed with me. Your name appears as a patron on the site and in the lab's acknowledgements, and you are invited to the sessions and the exhibition.",
"Autorizo que Pedro Castanheira guarde este contacto para falarmos sobre o laboratório. Fica à parte das respostas do laboratório e posso pedir para o apagar a qualquer momento.":"I allow Pedro Castanheira to keep this contact so we can talk about the lab. It is kept apart from the lab's answers and I can ask for it to be deleted at any time.",
"Quero fazer parte":"I want to take part",
"Participar no Laboratório Vivo de Luz →":"Take part in the Living Light Lab →",
"Editions: as 26 fotografias em Dibond →":["Edições: as 26 fotografias em Dibond →","Editions: the 26 photographs on Dibond →"],
"Joga o Tarot de Luz →":"Play the Tarot de Luz →",
"Escolhe um valor · Choose an amount":["Escolhe um valor","Choose an amount"],
"Como queres fazer parte":"How you want to take part",
"Nome (ou empresa / instituição)":"Name (or company / institution)",
"Queres dizer mais alguma coisa? (opcional)":"Anything else you want to say? (optional)",
"Acender uma luz":"Light a light",
"O teu nome nos agradecimentos do laboratório e as imagens novas, primeiro para ti, por email.":"Your name in the lab's acknowledgements and the new images, sent to you first by email.",
"Manter a luz acesa":"Keep the light on",
"Agradecimento, as imagens novas e uma delas em alta resolução, com o nome que lhe deres.":"Acknowledgement, the new images and one of them in high resolution, with the name you give it.",
"Um dia de luz":"A day of light",
"Tudo isto e um convite para uma sessão no laboratório.":"All of this and an invitation to a lab session.",
"Outro valor":"Another amount","A partir de 15 €. O que puderes.":"From 15 €. Whatever you can.",
"Valor em €":"Amount in €","Outro valor em euros":"Another amount in euros",
"Escreve o valor que queres dar, a partir de 15 €":"Write the amount you want to give, from 15 €",
"Revolut ou transferência bancária: pede-me os dados na mensagem.":"Revolut or bank transfer: ask me for the details in your message.",
"Depois de pagares, manda-me esta mensagem:":"After paying, send me this message:",
"Enviar por WhatsApp":"Send via WhatsApp","Enviar por email":"Send by email","Copiar mensagem":"Copy message",
"Seleciona e copia à mão.":"Select and copy it by hand.",
"Sessões presenciais":"In-person sessions","Grupos de conversa":"Conversation groups","Construir o dicionário":"Building the dictionary","Fotografar ou filmar luz":"Photographing or filming light",
"Apoio único":"One-off support","Apoio mensal":"Monthly support","Empresa ou instituição":"Company or institution","Em espécie (equipamento, espaço)":"In kind (equipment, space)",
"Deixa um email ou WhatsApp, para eu te responder.":"Leave an email or WhatsApp so I can reply.",
"Marca a autorização para eu guardar o contacto.":"Tick the consent box so I can keep your contact.",
"Obrigado! Recebi o teu contacto e escrevo-te em breve.":"Thank you! I have your contact and will write soon.",
"Não foi possível enviar agora. Escreve-me para castanheira.cine@gmail.com.":"It could not be sent right now. Write to me at castanheira.cine@gmail.com.",
// ---------- Loja
", s.f. — um alfabeto em que cada letra é uma fotografia.":", n. — an alphabet in which each letter is a photograph.",
"As 26 fotografias em":"The 26 photographs on",
", assinadas e numeradas:":", signed and numbered:",
"cada, sem custos de entrega. Ou joga o":"each, with free delivery. Or play the",
": as fotografias do teu pódio ficam a 100 €.":": the photographs on your podium cost 100 €.",
"As 26 fotografias":"The 26 photographs","Jogar e baixar o preço":"Play and lower the price","Oferecer a escolha":"Give the choice as a gift","Apoiar o laboratório":"Support the lab",
"As mesmas fotografias são as cartas do":"The same photographs are the cards of the",
", para jogar online.":", to play online.",
"Queres oferecer uma fotografia a alguém e não sabes qual? Oferece um":"Want to give someone a photograph but don't know which? Give a",
"vale-oferta":"gift voucher",
": quem o recebe joga o":": whoever receives it plays the",
"e escolhe a sua fotografia do Dicionário de Luz.":"and chooses their photograph from the Dicionário de Luz.",
"uma fotografia em Dibond 40×40":"one photograph on Dibond 40×40",
"Assinada e numerada":"Signed and numbered","no verso":"on the back","Entregue em mão pelo autor":"Delivered by hand by the author",
"; o vale segue por email, com a tua dedicatória":"; the voucher is sent by email, with your dedication",
"Paga por MB WAY para o":"Pay by MB WAY to",
"e manda-me a mensagem com o nome de quem recebe e a dedicatória.":"and send me a message with the recipient's name and the dedication.",
"Oferecer por WhatsApp":"Give via WhatsApp","Oferecer por email":"Give by email",
"26 fotografias em Dibond":"26 photographs on Dibond",
"Fotografias do Dicionário de Luz, todas em Dibond 40×40 cm, numa tiragem limitada. Toca nas fotografias que queres: uma, duas ou uma palavra inteira. Cada uma vale 150 €. No":"Photographs from the Dicionário de Luz, all on Dibond 40×40 cm, in a limited edition. Tap the photographs you want: one, two or a whole word. Each costs 150 €. In the",
"jogo":"game",
", as fotografias do teu pódio ficam a 100 €.":", the photographs on your podium cost 100 €.",
"impressão em alumínio Dibond":"print on Dibond aluminium",
", sem custos de entrega":", free delivery",
"Para encomendas especiais, ampliações e formatos diferentes, contacta o autor:":"For special orders, enlargements and other formats, contact the author:",
"Encomendar as escolhidas":"Order the selected ones",
"Vinte e seis fotografias de outra série, em Dibond e assinadas. Toca nas que queres e escreve-me: o preço depende do tamanho e é feito por encomenda.":"Twenty-six photographs from another series, on Dibond and signed. Tap the ones you want and write to me: the price depends on the size and each is made to order.",
"assinado, 40 cm no lado maior, na proporção original":"signed, 40 cm on the longer side, in the original proportions",
"Preço":"Price","150 € cada":"150 € each","Entrega":"Delivery","1 a 2 semanas":"1 to 2 weeks",
"As 26 fotografias do":"The 26 photographs of the",
"são também as cartas do Tarot de Luz: os 22 arcanos e os quatro naipes. Joga-o online.":"are also the cards of the Tarot de Luz: the 22 arcana and the four suits. Play it online.",
"Descobrir a tua carta":"Find your card","Jogar o Tarot online":"Play the Tarot online","As tiragens online são grátis.":"Online readings are free.",
"36 cartas quadradas de 9×9 cm: as 26 fotografias do":"36 square cards of 9×9 cm: the 26 photographs of the",
", que são os 22 arcanos e os quatro naipes, e 10 cartas extra, em caixa, com o":", which are the 22 arcana and the four suits, plus 10 extra cards, boxed, with the",
"livreto":"booklet",
"do Tarot de Luz. Tiragem única de":"of the Tarot de Luz. A single edition of",
"100 baralhos numerados":"100 numbered decks",
". A impressão avança quando houver":". Printing goes ahead once there are",
"50 reservas":"50 reservations",
"(2 500 €), que pagam a impressão.":"(2 500 €), which pay for the printing.",
"A contar as reservas…":"Counting reservations…",
"por baralho, com o livreto. Reservar não custa nada: quando a tiragem estiver garantida, escrevo-te para pagares e combinarmos a entrega.":"per deck, with the booklet. Reserving costs nothing: once the edition is guaranteed, I will write so you can pay and we can arrange delivery.",
"Nome":"Name","Baralhos":"Decks","Notas (opcional)":"Notes (optional)",
"Autorizo que Pedro Castanheira guarde este contacto só para esta reserva do Tarot de Luz. Posso pedir para o apagar a qualquer momento.":"I allow Pedro Castanheira to keep this contact only for this Tarot de Luz reservation. I can ask for it to be deleted at any time.",
"Reservar":"Reserve","Encomendar":"Order",
"Monta o teu pedido e envia-mo por WhatsApp ou email, ou copia a mensagem. Respondo com a confirmação. Podes pagar logo por MB WAY para o 916 950 832.":"Put your order together and send it to me by WhatsApp or email, or copy the message. I will reply to confirm. You can pay straight away by MB WAY to 916 950 832.",
"Fotografia":"Photograph","Como queres pagar?":"How do you want to pay?","Revolut ou cartão":"Revolut or card","Transferência bancária":"Bank transfer",
"É para oferecer?":"Is it a gift?","Não, é para mim":"No, it's for me","Sim, com dedicatória para outra pessoa":"Yes, with a dedication to someone else",
"A tua mensagem":"Your message","Como funciona":"How it works",
"Escolhes":"You choose","As fotografias, aqui ou no fim do jogo. Cada Dibond é numerado; quando uma tiragem esgota, deixa de estar disponível.":"The photographs, here or at the end of the game. Each Dibond is numbered; when an edition sells out, it is no longer available.",
"Pagas":"You pay","Por MB WAY para o":"By MB WAY to",
", ou por Revolut ou transferência bancária, com os dados na resposta à tua mensagem.":", or by Revolut or bank transfer, with the details in my reply to your message.",
"Jogas e poupas":"You play and save","No Tarot de Luz, as 3 fotografias do teu pódio ficam a 100 € cada.":"In the Tarot de Luz, the 3 photographs on your podium cost 100 € each.",
"Recebes":"You receive","Os Dibond assinados, entregues em mão pelo autor, sem custos de entrega, em uma a duas semanas.":"The signed Dibonds, delivered by hand by the author, free of charge, within one to two weeks.",
"Lisboa":"Lisbon",
"© 2026 Pedro Castanheira. Todos os direitos reservados. Fotografias, cartas, textos de leitura e jogo protegidos por direitos de autor.":"© 2026 Pedro Castanheira. All rights reserved. Photographs, cards, reading texts and game protected by copyright.",
"Por exemplo: um é para oferecer, entrega em Lisboa":"For example: one is a gift, delivery in Lisbon",
"Em mão, em Lisboa":"By hand, in Lisbon","Ao domicílio, em Lisboa":"Home delivery, in Lisbon","Envio CTT, resto do país":"CTT post, rest of Portugal","Fora de Portugal (a combinar)":"Outside Portugal (to be arranged)",
"Digital, por email ou link":"Digital, by email or link","Escolhe pelo menos uma fotografia":"Choose at least one photograph",
"Pagamento por MB WAY, Revolut ou transferência bancária. Os dados seguem na resposta à tua mensagem.":"Payment by MB WAY, Revolut or bank transfer. The details follow in my reply to your message.",
"Copiada. Agora é só colar e enviar.":"Copied. Now just paste and send.","Seleciona o texto e copia à mão.":"Select the text and copy it by hand.",
"Tiragem de 100 baralhos numerados.":"Edition of 100 numbered decks.",
"Escreve o teu email ou WhatsApp.":"Write your email or WhatsApp.","Para reservar, marca a autorização.":"To reserve, tick the consent box.",
"Reservado. Obrigado! Escrevo-te quando a tiragem estiver garantida.":"Reserved. Thank you! I will write once the edition is guaranteed.",
"Não foi possível reservar agora. Tenta outra vez, ou escreve-me por WhatsApp.":"It could not be reserved right now. Try again, or write to me on WhatsApp.",
// ---------- Aplicar a luz (laboratório)
"Aplica a tua luz a uma fotografia":"Apply your light to a photograph",
"Carrega uma fotografia tua ou escolhe uma das minhas. A luz muda a sério: direção, sombra, cor e dureza.":"Upload a photograph of yours or choose one of mine. The light really changes: direction, shadow, colour and hardness.",
"A carregar o modelo de profundidade… (só na primeira vez, ~30 MB)":"Loading the depth model… (first time only, ~30 MB)",
"Carregar a minha fotografia":"Upload my photograph","Guardar a fotografia":"Save the photograph",
"← Voltar ao laboratório":"← Back to the lab","O teu prompt de luz":"Your light prompt",
"Fica contigo: copia-o e reproduz a tua luz num gerador de imagens à tua escolha.":"It is yours to keep: copy it and recreate your light in any image generator you like.",
"A calcular a forma da fotografia…":"Working out the shape of the photograph…","A preparar…":"Preparing…",
"A minha luz":"My light","Fim de tarde":"Late afternoon","Meio-dia":"Midday","Hora azul":"Blue hour","Vela":"Candle","Janela":"Window","Contraluz":"Backlight",
"Lado":"Side","Lado esq.":"Left side","Rasante":"Grazing","Cima":"Top","Frente":"Front","Retrato":"Portrait","Câmara":"Camera","A Força":"Strength","O Pendurado":"The Hanged Man",
// ---------- Apoiar (valor)
"O teu contributo:":"Your contribution:","Escreve o valor que queres dar, a partir de 15 €":"Write the amount you want to give, from 15 €",
// ---------- Links
"Diretor de fotografia · Lisboa":"Cinematographer · Lisbon","Escolhe a tua porta.":"Choose your door.",
"Laboratório":"Lab","Dicionário Vivo de Luz":"Living Dictionary of Light","26 letras, 26 fotografias":"26 letters, 26 photographs",
"Loja":"Shop","Fotografias em Dibond, assinadas e numeradas":"Photographs on Dibond, signed and numbered",
"Cinematografia":"Cinematography","Filmes e séries":"Films and series","Teatro e dança":"Theatre and dance",
"Desenho de luz e vídeo":"Lighting and video design","Série fotográfica":"Photographic series",
"Apoiar o Laboratório de Luz":"Support the Light Lab","A investigação de onde nasce o jogo":"The research the game comes from",
"Site completo":"Full website","Duelo":"Duel"
};
// Padrões com números
var P=[
 [/^Os (\d+) baralhos estão reservados: tiragem esgotada\.$/,"All $1 decks are reserved: edition sold out."],
 [/^(\d+) de (\d+) baralhos reservados: a impressão está garantida\. Restam (\d+)\.$/,"$1 of $2 decks reserved: printing is guaranteed. $3 left."],
 [/^(\d+) de (\d+) baralhos reservados · a impressão avança aos (\d+) \(faltam (\d+)\)\.$/,"$1 of $2 decks reserved · printing goes ahead at $3 ($4 to go)."],
 [/^«(.+)» ainda não está no dicionário\.$/,"“$1” is not in the dictionary yet."],
 [/^» ainda não está no dicionário\.$/,"” is not in the dictionary yet."],
 [/^Erro: (.*)$/,"Error: $1"],
 [/^Fotografia n\.º (\d+)$/,"Photograph no. $1"],
 [/^Fotografia de «(.+)»$/,"Photograph of “$1”"],[/^Luz de «(.+)»$/,"Light of “$1”"]
];
// Termos do dicionário do laboratório (luz.js): pt → en
function lex(){ try{ if(typeof L!=='undefined'&&L.forEach) L.forEach(function(e){ if(e.pt&&e.en&&!(e.pt in D)) D[e.pt]=e.en; }); }catch(e){} }
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CODE:1};
var orig=new WeakMap(), origA=new WeakMap(), busy=false;
function lang(){ return document.documentElement.getAttribute('data-lang')==='pt'?'pt':'en'; }
function norm(s){ return s.replace(/\s+/g,' ').trim(); }
function tr(src,l){
  var k=norm(src); if(!k) return null;
  var v=D[k];
  if(v===undefined){
    for(var i=0;i<P.length;i++){ if(P[i][0].test(k)) { v=k.replace(P[i][0],P[i][1]); break; } }
    if(v===undefined){
      // «PT · EN» genérico já com parte inglesa
      var m=k.match(/^(.*?) · ([^·]*[a-z].*)$/);
      if(m && D[m[1]]===m[2]) v=[m[1],m[2]];
      else if(m && !/[ãõçáéíóúâêô]/.test(m[2]) && /\b(the|your|my|you|it|is|of|to|a|an|and|with|again|light|look|see|try|get|play)\b/i.test(m[2]) && !/[ãõçáéíóúâêô]/.test(m[2])) v=[m[1],m[2]];
      else return null;
    }
  }
  var out = (typeof v==='string') ? (l==='en'?v:k) : (l==='en'?v[1]:v[0]);
  var lead=src.match(/^\s*/)[0], trail=src.match(/\s*$/)[0];
  return out===''?'':lead+out+trail;
}
function skip(n){ for(var e=n.parentElement;e;e=e.parentElement){ if(SKIP[e.tagName]||e.id==='lab-ppt'||e.hasAttribute('data-notr')||e.hasAttribute('data-en')||e.hasAttribute('data-en-html')) return true; } return false; }
function doText(n,l){
  if(skip(n)) return;
  var o=orig.has(n)?orig.get(n):n.nodeValue;
  var r=tr(o,l);
  if(r===null) return;
  if(!orig.has(n)) orig.set(n,o);
  if(n.nodeValue!==r) n.nodeValue=r;
}
var ATTR=['placeholder','aria-label','title','alt'];
function doEl(el,l){
  if(SKIP[el.tagName]&&el.tagName!=='INPUT'&&el.tagName!=='TEXTAREA') return;
  var m=origA.get(el)||{};
  ATTR.forEach(function(a){
    if(!el.hasAttribute(a)) return;
    var o=(a in m)?m[a]:el.getAttribute(a), r=tr(o,l);
    if(r===null) return; m[a]=o; if(el.getAttribute(a)!==r) el.setAttribute(a,r);
  });
  origA.set(el,m);
}
function walk(root,l){
  if(root.nodeType===3){ doText(root,l); return; }
  if(root.nodeType!==1) return;
  doEl(root,l);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT), n;
  while((n=w.nextNode())){ if(n.nodeType===3) doText(n,l); else doEl(n,l); }
}
function run(){ busy=true; lex(); if(!document.querySelector('nav .lang button')){ var L2=lang(); document.querySelectorAll('[data-en][data-pt]').forEach(function(e){ if(!e.closest('.i18n-lang')) e.textContent=e.getAttribute('data-'+L2); }); } walk(document.body,lang()); document.documentElement.lang=lang()==='pt'?'pt-PT':'en'; busy=false; }
// Botão EN · PT para páginas sem menu
function toggle(){
  if(document.querySelector('nav .lang button')) return;
  var d=document.createElement('div'); d.className='i18n-lang'; d.setAttribute('data-notr','');
  d.innerHTML='<button type="button" data-l="en">EN</button><span>·</span><button type="button" data-l="pt">PT</button>';
  d.style.cssText='position:fixed;top:12px;right:14px;z-index:90;font:13px/1 Inter,system-ui,sans-serif;letter-spacing:.08em;color:#8f8476;background:rgba(20,17,14,.75);padding:7px 10px;border-radius:20px;display:flex;gap:6px;align-items:center';
  d.querySelectorAll('button').forEach(function(b){
    b.style.cssText='background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0;min-height:0';
    b.addEventListener('click',function(){ try{localStorage.setItem('lang',b.dataset.l);}catch(e){} document.documentElement.setAttribute('data-lang',b.dataset.l); });
  });
  document.body.appendChild(d);
  function mark(){ d.querySelectorAll('button').forEach(function(b){ b.style.color=b.dataset.l===lang()?'#efe8dc':'inherit'; }); }
  mark(); new MutationObserver(mark).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
}
function init(){
  if(!document.documentElement.hasAttribute('data-lang')){
    var s=null; try{s=localStorage.getItem('lang');}catch(e){}
    document.documentElement.setAttribute('data-lang', s|| ((navigator.language||'en').toLowerCase().indexOf('pt')===0?'pt':'en'));
  }
  var st=document.createElement('style'); st.textContent='[lang="en"]:not(html):not([data-keep]){display:none!important}'; document.head.appendChild(st);
  toggle(); run();
  new MutationObserver(function(){ run(); }).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
  new MutationObserver(function(ms){ if(busy) return; busy=true; var l=lang(); ms.forEach(function(m){ if(m.type==='childList') m.addedNodes.forEach(function(n){ walk(n,l); }); else if(m.type==='characterData'){ orig.delete(m.target); doText(m.target,l); } }); busy=false; })
    .observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
