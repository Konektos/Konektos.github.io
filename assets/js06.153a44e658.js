
/* ============ Agente Isabel: assistente virtual da KONEKTOS ============
   Base de conhecimento curada (sem IA generativa): cada resposta vem de informação da KONEKTOS
   ou de fontes externas citadas. Quando não há resposta segura, encaminha para a equipa. */
(function(){
var D=window.KDATA;if(!D)return;
var $=function(i){return document.getElementById(i)};
var WA='244945214058',MAIL='konektossoftware@gmail.com';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

/* ---------- fontes (consultadas em 15/12/2026) ---------- */
var SRC={
 kz:{n:'KONEKTOS',u:''},
 google_mobile:{n:'Google Search Central: Mobile-first indexing',u:'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing'},
 datareportal:{n:'DataReportal: Digital 2027, Angola (out. 2026)',u:'https://datareportal.com/reports/digital-2027-angola'},
 google_speed:{n:'Google: The need for mobile speed (2016)',u:'https://blog.google/products/ads-commerce/the-need-for-mobile-speed/'},
 google_score:{n:'Google Ads: Speed Scorecard (2018)',u:'https://www.blog.google/products/ads/speed-scorecard-impact-calculator'},
 expansao_ecom:{n:'Expansão: E-commerce cresce 72% para 110 mil milhões Kz (1.º semestre 2026)',u:'https://expansao.co.ao/angola/detalhe/e-commerce-cresce-72-para-110-mil-milhoes-kz-a-boleia-da-expansao-digital-73724.html'},
 expansao_gpo:{n:'Expansão: Meios digitais de pagamentos já movimentam metade do dinheiro da Rede Multicaixa',u:'https://expansao.co.ao/angola/detalhe/meios-digitais-de-pagamentos-ja-movimentam-metade-do-dinheiro-da-rede-multicaixa-69412.html'},
 bfa_gpo:{n:'BFA: Formulário de adesão ao serviço Gateway de Pagamentos Online',u:'https://www.bfa.ao/media/3143/formulario-gateway-pagamentos-online.pdf'},
 pwc_fe:{n:'PwC Angola: Facturação Electrónica',u:'https://www.pwc.com/ao/pt/servicos/advisory/consulting/facturacao-electronica.html'},
 ey_fe:{n:'EY Angola: O Futuro da Fiscalidade Digital em Angola',u:'https://www.ey.com/pt_ao/insights/tax/o-futuro-da-fiscalidade-digital-em-angola'},
 lei2211:{n:'Lei n.º 22/11, de 17 de junho (Protecção de Dados Pessoais)',u:'https://lex.ao/docs/assembleia-nacional/2011/lei-n-o-22-11-de-17-de-junho/'},
 apd:{n:'Decreto Presidencial n.º 214/16 (Estatuto da Agência de Protecção de Dados)',u:'https://lex.ao/docs/presidente-da-republica/2016/decreto-presidencial-n-o-214-16-de-10-de-outubro/'},
 sap_erp:{n:'SAP: What is ERP?',u:'https://www.sap.com/africa/products/erp/what-is-erp.html'},
 mckinsey:{n:'McKinsey Quarterly: Four fundamentals of workplace automation (2015)',u:'https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/four-fundamentals-of-workplace-automation'},
 gplay:{n:'Google Play Console: Register for a developer account',u:'https://support.google.com/googleplay/android-developer/answer/6112435'},
 apple:{n:'Apple Developer Program',u:'https://developer.apple.com/programs/'},
 lean_mvp:{n:'The Lean Startup: What is an MVP?',u:'https://leanstartup.co/what-is-an-mvp/'},
 cbinsights:{n:'Inc. (com dados da CB Insights): 42% das startups que falham',u:'https://www.inc.com/erik-sherman/42-percent-of-startups-that-fail-trip-over-this-one-critical-avoidable-point.html'},
 unesco:{n:'ONU Notícias: UNESCO e a IA generativa na educação (2023)',u:'https://news.un.org/en/story/2023/09/1140477'},
 mit_ocw:{n:'MIT OpenCourseWare: Termos de utilização',u:'https://ocw.mit.edu/terms'}
};
var TOPICS=[
 {id:'web',t:'Websites e lojas online'},{id:'app',t:'Aplicações web e mobile'},{id:'ges',t:'Sistemas de gestão e automação'},
 {id:'plat',t:'Plataformas digitais'},{id:'prod',t:'Produtos próprios: VIDA e AVI'},{id:'start',t:'Conceção de startups'},
 {id:'ped',t:'Prazos, pedidos e contactos'}];

/* ---------- base de conhecimento ---------- */
var KB=[];
function E(id,t,c,q,a,o){o=o||{};KB.push({id:id,t:t,c:c,q:q,a:a,v:o.v||[],k:o.k||'',s:o.s||[],go:o.go||null,r:o.r||[],show:o.show!==false})}
function prazos(v){var out=[];(v?[v]:Object.keys(D)).forEach(function(x){D[x].subs.forEach(function(s){if(s.k==='prod')return;out.push(s.n+': '+s.items.map(function(i){return i.n+', '+i.t}).join('; ')+'.')})});return out.join('\n')}
var WAL=['https://wa.me/'+WA,'Falar no WhatsApp'];

/* Geral, prazos e pedidos */
E('g_quem','ped','def','O que é a KONEKTOS?','A KONEKTOS é uma empresa de engenharia de software sediada em Luanda, Angola. Desenvolvemos websites, aplicações, sistemas e plataformas digitais e criamos os nossos próprios produtos.',{v:['quem são vocês','quem é a konektos','falem da empresa','sobre a empresa','o que fazem','quem somos'],k:'empresa konektos engenharia software luanda sobre apresentacao quem',s:['kz'],go:['#apresentacao','Ver a Apresentação Institucional']});
E('g_serv','ped','faq','Que serviços oferecem?','Dois grupos. KONEKTOS DIGITAL: websites institucionais e comerciais, aplicações web e mobile. KONEKTOS VENTURES: plataformas digitais, produtos tecnológicos próprios e conceção de startups.',{v:['o que oferecem','quais os serviços','lista de serviços','serviços disponíveis','o que fazem para clientes','o que desenvolvem'],k:'servicos oferecem lista catalogo areas digital ventures trabalham',s:['kz'],go:['#digital','Ver os serviços']});
E('g_pedir','ped','order','Como faço um pedido?','Abra o menu, escolha a categoria e o serviço, veja as funcionalidades e o prazo e clique em «Adicionar ao pedido». No fim, use «Enviar pedido por WhatsApp». Não precisa de escrever nada.',{v:['como peço um orçamento','como encomendar','como contratar','quero contratar','pedir orçamento','como posso pedir','fazer um pedido','como funciona o pedido','como compro um serviço'],k:'pedido pedir orcamento contratar encomendar carrinho whatsapp passos',s:['kz'],go:['#digital','Fazer um pedido']});
E('g_preco','ped','price','Quanto custa?','Os preços de referência estão na página «Preços e condições». Alguns exemplos: website institucional a partir de 280 000 Kz, loja online a partir de 550 000 Kz e aplicação móvel a partir de 1 200 000 Kz. Para pequenos negócios, o Site Express custa 175 000 Kz. O valor final fica fechado numa proposta escrita, com âmbito e prazo, antes de qualquer pagamento.',{v:['qual o preço','quanto cobram','valor do serviço','é caro','tabela de preços','quanto é que custa','custos','qual o valor','preço de um site','quanto custa um site','quanto custa uma app','quanto cobram por um site','tabela de preços','lista de preços'],k:'preco custa custo valor cobram orcamento caro barato pagar tabela precos',s:['kz'],go:['#precos','Ver preços e condições']});
E('g_fund','ped','price','O que é o programa Clientes Fundadores?','Os primeiros 5 projetos adjudicados têm 20% de desconto no valor do desenvolvimento. Em troca, o cliente autoriza por escrito a publicação de um caso de estudo, que revê e aprova antes de sair, e partilha um testemunho sincero depois da entrega. Não se aplica a domínio, alojamento, taxas de terceiros ou manutenção.',{v:['têm descontos','há promoção','desconto de 20','clientes fundadores','programa fundadores','fazem desconto','tem alguma promoção','caso de estudo','testemunho'],k:'desconto promocao fundadores fundador programa 20 caso estudo testemunho primeiros clientes',s:['kz'],go:['#precos-fundadores','Ver as condições']});
E('g_resp','ped','time','Em quanto tempo respondem?','A primeira resposta chega em até 2 horas, em dias úteis, pelo WhatsApp ou por email. Depois da conversa, enviamos uma proposta escrita com âmbito, prazo e preço em até 48 horas.',{v:['quanto tempo para responder','quando me respondem','vão responder rápido','tempo de resposta','demoram a responder','quando recebo a proposta','quando recebo o orçamento'],k:'resposta responder responde rapido demoram proposta orcamento horas 48',s:['kz'],go:WAL});
E('g_pag','ped','price','Como funciona o pagamento?','Condições habituais: em projetos até 1 000 000 Kz, 50% na adjudicação e 50% na entrega; acima disso, 40% no início, 40% a meio e 20% na entrega. Em projetos institucionais, o plano de pagamento é definido na proposta. Aceitamos transferência bancária e Multicaixa Express. Ao preço acresce IVA à taxa legal, quando aplicável.',{v:['como pago','formas de pagamento','posso pagar em prestações','pagamento faseado','aceitam multicaixa','tenho de pagar tudo antes','quanto pago no início'],k:'pagamento pagar prestacoes faseado multicaixa transferencia sinal adiantamento iva',s:['kz'],go:['#precos','Ver preços e condições']});
E('g_manut','ped','price','Quanto custa a manutenção?','É opcional e sem fidelização. Plano Essencial: 20 000 Kz por mês (segurança, cópias de segurança e alterações de textos, preços e fotografias). Plano Profissional: 45 000 Kz por mês (inclui até 3 horas de melhorias, relatório mensal e prioridade no suporte). Depois do lançamento, há 30 dias de acompanhamento sem custo.',{v:['preço da manutenção','quanto custa manter o site','mensalidade','tem mensalidade','plano mensal','quanto pago por mês'],k:'manutencao mensal mensalidade plano essencial profissional manter suporte',s:['kz'],go:['#precos','Ver preços e condições']});
E('g_prazos','ped','time','Quais são os prazos dos vossos serviços?',function(){return 'Prazos estimados, confirmados no orçamento:\n'+prazos()},{v:['quanto tempo demoram os projetos','prazos de entrega','quando ficam prontos','quanto tempo leva','tempo de entrega','em quanto tempo entregam'],k:'prazos demora tempo entrega semanas dias todos servicos',s:['kz']});
E('g_praz_dig','ped','time','Quais são os prazos da KONEKTOS DIGITAL?',function(){return 'Prazos estimados da KONEKTOS DIGITAL:\n'+prazos('digital')},{v:['prazos websites e aplicações','tempo para fazer site e app'],k:'prazos digital websites aplicacoes',s:['kz'],show:false});
E('g_praz_ven','ped','time','Quais são os prazos da KONEKTOS VENTURES?',function(){return 'Prazos estimados da KONEKTOS VENTURES:\n'+prazos('ventures')},{v:['prazos plataformas e startups'],k:'prazos ventures plataformas startups',s:['kz'],show:false});
E('g_garantia','ped','time','Os prazos são garantidos?','São estimativas. O prazo final é confirmado no orçamento, depois de definido o âmbito do projeto.',{v:['os prazos são fixos','garantem o prazo','e se atrasar','compromisso de prazo'],k:'prazos garantidos estimativa fixos compromisso orcamento',s:['kz']});
E('g_atraso','ped','time','O que influencia o prazo de um projeto?','O âmbito (páginas, módulos, integrações), a rapidez com que o cliente envia conteúdos e aprova etapas, e dependências externas, como bancos, lojas de aplicações ou entidades fiscais.',{v:['de que depende o prazo','porque demora','o que atrasa um projeto','como acelerar o projeto'],k:'prazo atrasa depende influencia conteudos aprovacao dependencias',s:['kz']});
E('g_proc','ped','faq','Como trabalham?','Em cinco etapas: compreender o problema, desenhar a solução, construir em ciclos curtos com validação contínua, lançar (publicação, formação e documentação) e evoluir com suporte e manutenção.',{v:['qual o vosso método','como é que funciona o vosso processo de trabalho','como é o processo','etapas do projeto','fases de um projeto','metodologia'],k:'processo metodo etapas fases compreender desenhar construir lancar evoluir trabalham trabalho',s:['kz'],go:['#apresentacao','Ver como trabalhamos']});
E('g_supo','ped','faq','Dão suporte depois da entrega?','Sim. A última etapa do nosso método é evoluir: suporte, manutenção e novas funcionalidades. As condições ficam definidas no orçamento.',{v:['têm suporte','há manutenção','assistência depois de entregar','pós venda','e se der problema'],k:'suporte manutencao assistencia depois entrega evoluir problema',s:['kz']});
E('g_forn','ped','faq','O que preciso de fornecer para começar?','Normalmente: logótipo e identidade da marca, se existirem, os textos, as fotografias e a lista do que pretende. O que faltar, combinamos no orçamento.',{v:['que material devo enviar','o que tenho de entregar','preciso de logotipo','preciso de textos e fotos','o que é preciso para começar'],k:'fornecer enviar material logotipo logo marca textos fotografias conteudos comecar',s:['kz']});
E('g_cont','ped','faq','Como posso contactar a KONEKTOS?','Por WhatsApp: +244 945 214 058. Por email: '+MAIL+'. Instagram: @konektos.ao. Facebook: Konektos.',{v:['qual o contacto','qual o telefone','qual o email','número de whatsapp','como falar convosco','contactos'],k:'contacto whatsapp email telefone instagram facebook falar numero',s:['kz'],go:WAL});
E('g_local','ped','faq','Onde ficam?','Em Luanda, Angola.',{v:['onde estão','onde está localizada a empresa','qual a morada','localização','onde fica a empresa','endereço','sede'],k:'onde local morada endereco sede luanda angola escritorio',s:['kz']});
E('g_dados','ped','faq','Os dados dos meus clientes ficam protegidos?','Em Angola, o tratamento de dados pessoais é regulado pela Lei n.º 22/11, de 17 de junho (Lei da Protecção de Dados Pessoais), fiscalizada pela Agência de Protecção de Dados (APD). Projetos que recolhem dados de utilizadores devem cumpri-la, e isso entra no desenho do projeto.',{v:['protecção de dados','privacidade','lei de dados pessoais','o site cumpre a lei','segurança dos dados','rgpd angola'],k:'dados protecao privacidade lei apd seguranca pessoais utilizadores',s:['lei2211','apd']});
E('g_priv','ped','faq','Que dados guarda este site?','Quase nenhuns. A conversa comigo fica só no seu navegador e apaga-se quando fecha o separador, e o idioma escolhido também fica no navegador. Não usamos cookies nem ferramentas de análise. Os dados que nos envia pelo formulário ou pelo WhatsApp servem apenas para responder ao seu pedido.',{v:['o site usa cookies','guardam os meus dados','politica de privacidade','o que fazem com os meus dados','os meus dados estao seguros','que dados recolhem'],k:'cookies privacidade politica dados guardam recolhem pessoais seguros conversa',go:['#privacidade','Ler a Política de Privacidade']});
E('g_direitos','ped','faq','Posso usar os conteúdos ou a marca da KONEKTOS?','O nome, o logótipo, os textos, o design e o código deste site pertencem à KONEKTOS. Pode partilhar ligações e citar pequenos excertos com indicação da fonte. Para outros usos, peça autorização por escrito.',{v:['direitos de autor','posso copiar o site','posso usar o vosso logotipo','termos de utilizacao','propriedade intelectual','copyright'],k:'direitos autor copiar logotipo marca termos utilizacao propriedade intelectual copyright conteudos',go:['#termos','Ler os Termos de Utilização']});
E('g_fontes','ped','faq','De onde vêm as respostas da Isabel?','De duas origens: informação da própria KONEKTOS (serviços, âmbitos e prazos estimados) e fontes externas fiáveis, como a legislação angolana e entidades oficiais, verificadas pela equipa. Quando não tenho uma resposta segura, não invento: encaminho para a equipa.',{v:['as respostas são fiáveis','quais as fontes','podem confiar na isabel','de onde vem a informação'],k:'fontes origem confianca fiavel respostas inventa informacao',s:['kz']});
E('g_ia','ped','faq','A Isabel é uma pessoa?','Não. Sou uma assistente virtual: respondo a partir de uma base de conhecimento da KONEKTOS. Para falar com a equipa, use o WhatsApp ou o email.',{v:['és um robô','és humana','com quem estou a falar','isabel quem é','és uma pessoa real','isto é um bot'],k:'isabel pessoa robo bot humana virtual assistente',s:['kz'],go:WAL});
E('g_humano','ped','faq','Posso falar com uma pessoa?','Pode. Escreva-nos no WhatsApp (+244 945 214 058) ou por email ('+MAIL+').',{v:['quero falar com uma pessoa','quero falar com a equipa','atendimento humano','falar com alguém','falar com um responsável','quero ligar'],k:'falar pessoa humano equipa atendimento responsavel ligar',s:['kz'],go:WAL});
E('g_dig','ped','def','O que é a KONEKTOS DIGITAL?',D.digital.tag+' Inclui websites institucionais e comerciais e aplicações web e mobile.',{v:['o que faz a konektos digital','área digital'],k:'konektos digital area',s:['kz'],go:['#digital','Ver KONEKTOS DIGITAL'],show:false});
E('g_ven','ped','def','O que é a KONEKTOS VENTURES?',D.ventures.tag+' Inclui plataformas digitais, produtos tecnológicos próprios e conceção de startups.',{v:['o que faz a konektos ventures','área ventures'],k:'konektos ventures area',s:['kz'],go:['#ventures','Ver KONEKTOS VENTURES'],show:false});

E('g_fazem','ped','faq','Fazem websites, aplicações e sistemas à medida?','Sim. Fazemos websites institucionais e comerciais, lojas online, aplicações web e mobile, sistemas de gestão, automação, plataformas digitais e produtos tecnológicos. Veja o catálogo e peça o que precisa.',{v:['fazem sites','fazem websites','fazem apps','fazem aplicações','desenvolvem sites','criam sites','criam aplicações','fazem lojas online','fazem sistemas','fazem software à medida','fazem apps para ios','fazem apps para android','fazem apps para telemóvel','desenvolvem software'],k:'fazem desenvolvem criam sites aplicacoes sistemas software medida lojas',s:['kz'],go:['#digital','Ver o catálogo']});
E('g_reun','ped','faq','Posso marcar uma reunião?','Sim. Na página «Marcar reunião» escolhe o dia, a hora e o formato (videochamada, telefone ou presencial em Luanda) e envia o pedido pelo WhatsApp ou por email. A equipa confirma a disponibilidade.',{v:['marcar reunião','agendar reunião','quero uma reunião','marcar uma chamada','agendar uma chamada','podemos reunir','reunião presencial','videochamada'],k:'reuniao marcar agendar chamada videochamada encontro presencial',s:['kz'],go:['#reuniao','Marcar reunião']});
E('g_brief','ped','faq','O que é o briefing guiado?','É um questionário curto, passo a passo, sobre o seu projeto: objetivo, público, funcionalidades, prazo e orçamento. No fim, envia o resumo pelo WhatsApp ou por email e recebe uma proposta mais rápida e certeira.',{v:['briefing','o que é o briefing','preencher briefing','descrever o meu projeto','questionário do projeto','como explico o que quero'],k:'briefing questionario guiado descrever projeto requisitos',s:['kz'],go:['#briefing','Abrir o briefing guiado']});
E('g_caso','ped','faq','Têm exemplos de trabalho?','Sim. O caso de estudo do nosso próprio site mostra o desafio, as decisões técnicas e os resultados medidos no Lighthouse: 100 em acessibilidade, boas práticas e SEO, e 99 em desempenho. Os produtos em construção estão na página de projetos.',{v:['exemplos de trabalho','caso de estudo','trabalhos feitos','projetos feitos','mostrem um trabalho','que trabalhos já fizeram','têm referências'],k:'caso estudo exemplos trabalhos projetos referencias resultados lighthouse',s:['kz'],go:['#caso','Ver o caso de estudo']});
E('g_pesq','ped','faq','Como encontro algo rapidamente no site?','Use a pesquisa rápida: clique na lupa do topo ou carregue em Ctrl+K (⌘K no Mac) ou na tecla /. Pode pesquisar serviços, artigos e páginas, e abrir atalhos para o orçamento, a reunião ou o briefing. A tecla ? mostra todos os atalhos.',{v:['pesquisa rápida','como pesquiso','pesquisar no site','atalhos de teclado','procurar no site','onde está a pesquisa'],k:'pesquisa rapida procurar atalhos teclado ctrl lupa',s:['kz'],go:['#artigos','Ver artigos']});
E('g_arts','ped','faq','Têm artigos ou guias?','Sim. Publicamos artigos práticos, com fontes, sobre prazos e preços de sites, faturação electrónica, pagamentos online, a escolha entre site e aplicação, o custo de manutenção e a Lei n.º 22/11.',{v:['artigos','guias','blog','têm blog','onde estão os artigos','ler artigos'],k:'artigos guias blog leitura informacao',s:['kz'],go:['#artigos','Ver artigos']});

/* Websites e lojas online */
E('w_vant','web','adv','Quais as vantagens de ter um website?','Credibilidade, presença 24 horas por dia e contactos diretos por formulário e WhatsApp. É também a base para ser encontrado no Google e para campanhas. Em outubro de 2026, cerca de 16,5 milhões de pessoas usavam a internet em Angola.',{v:['porque devo ter um site','para que serve um site','vale a pena ter um site','benefícios de um website','a minha empresa precisa de site','importância de um site'],k:'vantagens beneficios website site empresa internet presenca online credibilidade',s:['datareportal'],go:['#digital-web','Ver websites']});
E('w_mob','web','faq','O site funciona no telemóvel?','Sim. Todos os sites são feitos para telemóvel, tablet e computador. Isso conta também para o Google, que usa sobretudo a versão móvel de um site para o indexar e classificar.',{v:['o site é responsivo','abre no telemóvel','funciona em todos os ecrãs','versão mobile do site','adapta ao telemóvel'],k:'telemovel mobile responsivo ecra tablet computador versao movel google indexar clientes utilizadores aceder acesso',s:['google_mobile']});
E('w_vel','web','faq','Porque é que a velocidade do site importa?','Em 2016, a Google verificou que 53% das visitas móveis são abandonadas quando a página demora mais de 3 segundos. A Google recomenda que o site fique utilizável em 5 segundos em 3G e em 3 segundos em 4G. Por isso mantemos as páginas leves.',{v:['o site é rápido','velocidade de carregamento','site lento','os visitantes saem se demorar','quanto tempo deve demorar a abrir'],k:'velocidade rapido lento carrega carregamento abandono visitas segundos performance',s:['google_speed','google_score']});
E('w_seo','web','faq','O site aparece no Google?','Fazemos a otimização base para motores de busca: estrutura, títulos, descrições e versão móvel. Ninguém pode garantir o primeiro lugar, porque a classificação é decidida pelo Google.',{v:['seo','como aparecer no google','garantem primeiro lugar no google','otimização para pesquisa','sou encontrado na pesquisa'],k:'seo google pesquisa motores busca aparecer ranking primeiro lugar',s:['kz','google_mobile']});
E('w_dom','web','def','O que são domínio e alojamento?','Domínio é o endereço do site (por exemplo, nome.com). Alojamento é o servidor onde o site fica guardado. Tratamos do registo, da configuração e da publicação.',{v:['o que é um domínio','o que é alojamento','o que é hosting','preciso de comprar domínio','quem trata do domínio','publicação do site'],k:'dominio alojamento hosting hospedagem endereco site publicar publicacao servidor',s:['kz']});
E('w_dif','web','faq','Qual a diferença entre site institucional e comercial?','O institucional apresenta a organização. O comercial apresenta produtos ou serviços, com catálogo e pedidos por formulário ou WhatsApp.',{v:['institucional ou comercial','que tipo de site escolher','site institucional versus comercial','qual o site ideal para mim'],k:'diferenca institucional comercial tipo site escolher catalogo',s:['kz'],go:['#digital-web','Ver websites']});
E('w_land','web','def','O que é uma landing page?','É uma página única com um só objetivo: captar contactos ou vendas numa campanha. É o serviço mais rápido de entregar.',{v:['para que serve uma landing page','página de campanha','página única'],k:'landing page campanha pagina unica captar contactos conversao',s:['kz'],go:['#servico-w4','Ver landing page']});
E('w_edit','web','faq','Posso atualizar o site por conta própria?','Nos websites comerciais incluímos um painel simples para atualizar conteúdos. Nos restantes, definimos no orçamento como as atualizações são feitas.',{v:['consigo editar o site','alterar textos do site','painel para atualizar','mudar fotos do site','quem atualiza o site'],k:'atualizar editar alterar painel conteudos site sozinho',s:['kz']});
E('l_def','web','def','O que é uma loja online?','É um site com catálogo, carrinho e pagamento, onde o cliente compra sem sair de casa e a loja gere produtos, stock e encomendas num painel.',{v:['como funciona uma loja online','como funciona a loja virtual','como funciona uma loja virtual','o que é e-commerce','vender online','quero vender pela internet','comércio eletrónico'],k:'loja online ecommerce vender comprar carrinho catalogo stock encomendas',s:['kz'],go:['#servico-w3','Ver loja online']});
E('l_pag','web','faq','Como recebo pagamentos na loja online?','Em Angola, as lojas online recebem pagamentos com cartões Multicaixa através de uma Gateway de Pagamentos Online (GPO), contratada junto de um banco. Os meios concretos ficam definidos no orçamento.',{v:['pagamentos na loja','integrar multicaixa no site','aceitam multicaixa','como receber dinheiro online','gateway de pagamento','posso aceitar cartões','pagamentos online em angola'],k:'pagamentos multicaixa gpo cartao gateway receber dinheiro express qr banco integrar integracao',s:['expansao_gpo','bfa_gpo'],go:['#servico-w3','Ver loja online']});
E('l_cresc','web','adv','O comércio eletrónico está a crescer em Angola?','Sim. As compras online na Rede Multicaixa cresceram 72% no 1.º semestre de 2026, para 110 mil milhões de kwanzas, segundo o Expansão.',{v:['vale a pena vender online em angola','mercado de e-commerce em angola','as pessoas compram online','compras online em angola'],k:'ecommerce crescer mercado angola compras online vale pena multicaixa',s:['expansao_ecom']});

/* Aplicações web e mobile */
E('a_web','app','def','O que é uma aplicação web?','É um sistema que se usa no navegador, sem instalar nada, como um painel de gestão ou um portal de clientes. Funciona em computador e telemóvel.',{v:['o que é uma web app','aplicação no navegador','sistema web'],k:'aplicacao web navegador browser sistema painel portal instalar',s:['kz'],go:['#servico-a1','Ver aplicação web']});
E('a_mob','app','def','O que é uma aplicação móvel?','É uma app instalada no telemóvel (Android ou iOS) e publicada nas lojas. Permite notificações e um uso mais próximo do dia a dia do cliente.',{v:['o que é uma app','aplicação para telemóvel','app android e ios','fazem aplicações para telemóvel'],k:'aplicacao movel mobile app android ios telemovel lojas notificacoes',s:['kz'],go:['#servico-a2','Ver aplicação móvel']});
E('a_esc','app','faq','Aplicação web ou móvel: qual escolher?','Se o público usa sobretudo o telemóvel e precisa de notificações, a app móvel. Se o foco é gestão interna ou acesso rápido sem instalar, a app web. Muitos projetos começam pela web e acrescentam a app depois.',{v:['web ou mobile','qual a melhor opção','preciso de app ou de site','diferença entre app e site','app ou aplicação web'],k:'escolher diferenca web movel app melhor site opcao',s:['kz']});
E('a_lojas','app','price','Quanto custa publicar nas lojas de aplicações?','As lojas cobram à parte: a Google pede uma taxa única de 25 dólares pela conta de programador e a Apple, 99 dólares por ano. São taxas das lojas, não da KONEKTOS.',{v:['publicar na play store','publicar na app store','taxa da google play','taxa da apple','custo de publicar app','conta de programador'],k:'publicar loja google play app store taxa conta programador custo apple',s:['gplay','apple']});
E('a_seg','app','faq','A aplicação é segura?','Incluímos contas de utilizador com permissões, medidas de segurança e cópias de segurança. Se a aplicação recolhe dados pessoais, deve cumprir a Lei n.º 22/11.',{v:['a app protege os dados','segurança da aplicação','os dados dos utilizadores estão seguros','cópias de segurança'],k:'seguranca aplicacao protecao dados copias seguranca permissoes utilizadores',s:['kz','lei2211']});

/* Sistemas de gestão e automação */
E('ge_erp','ges','def','O que é um sistema de gestão (ERP)?','É um sistema que junta num só lugar áreas como vendas, stock, clientes e finanças, em vez de folhas e programas separados. Assim, toda a equipa trabalha com a mesma informação.',{v:['o que é um erp','para que serve um sistema de gestão','sistema integrado de gestão','software de gestão empresarial'],k:'sistema gestao erp vendas stock clientes financas empresa integrado software',s:['sap_erp'],go:['#servico-a3','Ver sistema de gestão']});
E('ge_vant','ges','adv','Quais as vantagens de um sistema de gestão?','Menos erros de digitação, informação atualizada em tempo real, relatórios rápidos e acesso por função: cada pessoa vê apenas o que lhe cabe.',{v:['porque ter um sistema de gestão','benefícios do erp','compensa ter um sistema de gestão','o que ganho com um sistema de gestão'],k:'vantagens beneficios sistema gestao erp erros relatorios tempo real acessos',s:['sap_erp','kz']});
E('ge_fat','ges','faq','O sistema de gestão emite facturas?','Se emitir facturas, o software de facturação tem de estar validado pela AGT. Desde 1 de janeiro de 2026, a facturação electrónica é obrigatória para grandes contribuintes e fornecedores do Estado (Decreto Presidencial n.º 71/25). Analisamos o seu caso antes de propor a solução; confirme também com o seu contabilista.',{v:['facturação electrónica','software certificado pela agt','emitir facturas','faturação angola','é obrigatório validar o software na agt','sistema de facturação'],k:'factura facturacao fatura agt imposto fiscal iva electronica software validado certificado',s:['pwc_fe','ey_fe'],go:['#servico-a3','Ver sistema de gestão']});
E('ge_aut','ges','def','O que é automação de processos?','É fazer o computador executar tarefas repetitivas: copiar dados entre sistemas, enviar alertas, gerar relatórios. Liberta a equipa para trabalho que exige decisão.',{v:['o que é automatizar','automação de tarefas','como automatizar processos','integrações entre sistemas'],k:'automacao automatizar processos tarefas repetitivas integracoes alertas relatorios',s:['kz'],go:['#servico-a4','Ver automação']});
E('ge_autq','ges','adv','Quanto trabalho se pode automatizar?','A McKinsey estimou, em 2015, que até 45% das atividades pelas quais as pessoas são pagas poderiam ser automatizadas com tecnologia já existente (estudo sobre os EUA). Começamos pelos processos mais repetitivos.',{v:['vale a pena automatizar','vantagens da automação','benefícios de automatizar','quanto se poupa a automatizar'],k:'automacao automatizar percentagem trabalho vantagens poupar tempo mckinsey',s:['mckinsey']});

/* Plataformas digitais */
E('p_def','plat','def','O que é uma plataforma digital?','É um ambiente online que junta pessoas, serviços e informação, como um portal de serviços, um marketplace ou uma plataforma de cursos.',{v:['para que serve uma plataforma','plataforma online','o que são plataformas digitais'],k:'plataforma digital ambiente online pessoas servicos informacao portal marketplace',s:['kz'],go:['#ventures-plat','Ver plataformas digitais']});
E('p_mkt','plat','def','O que é um marketplace?','É uma plataforma onde vários vendedores oferecem produtos ou serviços a compradores. Tem perfis, catálogo e pesquisa, pagamentos e comissões, avaliações e painel de administração.',{v:['como funciona um marketplace','plataforma de vendedores e compradores','fazer um mercado online'],k:'marketplace vendedores compradores comissoes avaliacoes mercado online',s:['kz'],go:['#servico-p2','Ver marketplace']});
E('p_ens','plat','faq','Fazem plataformas de ensino e formação?','Sim. Incluem cursos em vídeo e texto, área do aluno com progresso, avaliações e certificados, painel do formador e, como opção, um tutor com inteligência artificial.',{v:['plataforma de cursos online','criar uma escola online','plataforma de e-learning','vender cursos online','ensino à distância'],k:'ensino formacao cursos escola elearning aulas alunos certificados formador online',s:['kz'],go:['#servico-p3','Ver plataforma de ensino']});
E('p_cresc','plat','faq','A plataforma aguenta muitos utilizadores?','A arquitetura é pensada para crescer em utilizadores e funcionalidades. No orçamento, perguntamos quantos utilizadores espera para dimensionar a solução.',{v:['escalabilidade','e se tiver muitos utilizadores','pode crescer','aguenta muito tráfego'],k:'escalavel crescer utilizadores trafego arquitetura dimensionar capacidade',s:['kz']});

/* Produtos próprios */
E('r_vida','prod','def','O que é o VIDA em Angola 2050?','É um jogo realista e emotivo sobre viver uma vida completa em Angola, como na realidade, mas com mais oportunidades e melhores condições. Está em desenvolvimento.',{v:['falem do jogo','que jogo é esse','vida em angola','o vosso jogo'],k:'vida angola 2050 jogo game realista emotivo vida completa',s:['kz'],go:['#servico-r1','Ver VIDA em Angola 2050']});
E('r_avi','prod','def','O que é a AVI?','A AVI, Academia Virtual Internacional, é uma plataforma aberta e gratuita que leva cursos de grandes universidades aos estudantes angolanos, com um tutor de IA. Está em desenvolvimento.',{v:['academia virtual internacional','o que faz a avi','cursos de universidades para angolanos','plataforma de cursos gratuita'],k:'avi academia virtual internacional cursos universidades estudantes gratuita aberta tutor',s:['kz'],go:['#servico-r2','Ver AVI']});
E('r_lic','prod','faq','A AVI usa conteúdos das universidades?','O princípio é usar apenas conteúdos cujas licenças o permitem. Por exemplo, o MIT OpenCourseWare está licenciado em CC BY-NC-SA: uso não comercial, com atribuição e partilha nos mesmos termos.',{v:['direitos de autor da avi','licenças dos cursos','os conteúdos da avi são legais','de onde vêm os cursos da avi'],k:'avi licencas conteudos universidades direitos autor mit opencourseware creative commons',s:['mit_ocw']});
E('r_ia','prod','faq','O tutor de IA da AVI pode errar?','Pode: qualquer IA generativa pode errar. Por isso o tutor foi pensado para responder com base em conteúdo das universidades. A UNESCO recomenda validar estas ferramentas quanto à adequação ética e pedagógica e proteger os dados dos alunos.',{v:['o tutor da avi é fiável','a ia da avi responde bem','tutor de inteligência artificial','a avi usa inteligência artificial'],k:'avi tutor ia inteligencia artificial erra fiavel unesco educacao generativa',s:['unesco','kz']});
E('r_apoio','prod','faq','Posso apoiar ou fazer parceria nos produtos da KONEKTOS?','Pode. Fale connosco por WhatsApp ou email para conversar sobre parceria, apoio ou integração dos nossos produtos.',{v:['quero ser parceiro','investir nos produtos','patrocínio','parceria com a konektos','apoiar a avi','apoiar o jogo'],k:'parceria parceiro apoio apoiar investir patrocinio produtos avi vida integrar',s:['kz'],go:WAL});
E('r_quando','prod','time','Quando lançam o VIDA e a AVI?','Ainda não há data anunciada: os dois produtos estão em desenvolvimento.',{v:['quando sai o jogo','o jogo já saiu','quando abre a avi','data de lançamento','já podem usar a avi','quando fica pronto o vida'],k:'lancamento data quando avi vida jogo pronto desenvolvimento',s:['kz']});

/* Conceção de startups */
E('t_def','start','def','O que é a conceção de startups?','É acompanhar a sua ideia desde a validação até ao primeiro produto funcional: definição do problema, modelo de negócio, protótipo e MVP.',{v:['como criam startups','ajudam a criar uma startup','tenho uma ideia de negócio','quero criar uma startup','criar uma empresa de tecnologia'],k:'startup concecao ideia validacao negocio prototipo mvp criar empresa tecnologia',s:['kz'],go:['#ventures-start','Ver conceção de startups']});
E('t_mvp','start','def','O que é um MVP?','É a versão mais simples de um produto que permite aprender o máximo com clientes reais com o mínimo de esforço. A definição é de Eric Ries, autor do Lean Startup.',{v:['o que significa mvp','produto mínimo viável','para que serve um mvp','mvp significado'],k:'mvp produto minimo viavel lean startup eric ries primeiro produto',s:['lean_mvp'],go:['#servico-s3','Ver MVP']});
E('t_val','start','adv','Porque validar a ideia antes de construir?','Porque construir algo de que ninguém precisa é uma das falhas mais comuns: numa análise da CB Insights a startups que fecharam, 42% apontaram a falta de necessidade de mercado como causa.',{v:['vale a pena validar uma ideia','para que serve validar','porque testar a ideia primeiro','porque as startups falham','validação de ideia'],k:'validar validacao ideia mercado falham falha necessidade startups cb insights',s:['cbinsights'],go:['#servico-s1','Ver validação de ideia']});
E('t_pro','start','def','O que é um protótipo navegável?','É um desenho clicável do produto, ainda sem código final. Permite testar com utilizadores e mostrar a investidores antes de construir.',{v:['o que é um protótipo','protótipo clicável','mostrar o produto antes de construir','design da interface'],k:'prototipo navegavel clicavel design interface testar utilizadores',s:['kz'],go:['#servico-s2','Ver protótipo navegável']});
E('t_inv','start','faq','Ajudam a preparar a apresentação a investidores?','Sim. O pacote «Da ideia ao MVP» inclui a preparação da apresentação a investidores.',{v:['ajudam com investidores','ajudam a encontrar investidores','pitch para investidores','preparar investimento','apresentar a investidores','ajudam a angariar investimento'],k:'investidores investimento apresentacao pitch angariar startup pacote ideia mvp',s:['kz'],go:['#servico-s4','Ver Da ideia ao MVP']});

/* Entradas automáticas a partir do catálogo do site (mantêm-se sempre alinhadas com os prazos) */
var TOPIC_OF={w1:'web',w2:'web',w3:'web',w4:'web',w5:'web',a1:'app',a2:'app',a3:'ges',a4:'ges',p1:'plat',p2:'plat',p3:'plat',p4:'plat',r1:'prod',r2:'prod',s1:'start',s2:'start',s3:'start',s4:'start'};
function sh(n){return n.split(',')[0]}
function kzA(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kz'}function kzE(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')+' Kz'}
Object.keys(D).forEach(function(v){D[v].subs.forEach(function(s){s.items.forEach(function(i){
 var go=['#servico-'+i.id,'Ver «'+i.n+'» e pedir orçamento'],t=TOPIC_OF[i.id]||'ped',kw=i.k+' '+i.n+' '+i.d+' '+i.w,prod=i.id.charAt(0)==='r',n0=sh(i.n);
 E(i.id+'_def',t,'def','O que é «'+i.n+'»?',i.d+' Indicado para: '+(/^[A-ZÁÉÍÓÚ]{2}/.test(i.w)?i.w:i.w.charAt(0).toLowerCase()+i.w.slice(1))+'.',{v:['o que é '+n0,'o que é um '+n0,'para que serve '+n0],k:kw+' o que e definicao',s:['kz'],go:go,show:false});
 E(i.id+'_time',t,'time','Qual o prazo de «'+i.n+'»?',prod?('Estado: '+i.sv+'. '+i.t+'.'):('Prazo estimado: '+i.t+'. '+i.sl+': '+i.sv+'. Os prazos são indicativos e confirmados no orçamento final.'),{v:['quanto tempo demora '+n0,'prazo '+n0,'prazo de '+n0,'quanto demora '+n0],k:kw+' prazo demora tempo duracao entrega quanto tempo',s:['kz'],go:go});
 E(i.id+'_inc',t,'inc','O que inclui «'+i.n+'»?','Inclui:\n'+i.f.map(function(f){return '• '+f}).join('\n'),{v:['o que inclui '+n0,'funcionalidades de '+n0,'o que vem com '+n0],k:kw+' '+i.f.join(' ')+' inclui incluido funcionalidades contem',s:['kz'],go:go,show:false});
 var pa=i.id==='r2'?'A AVI foi pensada como plataforma aberta e gratuita para estudantes angolanos. Está em desenvolvimento.':i.id==='r1'?'O jogo está em desenvolvimento e ainda não há informação sobre preço ou lançamento.':'«'+i.n+'» começa em '+kzA(i.p)+' ('+i.sl+': '+i.sv+'). No programa Clientes Fundadores, fica em '+kzA(i.p*.8)+'. O preço final depende do âmbito e do que for preciso integrar, e fica fechado numa proposta escrita. Prazo estimado: '+i.t+'.';
 E(i.id+'_price',t,'price','Quanto custa «'+i.n+'»?',pa,{v:['quanto custa '+n0,'preço de '+n0,'preço do '+n0,'preço da '+n0,'valor de '+n0,'quanto custa um '+n0,'quanto custa uma '+n0],k:kw+' preco custa custo valor orcamento quanto',s:['kz'],go:go,show:false});
})})});

/* ---------- base de conhecimento em inglês (mesmos ids, mesmas fontes) ---------- */
var TX=window.KTE||function(x){return x};
function prazosE(v){var out=[];(v?[v]:Object.keys(D)).forEach(function(x){D[x].subs.forEach(function(s){if(s.k==='prod')return;out.push(TX(s.n)+': '+s.items.map(function(i){return TX(i.n)+', '+TX(i.t)}).join('; ')+'.')})});return out.join('\n')}
var KEN={
g_quem:{q:'What is KONEKTOS?',a:'KONEKTOS is a software engineering company based in Luanda, Angola. We build websites, apps, systems and digital platforms, and we create our own products.',v:['who are you','who is konektos','tell me about the company','about the company','what do you do','about us'],k:'company konektos software engineering luanda about overview who',go:'See the Company Overview'},
g_serv:{q:'What services do you offer?',a:'Two groups. KONEKTOS DIGITAL: corporate and commercial websites, web and mobile apps. KONEKTOS VENTURES: digital platforms, proprietary technology products and startup building.',v:['what do you offer','which services','list of services','available services','what do you build for clients','what do you develop'],k:'services offer list catalogue areas digital ventures work',go:'See the services'},
g_pedir:{q:'How do I place an order?',a:'Open the menu, choose the category and the service, check the features and the timeline and click «Add to request». At the end, use «Send request via WhatsApp». You do not need to type anything.',v:['how do i request a quote','how to order','how to hire you','i want to hire you','request a quote','how can i order','place an order','how does ordering work','how do i buy a service','get a quote'],k:'order request quote hire buy cart whatsapp steps',go:'Place an order'},
g_preco:{q:'How much does it cost?',a:'Reference prices are on the «Pricing and terms» page. Some examples: a corporate website from 280,000 Kz, an online store from 550,000 Kz and a mobile app from 1,200,000 Kz. For small businesses, Site Express costs 175,000 Kz. The final price is fixed in a written proposal, with scope and timeline, before any payment.',v:['what is the price','how much do you charge','service price','is it expensive','price list','pricing','costs','how much is a website','how much does a website cost','how much does an app cost','price list','your prices'],k:'price cost value charge quote expensive cheap pay pricing list',go:'See pricing and terms'},
g_fund:{q:'What is the Founding Clients programme?',a:'The first 5 approved projects get 20% off the development price. In return, the client gives written permission to publish a case study, which they review and approve first, and shares an honest testimonial after delivery. It does not apply to domain, hosting, third-party fees or maintenance.',v:['do you have discounts','any promotion','20 discount','founding clients','founders programme','case study','testimonial'],k:'discount promotion founders founder programme 20 case study testimonial first clients',go:'See the terms'},
g_resp:{q:'How fast do you reply?',a:'The first reply comes within 2 hours on business days, by WhatsApp or email. After our conversation, we send a written proposal with scope, timeline and price within 48 hours.',v:['how long to reply','when will you answer','response time','do you reply quickly','when do i get the proposal','when do i get the quote'],k:'reply response answer fast quickly proposal quote hours 48',go:'Chat on WhatsApp'},
g_pag:{q:'How does payment work?',a:'Usual terms: for projects up to 1,000,000 Kz, 50% on approval and 50% on delivery; above that, 40% upfront, 40% midway and 20% on delivery. For institutional projects, the payment plan is set in the proposal. We accept bank transfer and Multicaixa Express. VAT is added at the legal rate, where applicable.',v:['how do i pay','payment methods','can i pay in instalments','staged payment','do you accept multicaixa','do i pay everything upfront'],k:'payment pay instalments staged multicaixa transfer deposit upfront vat',go:'See pricing and terms'},
g_manut:{q:'How much does maintenance cost?',a:'It is optional, with no lock-in. Essential plan: 20,000 Kz a month (security, backups and changes to text, prices and photos). Professional plan: 45,000 Kz a month (includes up to 3 hours of improvements, a monthly report and priority support). After launch, you get 30 days of follow-up at no cost.',v:['maintenance price','how much to maintain the website','monthly fee','is there a monthly fee','monthly plan','how much per month'],k:'maintenance monthly fee plan essential professional support',go:'See pricing and terms'},
g_prazos:{q:'What are your timelines?',a:function(){return 'Estimated timelines, confirmed in the quote:\n'+prazosE()},v:['how long do projects take','delivery times','when will it be ready','how long does it take','delivery time','how fast do you deliver'],k:'timelines long time delivery weeks days all services'},
g_praz_dig:{q:'What are the KONEKTOS DIGITAL timelines?',a:function(){return 'Estimated KONEKTOS DIGITAL timelines:\n'+prazosE('digital')},v:['timelines for websites and apps','time to build a website and app'],k:'timelines digital websites apps'},
g_praz_ven:{q:'What are the KONEKTOS VENTURES timelines?',a:function(){return 'Estimated KONEKTOS VENTURES timelines:\n'+prazosE('ventures')},v:['timelines for platforms and startups'],k:'timelines ventures platforms startups'},
g_garantia:{q:'Are the timelines guaranteed?',a:'They are estimates. The final timeline is confirmed in the quote, once the project scope is defined.',v:['are timelines fixed','do you guarantee the deadline','what if it is late','deadline commitment'],k:'timelines guaranteed estimate fixed commitment quote deadline'},
g_atraso:{q:'What affects a project timeline?',a:'The scope (pages, modules, integrations), how quickly the client sends content and approves each stage, and external dependencies such as banks, app stores or tax authorities.',v:['what does the timeline depend on','why does it take long','what delays a project','how to speed up the project'],k:'timeline delay depends affects content approval dependencies'},
g_proc:{q:'How do you work?',a:'In five stages: understand the problem, design the solution, build in short cycles with continuous validation, launch (publication, training and documentation) and evolve with support and maintenance.',v:['what is your method','what is your process','how does the process work','project stages','project phases','methodology'],k:'process method stages phases understand design build launch evolve work',go:'See how we work'},
g_supo:{q:'Do you provide support after delivery?',a:'Yes. The last stage of our method is to evolve: support, maintenance and new features. The terms are set in the quote.',v:['do you have support','is there maintenance','help after delivery','after sales','what if something goes wrong'],k:'support maintenance help after delivery evolve problem'},
g_forn:{q:'What do I need to provide to get started?',a:'Usually: your logo and brand identity, if you have them, the texts, the photos and a list of what you want. Anything missing is agreed in the quote.',v:['what material should i send','what do i have to provide','do i need a logo','do i need texts and photos','what is needed to start'],k:'provide send material logo brand texts photos content start'},
g_cont:{q:'How can I contact KONEKTOS?',a:'WhatsApp: +244 945 214 058. Email: '+MAIL+'. Instagram: @konektos.ao. Facebook: Konektos.',v:['what is your contact','what is your phone number','what is your email','whatsapp number','how can i talk to you','contacts'],k:'contact whatsapp email phone instagram facebook talk number',go:'Chat on WhatsApp'},
g_local:{q:'Where are you based?',a:'In Luanda, Angola.',v:['where are you','where is the company located','what is your address','location','where is the office','headquarters'],k:'where location address headquarters luanda angola office based'},
g_dados:{q:'Is my customers\u2019 data protected?',a:'In Angola, the processing of personal data is governed by Law no. 22/11 of 17 June (Personal Data Protection Law), enforced by the Data Protection Agency (APD). Projects that collect user data must comply with it, and this is built into the project design.',v:['data protection','privacy','personal data law','does the site comply with the law','data security','gdpr angola'],k:'data protection privacy law apd security personal users'},
g_priv:{q:'What data does this website store?',a:'Almost none. Your conversation with me stays only in your browser and is deleted when you close the tab, and your chosen language is also kept in your browser. We do not use cookies or analytics tools. The data you send us through the form or WhatsApp is used only to answer your request.',v:['does the site use cookies','do you store my data','privacy policy','what do you do with my data','is my data safe','what data do you collect'],k:'cookies privacy policy data store collect personal safe conversation',go:'Read the Privacy Policy'},
g_direitos:{q:'Can I use KONEKTOS content or brand?',a:'The name, logo, texts, design and code of this website belong to KONEKTOS. You may share links and quote short excerpts, citing the source. For any other use, ask for written permission.',v:['copyright','can i copy the site','can i use your logo','terms of use','intellectual property'],k:'copyright copy logo brand terms use intellectual property content',go:'Read the Terms of Use'},
g_fontes:{q:'Where do Isabel\u2019s answers come from?',a:'From two places: information from KONEKTOS itself (services, scope and estimated timelines) and reliable external sources, such as Angolan legislation and official bodies, checked by the team. When I am not sure of an answer, I do not guess: I refer you to the team.',v:['are the answers reliable','what are your sources','can i trust isabel','where does the information come from'],k:'sources origin trust reliable answers guess information'},
g_ia:{q:'Is Isabel a person?',a:'No. I am a virtual assistant: I answer from a KONEKTOS knowledge base. To talk to the team, use WhatsApp or email.',v:['are you a robot','are you human','who am i talking to','who is isabel','are you a real person','is this a bot'],k:'isabel robot bot virtual assistant ai',go:'Chat on WhatsApp'},
g_humano:{q:'Can I talk to a person?',a:'Of course. Message us on WhatsApp (+244 945 214 058) or by email ('+MAIL+'). Our team replies in English.',v:['i want to talk to a person','i want to talk to the team','can i talk to a human','talk to a human','can i speak to someone','speak to a person','human support','talk to someone','talk to a manager','i want to call'],k:'talk person human team support manager call someone',go:'Chat on WhatsApp'},
g_dig:{q:'What is KONEKTOS DIGITAL?',a:function(){return TX(D.digital.tag)+' It covers corporate and commercial websites and web and mobile apps.'},v:['what does konektos digital do','digital area'],k:'konektos digital area',go:'See KONEKTOS DIGITAL'},
g_ven:{q:'What is KONEKTOS VENTURES?',a:function(){return TX(D.ventures.tag)+' It covers digital platforms, proprietary technology products and startup building.'},v:['what does konektos ventures do','ventures area'],k:'konektos ventures area',go:'See KONEKTOS VENTURES'},
g_fazem:{q:'Do you build custom websites, apps and systems?',a:'Yes. We build corporate and commercial websites, online stores, web and mobile apps, management systems, automation, digital platforms and technology products. Browse the catalogue and request what you need.',v:['do you make websites','do you build websites','do you make apps','do you build apps','do you develop websites','do you create apps','do you build online stores','do you build systems','do you build custom software','do you make ios apps','do you make android apps','do you develop software'],k:'build make develop create websites apps systems software custom stores',go:'See the catalogue'},
g_reun:{q:'Can I book a meeting?',a:'Yes. On the «Book a meeting» page you choose the day, time and format (video call, phone or in person in Luanda) and send the request by WhatsApp or email. The team confirms availability.',v:['book a meeting','schedule a meeting','i want a meeting','book a call','schedule a call','can we meet','in person meeting','video call'],k:'meeting book schedule call video in person',go:'Book a meeting'},
g_brief:{q:'What is the guided brief?',a:'It is a short, step-by-step questionnaire about your project: goal, audience, features, timeline and budget. At the end, you send the summary by WhatsApp or email and get a faster, more accurate proposal.',v:['brief','what is the brief','fill in the brief','describe my project','project questionnaire','how do i explain what i want'],k:'brief questionnaire guided describe project requirements',go:'Open the guided brief'},
g_caso:{q:'Do you have examples of your work?',a:'Yes. The case study of our own website shows the challenge, the technical decisions and the results measured in Lighthouse: 100 for accessibility, best practices and SEO, and 99 for performance. Products in progress are on the projects page.',v:['examples of work','case study','work done','projects done','show me your work','what have you built','do you have references'],k:'case study examples work projects references results lighthouse',go:'See the case study'},
g_pesq:{q:'How do I find something quickly on the site?',a:'Use quick search: click the magnifier at the top or press Ctrl+K (⌘K on Mac) or the / key. You can search services, articles and pages, and open shortcuts to the quote, meeting or brief. The ? key shows all shortcuts.',v:['quick search','how do i search','search the site','keyboard shortcuts','find on the site','where is search'],k:'quick search find shortcuts keyboard ctrl magnifier',go:'See articles'},
g_arts:{q:'Do you have articles or guides?',a:'Yes. We publish practical, sourced articles on website timelines and prices, electronic invoicing, online payments, choosing between a website and an app, maintenance costs and Law no. 22/11.',v:['articles','guides','blog','do you have a blog','where are the articles','read articles'],k:'articles guides blog reading information',go:'See articles'},
w_vant:{q:'What are the advantages of having a website?',a:'Credibility, a presence 24 hours a day and direct contact through forms and WhatsApp. It is also the foundation for being found on Google and for campaigns. In October 2026, around 16.5 million people were using the internet in Angola.',v:['why should i have a website','what is a website for','is a website worth it','benefits of a website','does my business need a website','importance of a website'],k:'advantages benefits website site business internet online presence credibility',go:'See websites'},
w_mob:{q:'Does the website work on mobile phones?',a:'Yes. Every website is built for phones, tablets and computers. This also matters for Google, which mainly uses the mobile version of a site to index and rank it.',v:['is the website responsive','does it work on phones','does it work on all screens','mobile version of the site','does it adapt to mobile'],k:'mobile phone responsive screen tablet computer google index customers users access'},
w_vel:{q:'Why does website speed matter?',a:'In 2016, Google found that 53% of mobile visits are abandoned when a page takes longer than 3 seconds to load. Google recommends that a site becomes usable within 5 seconds on 3G and 3 seconds on 4G. That is why we keep pages light.',v:['is the website fast','loading speed','slow website','do visitors leave if it is slow','how fast should it load'],k:'speed fast slow load loading abandon visits seconds performance'},
w_seo:{q:'Will my website appear on Google?',a:'We do the basic search engine optimisation: structure, titles, descriptions and mobile version. No one can guarantee first place, because rankings are decided by Google.',v:['seo','how to appear on google','do you guarantee first place on google','search optimisation','will people find me in search'],k:'seo google search engines appear ranking first place optimisation optimization'},
w_dom:{q:'What are a domain and hosting?',a:'The domain is the address of the website (for example, name.com). Hosting is the server where the website is stored. We handle the registration, configuration and publication.',v:['what is a domain','what is hosting','web hosting','do i need to buy a domain','who handles the domain','publishing the website'],k:'domain hosting address website publish publication server'},
w_dif:{q:'What is the difference between a corporate and a commercial website?',a:'A corporate website presents the organisation. A commercial website presents products or services, with a catalogue and orders through a form or WhatsApp.',v:['corporate or commercial','which type of website should i choose','corporate versus commercial website','which website is right for me'],k:'difference corporate commercial type website choose catalogue institutional',go:'See websites'},
w_land:{q:'What is a landing page?',a:'It is a single page with a single goal: to capture contacts or sales during a campaign. It is our fastest service to deliver.',v:['what is a landing page for','campaign page','single page'],k:'landing page campaign single capture contacts conversion',go:'See landing page'},
w_edit:{q:'Can I update the website myself?',a:'Commercial websites include a simple dashboard to update content. For the others, we agree in the quote how updates will be made.',v:['can i edit the website','change the website text','dashboard to update','change website photos','who updates the website'],k:'update edit change dashboard content website myself'},
l_def:{q:'What is an online store?',a:'It is a website with a catalogue, cart and payment, where customers buy from home and the store manages products, stock and orders in a dashboard.',v:['how does an online store work','what is e-commerce','sell online','i want to sell on the internet','online shop','ecommerce'],k:'online store shop ecommerce commerce sell buy cart catalogue stock orders',go:'See online store'},
l_pag:{q:'How do I receive payments in the online store?',a:'In Angola, online stores accept Multicaixa card payments through an Online Payment Gateway (GPO), contracted with a bank. The specific payment methods are set in the quote.',v:['payments in the store','integrate multicaixa into the site','do you accept multicaixa','how to receive money online','payment gateway','can i accept cards','online payments in angola'],k:'payments multicaixa gpo card gateway receive money express bank integrate integration'},
l_cresc:{q:'Is e-commerce growing in Angola?',a:'Yes. Online purchases on the Multicaixa Network grew 72% in the first half of 2026, to 110 billion kwanzas, according to Expansão.',v:['is it worth selling online in angola','e-commerce market in angola','do people buy online','online shopping in angola'],k:'ecommerce growing market angola online shopping worth multicaixa'},
a_web:{q:'What is a web app?',a:'It is a system used in the browser, without installing anything, such as a management dashboard or a customer portal. It works on computers and phones.',v:['what is a web application','browser application','web system'],k:'web app application browser system dashboard portal install',go:'See web app'},
a_mob:{q:'What is a mobile app?',a:'It is an app installed on the phone (Android or iOS) and published in the app stores. It allows notifications and closer, everyday use by your customers.',v:['what is an app','phone application','android and ios app','do you make phone apps'],k:'mobile app application android ios phone stores notifications',go:'See mobile app'},
a_esc:{q:'Web app or mobile app: which should I choose?',a:'If your audience mostly uses phones and needs notifications, a mobile app. If the focus is internal management or quick access without installing anything, a web app. Many projects start on the web and add the app later.',v:['web or mobile','which is the best option','do i need an app or a website','difference between an app and a website','app or web application'],k:'choose difference web mobile app best website option'},
a_lojas:{q:'How much does it cost to publish in the app stores?',a:'The stores charge separately: Google charges a one-time fee of 25 dollars for the developer account and Apple charges 99 dollars per year. These are store fees, not KONEKTOS fees.',v:['publish on the play store','publish on the app store','google play fee','apple fee','cost of publishing an app','developer account'],k:'publish store google play app store fee account developer cost apple'},
a_seg:{q:'Is the app secure?',a:'We include user accounts with permissions, security measures and backups. If the app collects personal data, it must comply with Law no. 22/11.',v:['does the app protect data','app security','is user data safe','backups'],k:'security secure app protection data backups permissions users safe'},
ge_erp:{q:'What is a management system (ERP)?',a:'It is a system that brings areas such as sales, stock, customers and finance together in one place, instead of separate spreadsheets and programs. This way the whole team works with the same information.',v:['what is an erp','what is a management system for','integrated management system','business management software'],k:'management system erp sales stock customers finance business integrated software',go:'See management system'},
ge_vant:{q:'What are the advantages of a management system?',a:'Fewer typing errors, real-time information, fast reports and role-based access: each person sees only what concerns them.',v:['why have a management system','benefits of an erp','is a management system worth it','what do i gain from a management system'],k:'advantages benefits management system erp errors reports real time access'},
ge_fat:{q:'Does the management system issue invoices?',a:'If it issues invoices, the invoicing software must be validated by the AGT (Angolan tax authority). Since 1 January 2026, electronic invoicing has been mandatory for large taxpayers and State suppliers (Presidential Decree no. 71/25). We review your case before proposing a solution; please also check with your accountant.',v:['electronic invoicing','agt certified software','issue invoices','invoicing in angola','must the software be validated by the agt','invoicing system'],k:'invoice invoices invoicing agt tax fiscal vat electronic software validated certified',go:'See management system'},
ge_aut:{q:'What is process automation?',a:'It means having the computer carry out repetitive tasks: copying data between systems, sending alerts, generating reports. It frees the team for work that requires decisions.',v:['what does automate mean','task automation','how to automate processes','integrations between systems'],k:'automation automate processes tasks repetitive integrations alerts reports',go:'See automation'},
ge_autq:{q:'How much work can be automated?',a:'In 2015, McKinsey estimated that up to 45% of the activities people are paid to do could be automated with existing technology (a study of the US). We start with the most repetitive processes.',v:['is automation worth it','advantages of automation','benefits of automating','how much can i save by automating'],k:'automation automate percentage work advantages save time mckinsey'},
p_def:{q:'What is a digital platform?',a:'It is an online environment that brings together people, services and information, such as a service portal, a marketplace or a course platform.',v:['what is a platform for','online platform','what are digital platforms'],k:'digital platform online environment people services information portal marketplace',go:'See digital platforms'},
p_mkt:{q:'What is a marketplace?',a:'It is a platform where many sellers offer products or services to buyers. It includes profiles, a catalogue and search, payments and commissions, reviews and an admin dashboard.',v:['how does a marketplace work','platform for sellers and buyers','build an online market'],k:'marketplace sellers buyers commissions reviews online market'},
p_ens:{q:'Do you build teaching and training platforms?',a:'Yes. They include video and text courses, a student area with progress tracking, assessments and certificates, an instructor dashboard and, optionally, an AI tutor.',v:['online course platform','create an online school','e-learning platform','sell courses online','distance learning'],k:'teaching training courses school elearning lessons students certificates instructor online learning',go:'See learning platform'},
p_cresc:{q:'Can the platform handle many users?',a:'The architecture is designed to grow in users and features. In the quote, we ask how many users you expect so we can size the solution.',v:['scalability','what if i have many users','can it grow','can it handle a lot of traffic'],k:'scalable scalability grow users traffic architecture size capacity'},
r_vida:{q:'What is VIDA in Angola 2050?',a:'It is a realistic, emotional game about living a full life in Angola, just like in reality, but with more opportunities and better conditions. It is in development.',v:['tell me about the game','what game is that','vida in angola','your game'],k:'vida angola 2050 game realistic emotional full life',go:'See VIDA in Angola 2050'},
r_avi:{q:'What is AVI?',a:'AVI, the International Virtual Academy, is an open and free platform that brings courses from leading universities to Angolan students, with an AI tutor. It is in development.',v:['international virtual academy','what does avi do','university courses for angolans','free course platform'],k:'avi academy virtual international courses universities students free open tutor',go:'See AVI'},
r_lic:{q:'Does AVI use university content?',a:'The principle is to use only content whose licences allow it. For example, MIT OpenCourseWare is licensed under CC BY-NC-SA: non-commercial use, with attribution and sharing under the same terms.',v:['avi copyright','course licences','is avi content legal','where do avi courses come from'],k:'avi licences licenses content universities copyright mit opencourseware creative commons'},
r_ia:{q:'Can the AVI AI tutor make mistakes?',a:'Yes: any generative AI can make mistakes. That is why the tutor is designed to answer based on university content. UNESCO recommends validating these tools for ethical and pedagogical suitability and protecting students\u2019 data.',v:['is the avi tutor reliable','does the avi ai answer well','artificial intelligence tutor','does avi use artificial intelligence'],k:'avi tutor ai artificial intelligence mistakes reliable unesco education generative'},
r_apoio:{q:'Can I support or partner on KONEKTOS products?',a:'Yes. Contact us on WhatsApp or by email to talk about partnership, support or integrating our products.',v:['i want to be a partner','invest in your products','sponsorship','partnership with konektos','support avi','support the game'],k:'partnership partner support invest sponsorship products avi vida integrate',go:'Chat on WhatsApp'},
r_quando:{q:'When will VIDA and AVI launch?',a:'No date has been announced yet: both products are in development.',v:['when is the game coming out','is the game out','when does avi open','launch date','can i use avi yet','when will vida be ready'],k:'launch date when avi vida game ready development release'},
t_def:{q:'What is startup building?',a:'It means guiding your idea from validation to the first working product: problem definition, business model, prototype and MVP.',v:['how do you build startups','do you help create a startup','i have a business idea','i want to start a startup','create a tech company'],k:'startup building idea validation business prototype mvp create company technology',go:'See startup building'},
t_mvp:{q:'What is an MVP?',a:'It is the simplest version of a product that lets you learn the most from real customers with the least effort. The definition comes from Eric Ries, author of The Lean Startup.',v:['what does mvp mean','minimum viable product','what is an mvp for','mvp meaning'],k:'mvp minimum viable product lean startup eric ries first product'},
t_val:{q:'Why validate the idea before building?',a:'Because building something nobody needs is one of the most common failures: in a CB Insights analysis of startups that shut down, 42% cited no market need as a cause.',v:['is it worth validating an idea','why validate','why test the idea first','why do startups fail','idea validation'],k:'validate validation idea market fail failure need startups cb insights'},
t_pro:{q:'What is a clickable prototype?',a:'It is a clickable design of the product, still without the final code. It lets you test with users and show investors before building.',v:['what is a prototype','clickable prototype','show the product before building','interface design'],k:'prototype clickable design interface test users'},
t_inv:{q:'Do you help prepare the investor pitch?',a:'Yes. The «From idea to MVP» package includes preparing the investor pitch.',v:['do you help with investors','do you help find investors','investor pitch','prepare for investment','present to investors','do you help raise funding'],k:'investors investment pitch fundraising funding startup package idea mvp'}
};
/* entradas do catálogo em inglês */
Object.keys(D).forEach(function(v){D[v].subs.forEach(function(s){s.items.forEach(function(i){
 var n=TX(i.n),n0=sh(n),w=TX(i.w),prod=i.id.charAt(0)==='r',kw=n+' '+TX(i.d)+' '+w,go='See «'+n+'» and request a quote',f=i.f.map(function(y){return TX(y)});
 KEN[i.id+'_def']={q:'What is «'+n+'»?',a:TX(i.d)+' Ideal for: '+(/^[A-ZÁÉÍÓÚ]{2}/.test(w)?w:w.charAt(0).toLowerCase()+w.slice(1))+'.',v:['what is '+n0,'what is a '+n0,'what is '+n0+' for'],k:kw+' what definition',go:go};
 KEN[i.id+'_time']={q:'How long does «'+n+'» take?',a:prod?('Status: '+TX(i.sv)+'. '+TX(i.t)+'.'):('Estimated timeline: '+TX(i.t)+'. '+TX(i.sl)+': '+TX(i.sv)+'. Timelines are indicative and confirmed in the final quote.'),v:['how long does '+n0+' take','timeline for '+n0,n0+' timeline','how long for '+n0],k:kw+' timeline long time duration delivery',go:go};
 KEN[i.id+'_inc']={q:'What does «'+n+'» include?',a:'It includes:\n'+f.map(function(x){return '• '+x}).join('\n'),v:['what does '+n0+' include',n0+' features','what comes with '+n0],k:kw+' '+f.join(' ')+' include included features',go:go};
 var pa=i.id==='r2'?'AVI is designed as an open and free platform for Angolan students. It is in development.':i.id==='r1'?'The game is in development and there is no information on price or launch yet.':'«'+n+'» starts at '+kzE(i.p)+' ('+TX(i.sl)+': '+TX(i.sv)+'). In the Founding Clients programme, it costs '+kzE(i.p*.8)+'. The final price depends on the scope and on what needs to be integrated, and is fixed in a written proposal. Estimated timeline: '+TX(i.t)+'.';
 KEN[i.id+'_price']={q:'How much does «'+n+'» cost?',a:pa,v:['how much does '+n0+' cost','price of '+n0,n0+' price','cost of '+n0,'how much is '+n0],k:kw+' price cost quote how much',go:go};
})})});

/* ---------- motor de correspondência ---------- */
var STOPS={};'a o as os um uma uns umas de do da dos das em no na nos nas por para pra com sem e ou que qual quais como quando se ao aos à às é são ser tem têm há me meu minha nosso nossa voces vocês vcs mais muito isso isto esse essa este esta sobre pode posso podem preciso quero gostaria saber já também só mesmo até ainda vos lhe nos nosso vossos seu sua seus suas ir vai faz fazer fazem fazes fazemos queria queres quer favor ola bom dia tarde noite obrigado obrigada duvida duvidas pergunta perguntas gostava tenho estou estamos vou vosso vossa vossos vossas quanto quantos quantas meus minhas vao conseguir consegue conseguem consigo podemos queremos criar crio criam ajudar ajudam ajudas projeto projecto projetos projectos significa significado definicao conceito explicar explica funciona funcionam funcionamento falem fale conte conta diga digam explique expliquem mostra mostre informacao informacoes info detalhes fica ficam simples basico'.split(' ').forEach(function(w){STOPS[norm(w)]=1});
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function st(w){if(w.length>5&&/(coes|oes|aes)$/.test(w))return w.slice(0,-3)+'ao';if(w.length>4&&/ais$/.test(w))return w.slice(0,-2)+'al';if(w.length>4&&/eis$/.test(w))return w.slice(0,-2)+'el';if(w.length>4&&/ns$/.test(w))return w.slice(0,-2)+'m';if(w.length>4&&/res$/.test(w))return w.slice(0,-2);if(w.length>3&&/s$/.test(w))return w.slice(0,-1);return w}
var SYNG={
 prazo:'prazo prazos demora demorar demoram demorado tempo duracao semana semanas dias entrega entregar entregam leva levam pronto prontos',
 preco:'preco precos custa custam custo custos valor valores cobram cobrar caro barato tarifa mensalidade',
 pedido:'pedido pedidos pedir encomendar encomenda contratar carrinho',
 site:'site sites website websites pagina paginas',
 loja:'loja lojas ecommerce commerce comprar vender venda vendas online',
 app:'app apps aplicacao aplicacoes aplicativo aplicativos',
 mobile:'mobile movel moveis telemovel telemoveis celular smartphone android ios',
 web:'web navegador browser',
 gestao:'gestao gerir gerenciar erp',
 fatura:'factura facturas facturacao fatura faturas faturacao agt imposto impostos fiscal iva saft',
 dados:'dados privacidade protecao protegido protegidos seguro segura seguranca lei lgpd apd rgpd',
 pagamento:'pagamento pagamentos pagar multicaixa express gpo cartao cartoes gateway referencia qr receber transferencia',
 seo:'seo google pesquisa pesquisas buscas busca motores ranking aparece aparecer encontrado',
 veloc:'velocidade rapido rapida lento lenta carrega carregar carregamento performance',
 contacto:'contacto contactos contactar contato contatar whatsapp email mail falar conversar ligar numero telefone',
 startup:'startup startups ideia ideias empreender empreendedor',
 ia:'ia inteligencia artificial tutor chatbot bot',
 avi:'avi academia',
 ensino:'ensino formacao curso cursos escola aulas educacao elearning alunos',
 jogo:'jogo jogos game gaming',
 parceria:'parceria parcerias parceiro parceiros patrocinio apoio apoiar investir investimento investidor investidores',
 suporte:'suporte manutencao assistencia ajuda garantia',
 licenca:'licenca licencas licenciado direitos copyright autor',
 vantagem:'vantagem vantagens beneficio beneficios ganho ganhos porque serve utilidade importante importancia compensa precisa',
 incluir:'inclui incluido incluidos incluem funcionalidade funcionalidades contem',
 empresa:'empresa konektos quem equipa',
 local:'onde localizacao localizada localizado morada endereco sede luanda situada',
 proc:'processo processos metodo metodologia etapas fases',
 logotipo:'logo logotipo logotipos marca',
 lancamento:'saiu sai sair lancou lancam lanca lancamento abre abriu disponivel disponibilidade',
 integrar:'integrar integrado integracao integracoes ligar ligacao',
 acesso:'aceder acesso abrir abre',
 apresentacao:'apresentar apresentacao pitch',
 mvp:'mvp',
 pessoa:'pessoa humano humana robo bot isabel',
 servico:'servico servicos oferecem oferece'
};
var SYN={};Object.keys(SYNG).forEach(function(c){SYNG[c].split(' ').forEach(function(w){SYN[w]=c})});
function toks(s){var o=[],seen={};norm(s).replace(/\blojas? virtua(l|is)\b/g,'loja').replace(/\bacademia virtual internacional\b/g,'avi').split(' ').forEach(function(w){if(!w||STOPS[w])return;var c=SYN[w]||SYN[st(w)]||st(w);if(!seen[c]){seen[c]=1;o.push(c)}});return o}
function conc(n){
 if(/\b(prazo|prazos|demor\w*|tempo|semanas?|dias|entreg\w*|pront\w*)\b/.test(n))return 'time';
 if(/\b(preco|precos|custa\w*|custo\w*|valor\w*|cobr\w*|caro|barato)\b/.test(n)||/quanto (fica|ficam|sai|saem)\b/.test(n)||/quanto\b.*\b(pagar|pago)\b/.test(n))return 'price';
 if(/\b(vantage\w*|benefic\w*|porque|serve|compensa|ganho\w*|importan\w*)\b/.test(n))return 'adv';
 if(/(o que (e|significa|sao)|defin\w*|conceito|explic\w*)/.test(n))return 'def';
 if(/\b(inclui\w*|funcionalidad\w*|contem)\b/.test(n))return 'inc';
 if(/\b(pedir|pedido|encomend\w*|contrat\w*)\b/.test(n))return 'order';
 return '';
}
var N=KB.length,DF={},byId={};
KB.forEach(function(e){
 e.nq=norm(e.q);e.qt=toks(e.q);
 e.vt=[e.qt].concat(e.v.map(function(x){return toks(x)}));
 e.all={};e.vt.forEach(function(a){a.forEach(function(t){e.all[t]=1})});toks(e.k).forEach(function(t){e.all[t]=1});
 Object.keys(e.all).forEach(function(t){DF[t]=(DF[t]||0)+1});byId[e.id]=e});
var IDF={},MAXI=Math.log(N+1)+1;Object.keys(DF).forEach(function(t){IDF[t]=Math.log((N+1)/(DF[t]+1))+1});
function w(t){return IDF[t]||MAXI}
function match(text){
 var n=norm(text),q=toks(text),qc=conc(n);if(!q.length)return{best:null,alts:[],q:q};
 var tot=0;q.forEach(function(t){tot+=w(t)});
 var res=KB.map(function(e){
  var hit=0;q.forEach(function(t){if(e.all[t])hit+=w(t)});
  var spec=0;e.vt.forEach(function(a){var aw=0,ah=0;a.forEach(function(t){aw+=w(t)});if(!aw)return;a.forEach(function(t){if(q.indexOf(t)>-1)ah+=w(t)});spec=Math.max(spec,ah/aw)});
  var cv=hit/tot,s=cv*(.7+.3*spec);
  if(qc&&e.c===qc)s+=.1;else if(qc&&e.c!==qc)s-=(e.c==='faq'?.12:(qc==='order'?0:.07));
  if(n===e.nq||e.v.some(function(x){return norm(x)===n}))s=1.5;
  return{e:e,s:s}}).sort(function(a,b){return b.s-a.s});
 var b=res[0];return{best:b.s>=.5?b:null,alts:res.filter(function(r){return r.s>=.3}).slice(0,3),top:b,q:q}
}

/* ---------- motor em inglês ---------- */
var STE={};'a an the of to in on at for with and or is are was be been it its do does did can could i im we you your yours our my me us what which how when where this that these those there here please about tell more any some have has had want would like need know get just also so if then than very really will may might should must am from by as into not no yes hi hello hey thanks thank ok okay one make made build create offer'.split(' ').forEach(function(x){STE[x]=1});
var SYNGE={price:'price prices pricing cost costs much charge charges fee fees budget quote quotes quotation expensive cheap pay',
 time:'timeline timelines long deadline deadlines duration deliver delivery weeks days ready fast quickly',
 website:'website websites site sites webpage webpages',app:'app apps application applications',
 mobile:'mobile phone phones smartphone android ios cellphone',store:'store stores shop shops ecommerce',
 contact:'contact contacts email whatsapp call reach number',support:'support maintenance warranty',
 automation:'automation automate automating automated',startup:'startup startups',investor:'investor investors investment invest pitch funding fundraising',
 partner:'partner partners partnership sponsor sponsorship',human:'human person someone staff manager real',bot:'bot robot',
 advantage:'advantage advantages benefit benefits worth importance',game:'game games gaming',course:'course courses lesson lessons class classes learning elearning',
 security:'secure security safe safety',data:'data privacy gdpr',payment:'payment payments multicaixa card cards gateway gpo',
 invoice:'invoice invoices invoicing',order:'order orders ordering hire hiring buy purchase request',where:'where location located address based office headquarters',
 domain:'domain domains hosting server',company:'company business konektos',process:'process method methodology stages phases',
 include:'include includes included features',platform:'platform platforms portal'};
var SYNE={};Object.keys(SYNGE).forEach(function(c){SYNGE[c].split(' ').forEach(function(x){SYNE[x]=c})});
function stE(x){if(x.length>4&&/ies$/.test(x))return x.slice(0,-3)+'y';if(x.length>5&&/ing$/.test(x))return x.slice(0,-3);if(x.length>4&&/ed$/.test(x))return x.slice(0,-2);if(x.length>3&&/s$/.test(x)&&!/ss$/.test(x))return x.slice(0,-1);return x}
function tokE(s){var o=[],seen={};norm(s).replace(/\bonline (store|shop)s?\b/g,'store').replace(/\be commerce\b/g,'ecommerce').replace(/\bweb ?sites?\b/g,'website').replace(/\bweb app(lication)?s?\b/g,'webapp').replace(/\bmobile app(lication)?s?\b/g,'mobileapp').replace(/\binternational virtual academy\b/g,'avi').split(' ').forEach(function(x){if(!x||STE[x])return;var c=SYNE[x]||SYNE[stE(x)]||stE(x);if(!seen[c]){seen[c]=1;o.push(c)}});return o}
function concE(n){
 if(/\b(how long|timelines?|deadlines?|weeks?|days|deliver\w*|ready|duration)\b/.test(n))return 'time';
 if(/\b(price\w*|costs?|how much|charge\w*|fees?|expensive|cheap|budget)\b/.test(n))return 'price';
 if(/\b(advantage\w*|benefit\w*|why|worth)\b/.test(n))return 'adv';
 if(/\b(what is|what are|whats|what s|meaning|mean|define|definition|explain)\b/.test(n))return 'def';
 if(/\b(includ\w*|features?|comes with)\b/.test(n))return 'inc';
 if(/\b(order\w*|hire|hiring|buy|purchase)\b/.test(n))return 'order';
 return ''}
var matchE=(function(){var Lx=[],DF={};
 KB.forEach(function(e){var x=KEN[e.id];if(!x)return;x.v=x.v||[];x.k=x.k||'';x.nq=norm(x.q);x.qt=tokE(x.q);
  x.vt=[x.qt].concat(x.v.map(function(y){return tokE(y)}));x.all={};x.vt.forEach(function(a){a.forEach(function(t){x.all[t]=1})});tokE(x.k).forEach(function(t){x.all[t]=1});
  Object.keys(x.all).forEach(function(t){DF[t]=(DF[t]||0)+1});x.e=e;e.en=x;Lx.push(x)});
 var Nx=Lx.length,IDX={},MX=Math.log(Nx+1)+1;Object.keys(DF).forEach(function(t){IDX[t]=Math.log((Nx+1)/(DF[t]+1))+1});
 function wx(t){return IDX[t]||MX}
 return function(text){
  var n=norm(text),q=tokE(text),qc=concE(n);if(!q.length)return{best:null,alts:[],q:q};
  var tot=0;q.forEach(function(t){tot+=wx(t)});
  var res=Lx.map(function(x){var e=x.e,hit=0;q.forEach(function(t){if(x.all[t])hit+=wx(t)});
   var spec=0;x.vt.forEach(function(a){var aw=0,ah=0;a.forEach(function(t){aw+=wx(t)});if(!aw)return;a.forEach(function(t){if(q.indexOf(t)>-1)ah+=wx(t)});spec=Math.max(spec,ah/aw)});
   var s=(hit/tot)*(.7+.3*spec);
   if(qc&&e.c===qc)s+=.1;else if(qc&&e.c!==qc)s-=(e.c==='faq'?.12:(qc==='order'?0:.07));
   if(n===x.nq||x.v.some(function(y){return norm(y)===n}))s=1.5;
   return{e:e,s:s}}).sort(function(a,b){return b.s-a.s});
  var b=res[0];return{best:b.s>=.5?b:null,alts:res.filter(function(r){return r.s>=.3}).slice(0,3),top:b,q:q}}})();
/* pesquisa nas duas línguas; fica o resultado mais seguro */
function matchAny(text){var p=match(text),x=matchE(text),ps=p.top?p.top.s:0,xs=x.top?x.top.s:0;return xs>ps?x:p}

/* ---------- interface ---------- */
var C=$('ial'),L=$('ialb'),P=$('ia'),B=$('iab'),Q=$('iaq'),SD=$('iaa'),TE=$('iatease'),BD=$('iabd'),HS=$('hsc'),FL=$('fql'),FS=$('fqs');
var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var AV='<svg class="ava" aria-hidden="true"><use href="#isa"/></svg>';
var IC={go:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.4L3 21z"/></svg>',
 up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9zM7 11l4-8c1.7 0 2.6 1.2 2.2 2.8L12.5 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/></svg>',
 srch:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
 inf:'<svg class="wmk" viewBox="0.5 6 23 12" aria-hidden="true"><path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/></svg>'};
var UI={
pt:{status:'Online · Assistente virtual',open:'Falar com a Isabel',close:'Fechar a conversa',min:'Minimizar',new:'Nova conversa',home:'Início',chat:'Conversa',faq:'Ajuda',
 hi:'Boas-vindas à KONEKTOS.',thanks:'Obrigada pela visita. Estamos aqui para ajudar a transformar a sua ideia em software.',
 send:'Enviar uma mensagem',cont:'Continuar a conversa',sendS:'A Isabel responde de imediato, a qualquer hora.',help:'Procurar ajuda',faqPh:'Pesquisar nas perguntas frequentes',
 quick:'Frequentes',q1:'Ver soluções e pedir orçamento',q2:'Quanto tempo demora um projeto?',q3:'Falar com a equipa no WhatsApp',q4:'Formulário de contacto',
 ctxT:'Está a ver: {n}',ctxS:'Saiba o prazo, o que inclui e como pedir.',ph:'Escreva aqui',typing:'a escrever…',today:'Hoje',you:'Você',
 src:'Fonte',useful:'Esta resposta ajudou?',yes:'Sim',no:'Não',thx:'Obrigada pelo seu feedback.',sorry:'Lamento não ter ajudado. A nossa equipa responde-lhe no WhatsApp, já com a sua pergunta escrita.',
 unsure:'Quero ter a certeza de que percebi. Refere-se a uma destas perguntas?',fallback:'Essa pergunta merece uma resposta da nossa equipa. Posso encaminhá-la para o WhatsApp, já com a sua mensagem escrita.',
 waBtn:'Continuar no WhatsApp',seeFaq:'Ver perguntas frequentes',faqT:'Perguntas frequentes',noRes:'Não encontrámos resultados para essa pesquisa.',askChat:'Perguntar na conversa',
 g1:'Olá, o meu nome é Isabel, sou a assistente virtual da KONEKTOS.',g2:'Em que posso ajudar?',
 hello:'Olá! Em que posso ajudar?',ty:'De nada! Obrigada pela preferência. Se precisar de mais alguma coisa, estou aqui.',bye:'Até breve! Obrigada pela visita à KONEKTOS.',
 tease:'Boas-vindas à KONEKTOS. Em que posso ajudar?',offer:'Está a ver «{n}». Quer um resumo rápido, com o prazo e o que inclui?',teaseCtx:'Tem dúvidas sobre este serviço? Pergunte-me.',
 also:'Também pode perguntar',enNote:'',waQ:'Olá, KONEKTOS. Tenho uma pergunta: ',sendL:'Enviar',inL:'Escreva a sua mensagem',close2:'Fechar'},
en:{status:'Online · Virtual assistant',open:'Chat with Isabel',close:'Close chat',min:'Minimise',new:'New conversation',home:'Home',chat:'Chat',faq:'Help',
 hi:'Welcome to KONEKTOS.',thanks:'Thank you for visiting and for choosing us. We are here to help turn your idea into software.',
 send:'Send a message',cont:'Continue the conversation',sendS:'Isabel replies instantly, at any time.',help:'Search for help',faqPh:'Search frequently asked questions',
 quick:'Frequently asked',q1:'See solutions and request a quote',q2:'How long does a project take?',q3:'Talk to the team on WhatsApp',q4:'Contact form',
 ctxT:'You are viewing: {n}',ctxS:'See the timeline, what is included and how to order.',ph:'Type here',typing:'typing…',today:'Today',you:'You',
 src:'Source',useful:'Was this helpful?',yes:'Yes',no:'No',thx:'Thank you for your feedback.',sorry:'Sorry I could not help. Our team will reply on WhatsApp, with your question already written.',
 unsure:'I want to be sure I understood. Do you mean one of these questions?',fallback:'That question deserves an answer from our team. I can forward it to WhatsApp with your message already written.',
 waBtn:'Continue on WhatsApp',seeFaq:'See frequently asked questions',faqT:'Frequently asked questions',noRes:'No results for that search.',askChat:'Ask in the chat',
 g1:'Hello, my name is Isabel, I am the KONEKTOS virtual assistant.',g2:'How can I help you?',
 hello:'Hello! How can I help?',ty:'You are welcome! Thank you for choosing us. I am here if you need anything else.',bye:'See you soon! Thank you for visiting KONEKTOS.',
 tease:'Welcome to KONEKTOS. How can I help?',offer:'You are viewing «{n}». Would you like a quick summary, with the timeline and what is included?',teaseCtx:'Questions about this service? Ask me.',
 also:'You can also ask',enNote:'',waQ:'Hello, KONEKTOS. I have a question: ',sendL:'Send',inL:'Type your message',close2:'Close'}};
function en(){return document.documentElement.lang==='en'}
function u(k){return (en()?UI.en:UI.pt)[k]}
function hm(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function ctx(){return window.KCTX?window.KCTX():{}}
function sal(){var h=new Date().getHours(),m=h>=5&&h<12?0:h>=12&&h<19?1:2;return (en()?['Good morning','Good afternoon','Good evening']:['Bom dia','Boa tarde','Boa noite'])[m]}
function tt(x){return window.KT?window.KT(x):x}
var S={m:[],tab:'home',unread:0},pend=null,KEY='isaChat2';
try{var sv=JSON.parse(sessionStorage.getItem(KEY)||'null');if(sv&&sv.m)S.m=sv.m.filter(function(m){return m.r==='u'||m.k!=='kb'||byId[m.id]})}catch(e){}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify({m:S.m}))}catch(e){}}
function waHref(q){return 'https://wa.me/'+WA+(q?'?text='+encodeURIComponent(u('waQ')+q):'')}
function waBtn(q){return '<a class="act wa" href="'+waHref(q)+'" target="_blank" rel="noopener noreferrer">'+IC.wa+esc(u('waBtn'))+'</a>'}
function chips(ids){ids=ids.filter(function(id){return byId[id]});return ids.length?'<div class="sug">'+ids.map(function(id){return '<button type="button" data-q="'+id+'">'+esc(lq(byId[id]))+'</button>'}).join('')+'</div>':''}
/* ---------- conversa social: cumprimentos, cortesia e temas fora dos serviços (sempre com um convite aos serviços) ---------- */
var SVC=['#digital','Ver os serviços'],ORD=['#digital','Fazer um pedido'];
var STX={pt:{
 greet:{p:['{sal}! É um prazer receber a sua visita.','Posso apresentar-lhe os nossos serviços ou ajudar com o projeto que tem em mente. Por onde quer começar?'],go:SVC},
 hi2:{p:['Olá! Com todo o gosto.'],c:false},
 how:{p:['Estou muito bem, obrigada por perguntar! Espero que esteja tudo bem consigo também.','Aproveito para lhe mostrar o que fazemos: websites, aplicações e plataformas digitais feitos à medida, da ideia ao software. Quer conhecer os serviços?'],go:SVC},
 greethow:{p:['{sal}! Estou muito bem, obrigada por perguntar. Espero que esteja tudo bem consigo também.','É um prazer receber a sua visita. Quer conhecer o que podemos construir para si?'],go:SVC},
 fine:{p:['Ainda bem, fico contente!','Que tal darmos o primeiro passo no seu projeto? Veja os serviços ou pergunte-me pelos prazos.'],go:SVC},
 fine2:{p:['Ainda bem! Eu também estou muito bem, obrigada.','Diga-me: tem algum projeto em mente? Um site, uma aplicação ou uma plataforma? Posso mostrar-lhe por onde começar.'],go:SVC},
 thanks:{p:['De nada, foi um prazer!','Quando quiser avançar, monte o seu pedido em poucos cliques e enviamos tudo por WhatsApp.'],go:ORD},
 bye:{p:['Até breve! Obrigada pela visita à KONEKTOS.','Quando decidir avançar com o seu projeto, estamos à distância de uma mensagem no WhatsApp.'],go:'wa',c:false},
 praise:{p:['Muito obrigada, ficamos felizes!','Imagine este cuidado no site ou na aplicação da sua marca: é exatamente isso que fazemos. Quer ver como?'],go:SVC},
 name:{p:['Chamo-me Isabel e sou a assistente virtual da KONEKTOS.','Estou aqui para lhe apresentar os nossos serviços e responder às suas dúvidas. Em que posso ajudar?']},
 ack:{p:['Perfeito!','Se quiser, sugiro começar pelos serviços ou ver os prazos de cada projeto.'],go:SVC},
 no:{p:['Sem problema!','Fico por aqui. Se surgir alguma dúvida, é só escrever.'],c:false},
 laugh:{p:['Fico contente por tornar a visita mais leve!','E já que está por cá, que tal conhecer o que podemos construir para si?'],go:SVC},
 browse:{p:['À vontade, a casa é sua!','Uma sugestão: comece pelos serviços. Cada um mostra o que inclui e o prazo estimado.'],go:SVC},
 help:{p:['Claro, com todo o gosto!','Diga-me o que pretende criar (um site, uma aplicação ou uma plataforma) ou escolha uma das perguntas frequentes.']},
 personal:{p:['Sou uma assistente virtual, por isso não tenho idade nem vida pessoal, mas tenho muito gosto em ajudar.','O meu trabalho é mostrar-lhe como a KONEKTOS pode tirar a sua ideia do papel. Quer começar pelos serviços?'],go:SVC},
 joke:{p:['Aqui vai uma de programadores: o meu código nunca tem erros… só funcionalidades surpresa!','No seu projeto, porém, queremos zero surpresas: trabalhamos por etapas e acompanhamos cada uma consigo. Quer ver como?'],go:['#apresentacao','Ver como trabalhamos']},
 off:{p:['Não tenho acesso a informação em tempo real, como a previsão do tempo, resultados desportivos, câmbios ou notícias do dia. Para isso, o melhor é consultar uma fonte oficial atualizada.','Entretanto, posso ajudar com o que a KONEKTOS faz: por exemplo, dizer-lhe quanto tempo demora a criar um site ou uma aplicação. Quer saber?'],c:['g_prazos','g_serv','g_preco']},
 love:{p:['Que simpatia, obrigada!','Ficaria ainda mais feliz se a KONEKTOS pudesse ajudar no seu próximo projeto.'],go:SVC},
 rude:{p:['Lamento se ainda não fui útil.','Posso encaminhar a sua questão para a nossa equipa no WhatsApp, que responde pessoalmente.'],go:'wa',c:false}
},en:{
 greet:{p:['{sal}! It is a pleasure to have you here.','I can walk you through our services or help with the project you have in mind. Where would you like to start?'],go:'View services'},
 hi2:{p:['Hello! Happy to help.'],c:false},
 how:{p:['I am very well, thank you for asking! I hope all is well with you too.','Let me show you what we do: custom websites, apps and digital platforms, from idea to software. Would you like to see our services?'],go:'View services'},
 greethow:{p:['{sal}! I am very well, thank you for asking. I hope all is well with you too.','It is a pleasure to have you here. Would you like to see what we can build for you?'],go:'View services'},
 fine:{p:['Glad to hear it!','How about taking the first step on your project? Browse our services or ask me about timelines.'],go:'View services'},
 fine2:{p:['Glad to hear it! I am very well too, thank you.','Tell me: do you have a project in mind? A website, an app or a platform? I can show you where to start.'],go:'View services'},
 thanks:{p:['You are welcome, it was a pleasure!','Whenever you are ready, build your order in a few clicks and we will send everything via WhatsApp.'],go:'Place an order'},
 bye:{p:['See you soon! Thank you for visiting KONEKTOS.','When you decide to move forward with your project, we are just one WhatsApp message away.'],go:'Chat on WhatsApp'},
 praise:{p:['Thank you so much, we are glad you like it!','Imagine this level of care on your own brand’s website or app: that is exactly what we do. Want to see how?'],go:'View services'},
 name:{p:['My name is Isabel, and I am the KONEKTOS virtual assistant.','I am here to introduce our services and answer your questions. How can I help?']},
 ack:{p:['Perfect!','If you like, start with our services or check the timeline for each project.'],go:'View services'},
 no:{p:['No problem!','I will be right here. If any question comes up, just type it.']},
 laugh:{p:['Glad to make your visit a little lighter!','And while you are here, why not see what we can build for you?'],go:'View services'},
 browse:{p:['Take your time, make yourself at home!','A tip: start with our services. Each one shows what is included and the estimated timeline.'],go:'View services'},
 help:{p:['Of course, happy to help!','Tell me what you want to build (a website, an app or a platform) or pick one of the frequently asked questions.']},
 personal:{p:['I am a virtual assistant, so I have no age or personal life, but I am always glad to help.','My job is to show you how KONEKTOS can turn your idea into reality. Shall we start with our services?'],go:'View services'},
 joke:{p:['Here is one for developers: my code never has bugs… only surprise features!','On your project, though, we want zero surprises: we work in stages and go through each one with you. Want to see how?'],go:'See how we work'},
 off:{p:['I do not have access to real-time information, such as the weather, sports results, exchange rates or today\u2019s news. For that, it is best to check an official, up-to-date source.','Meanwhile, I can help with what KONEKTOS does: for example, how long it takes to build a website or an app. Would you like to know?']},
 love:{p:['That is very kind, thank you!','I would be even happier if KONEKTOS could help with your next project.'],go:'View services'},
 rude:{p:['I am sorry I have not been helpful yet.','I can forward your question to our team on WhatsApp, who will reply personally.'],go:'Chat on WhatsApp'}
}};
var QI=/\b(quanto|quantos|quanta|como|qual|quais|quando|onde|porque|preco|precos|custa|custo|prazo|prazos|orcamento|fazem|criar|desenvolver|quero|preciso|servico|servicos|app|aplicacao|loja|sistema|plataforma|how much|price|cost|when|where|which|build|develop|need|want|service|services|website)\b/;
var SR=[
 ['name',/\b(como te chamas|como se chama|como e que te chamas|qual (e )?o (teu|seu) nome|o teu nome|o seu nome|what s your name|what is your name|your name)\b/,1],
 ['personal',/\b(quantos anos|que idade|es casada|e casada|tens namorado|onde (vives|moras)|how old|are you married|where do you live)\b/,1],
 ['joke',/\b(piada|anedota|joke)\b/,1],
 ['love',/\b(amo te|te amo|gosto de ti|gosto muito de ti|i love you|casa comigo|marry me)\b/,1],
 ['rude',/\b(burra|burro|estupida|estupido|idiota|inutil|nao serves para nada|stupid|useless|dumb|idiot)\b/,1],
 ['how',/^(e |e entao |entao )?(como (estas|esta|vai|vais|te sentes|tens passado|tem passado|e que estas|e que esta|esta a isabel|vai a isabel)|tudo (bem|bom|ok|certo|tranquilo|fixe|em ordem)( contigo| consigo| por ai| com a isabel)?|td bem|tudo bem por ai|esta tudo bem|esta bem|como (e que )?(vai|vao|estao) (isso|as coisas)|como vai (isso|a vida)|how are you( doing| today)?|how s it going|how is it going|how do you do|how are things|what s up|whats up|sup)( isabel| contigo| consigo)?$/],
 ['fine',/^((eu )?(estou |to |tou |ando |vou )?(bem|otimo|optimo|muito bem|tudo bem|tudo otimo|tudo optimo|bem gracas a deus|bem gracas|tranquilo|fixe|mais ou menos|bem e voce|bem e tu)( obrigad\w*)?( e (tu|voce|a isabel|contigo|consigo|a senhora|o senhor))?( tambem)?|(i m|i am|im) (fine|good|great|ok|okay|well|doing well|doing good)( thanks| thank you)?( and you)?( too)?|(fine|good|great|well) (thanks|thank you)( and you)?)$/],
 ['thanks',/^(muito )?(obrigad\w*|agradec\w*|valeu|thanks|thank you|thx|ty|cheers|many thanks)( (pela|pelo|por) \w+( \w+)?)?( isabel)?( muito| mesmo| a serio)?( thanks| thank you| so much| very much| a lot)?$/],
 ['bye',/^(tchau|xau|adeus|ate logo|ate breve|ate amanha|ate mais|ate ja|fui|bye|bye bye|goodbye|see you|see ya|see you soon)\b/],
 ['ack',/^(ok|okay|okey|ok ok|okk+|certo|esta certo|ta certo|entendi|percebi|compreendi|perfeito|beleza|blz|show|ah ok|ah|hmm+|humm+|got it|i see|alright|cool|sure|sim|yes|yep|yeah|claro|pode ser|bom|muito bem)( obrigad\w*| thanks| thank you)?$/],
 ['no',/^(nao|no|nope|nao obrigad\w*|agora nao|por agora nao|no thanks|no thank you|not now|nada|nothing|nao preciso)$/],
 ['laugh',/^(k{3,}|(ha){2,}h?|(he){2,}|(hi){2,}|rs(rs)+|lol|lmao|kk)$/],
 ['help',/^(ajuda|ajude me|ajuda me|preciso de ajuda|pode me ajudar|podes me ajudar|pode ajudar me|podes ajudar me|pode ajudar|podes ajudar|socorro|help|help me|i need help|can you help( me)?)$/],
 ['browse',/\b(so (estou |to |tou )?a (ver|espreitar|explorar|dar uma (olhada|vista de olhos)|navegar)|estou so a (ver|espreitar|explorar)|so por curiosidade|so curiosidade|just (browsing|looking)|looking around)\b/,2],
 ['praise',/\b(gostei|adorei|amei|excelente|espetacular|espectacular|fantastico|incrivel|muito bom|muito boa|lindo|linda|bonito|bonita|top|brutal|bue bom|bue fixe|parabens|great job|awesome|amazing|love it|beautiful|well done|nice site|great site)\b/,2],
 ['off',/\b(vai chover|chover|chuva|rain|raining|previsao do tempo|como esta o tempo|futebol|girabola|jogo de hoje|resultado do jogo|weather|football|soccer)\b/,2]];
var GR=/^(ola|oi+|ei|hey|hi|hello|hola|bom dia|boa tarde|boa noite|bom fim de semana|boas tardes|boas noites|saudacoes|greetings|good morning|good afternoon|good evening|good day)\b\s*/;
function small(n){var tw=/^(bom dia|good morning)\b/.test(n)?'m':/^(boa tarde|boas tardes|good afternoon)\b/.test(n)?'a':/^(boa noite|boas noites|good evening)\b/.test(n)?'e':'',g=false,r=n.replace(/^isabel\b\s*/,'').replace(/\s*\bisabel$/,'').trim(),k;if(!r&&n)return {key:'greet'};for(k=0;k<3&&GR.test(r);k++){r=r.replace(GR,'');g=true}r=r.trim();
 if(g&&!r)return {key:'greet',tw:tw};var q=QI.test(r);
 for(k=0;k<SR.length;k++){var x=SR[k];if(!x[1].test(r))continue;if(x[2]===2&&(q||r.split(' ').length>9))continue;
  var key=x[0];if(key==='how'&&g)key='greethow';if(key==='greethow')return {key:key,tw:tw};if(key==='fine'&&/\b(e tu|e voce|and you|contigo|consigo|a isabel|o senhor|a senhora)\b/.test(r))key='fine2';return {key:key}}
 return g?{key:'greet',rest:r,tw:tw}:null}
function salW(tw){var T={m:['Bom dia','Good morning'],a:['Boa tarde','Good afternoon'],e:['Boa noite','Good evening']}[tw];return T?T[en()?1:0]:sal()}
function stGo(d){if(!d.go)return '';if(en()){var pt=null;for(var k in STX.pt)if(STX.en[k]===d){pt=STX.pt[k];break}var gp=pt&&pt.go;return gp==='wa'?waBtn(''):goBtn(gp,d.go)}return d.go==='wa'?waBtn(''):goBtn(d.go)}
function starters(){var c=ctx();if(c.i&&byId[c.i+'_time'])return [c.i+'_time',c.i+'_inc','g_pedir'];return ['g_serv','g_prazos','g_preco']}
function related(e){var ids=e.r.length?e.r.slice():KB.filter(function(x){return x.t===e.t&&x.show&&x.id!==e.id}).map(function(x){return x.id});
 if(/^[a-z]\d_/.test(e.id)){var b=e.id.split('_')[0];ids=[b+'_time',b+'_inc',b+'_def'].filter(function(x){return x!==e.id&&byId[x]})}
 return ids.filter(function(id){return byId[id]&&id!==e.id}).slice(0,2)}
function goBtn(go,lbl){if(!go)return '';var ext=/^http/.test(go[0]),wa=/wa\.me/.test(go[0]);return '<a class="act'+(wa?' wa':'')+'" href="'+go[0]+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+(wa?IC.wa:'')+esc(lbl||go[1])+(wa?'':IC.go)+'</a>'}
function lx(e){return en()&&e.en?e.en:e}
function lq(e){return lx(e).q}
function ansText(e){var x=lx(e);return String(typeof x.a==='function'?x.a():x.a).split('\n')}
/* conteúdo de cada mensagem: só a última resposta mostra sugestões */
function body(m,i,last){
 var p=[],x='';
 if(m.k==='g'){p=[u('g1'),u('g2')];if(last)x='<p class="sl">'+esc(u('quick'))+'</p>'+chips(starters())}
 else if(m.k==='st'){var d=STX[en()?'en':'pt'][m.key]||STX.pt[m.key],dp=STX.pt[m.key];p=d.p.map(function(t){return t.replace('{sal}',salW(m.tw))});x=stGo(d);if(last&&dp.c!==false)x+='<p class="sl">'+esc(u('quick'))+'</p>'+chips(dp.c||starters())}
 else if(m.k==='ui'){p=[u(m.key)];if(m.key==='enNote')x=waBtn('');else if(m.key==='hello'&&last)x=chips(starters())}
 else if(m.k==='kb'){var e=byId[m.id];p=ansText(e);x=goBtn(e.go,en()&&e.en?e.en.go:'');
  if(m.fb===1)x+='<p class="src">'+esc(u('thx'))+'</p>';
  else if(m.fb===-1)x+='<p class="src">'+esc(u('sorry'))+'</p>'+waBtn(lq(e));
  else x+='<div class="fb"><span>'+esc(u('useful'))+'</span><button type="button" data-fb="1" data-i="'+i+'" aria-label="'+esc(u('yes'))+'">'+IC.up+'</button><button type="button" class="dn" data-fb="-1" data-i="'+i+'" aria-label="'+esc(u('no'))+'">'+IC.up+'</button></div>';
  if(last){var r=related(e);if(r.length)x+='<p class="sl">'+esc(u('also'))+'</p>'+chips(r)}}
 else if(m.k==='w'){var wb=wbody(m,i,last);p=wb.p;x=wb.x}
 else if(m.k==='oc'){var K=window.KCALC,c=K&&K.calc(m.ids),E=en();if(!c){p=[u('fallback')];x=waBtn(m.q)}else{
  p=[E?'Based on our price list, the reference for what you asked is:':'Com base na nossa tabela de preços, a referência para o que pediu é:'].concat(c.L.map(function(z){return '• '+z.n+': '+(z.pk?'':(E?'from ':'desde '))+K.kz(z.p)}));
  p.push((E?'Reference total: ':'Total de referência: ')+(c.from?(E?'from ':'a partir de '):'')+K.kz(c.tot)+'.');
  p.push((E?'Staged payment (usual terms): ':'Pagamento faseado (condições habituais): ')+c.pl.map(function(q){return q[0].charAt(0).toLowerCase()+q[0].slice(1)+', '+Math.round(q[1]*100)+'% ('+K.kz(c.tot*q[1])+')'}).join('; ')+'.');
  p.push(E?'The final price is fixed in a written proposal, with scope and timeline. VAT at the legal rate is added where applicable.':'O preço final fica fechado numa proposta escrita, com âmbito e prazo. Ao preço acresce IVA à taxa legal, quando aplicável.');
  x='<a class="act" href="'+K.link(m.ids)+'">'+esc(E?'Open in the calculator':'Abrir na calculadora')+IC.go+'</a>'+waBtn(m.q)}}
 else if(m.k==='alts'){p=[u('unsure')];x=chips(m.ids)+waBtn(m.q)}
 else if(m.k==='fb'){p=[u('fallback')];x=waBtn(m.q)+'<br><button type="button" class="lnk" data-tab="faq">'+esc(u('seeFaq'))+'</button>'}
 return {p:p,x:x}}
function mh(m,i){var prev=S.m[i-1],g=!prev||prev.r!==m.r;
 if(m.r==='u')return '<div class="m u'+(g?' g':'')+'"><div class="mw">'+(g?'<span class="lb">'+esc(u('you'))+' · '+m.t+'</span>':'')+'<div class="bub">'+esc(m.txt)+'</div></div></div>';
 var lastA=true;for(var j=i+1;j<S.m.length;j++){if(S.m[j].r==='u'||S.m[j].r==='a'){lastA=false;break}}
 var c=body(m,i,lastA);
 return '<div class="m a'+(g?' g':'')+'" data-i="'+i+'"><span class="av">'+AV+'</span><div class="mw">'+(g?'<span class="lb"><b>Isabel</b> · '+m.t+'</span>':'')+'<div class="bub">'+c.p.map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'</div>'+c.x+'</div></div>'}
function draw(keep){var y=B.scrollTop;B.innerHTML='<div class="day"><span>'+esc(u('today'))+'</span></div>'+S.m.map(mh).join('');if(keep)B.scrollTop=y}
function focusLast(){var a=B.querySelectorAll('.m.g'),el=a[a.length-1];if(!el){B.scrollTop=B.scrollHeight;return}
 B.scrollTop=(el.offsetHeight>B.clientHeight-40)?el.offsetTop-12:B.scrollHeight}
function badge(){BD.setAttribute('data-n',S.unread);BD.classList.remove('on')}
function push(m){m.t=m.t||hm();S.m.push(m);save();if(m.r==='a'&&!(P.classList.contains('on')&&S.tab==='chat')){S.unread++;badge()}}
function flush(){if(!pend)return;var p=pend;pend=null;clearTimeout(p.tm);p.l.forEach(push);draw();focusLast()}
function reply(list,ms){flush();if(RM){list.forEach(push);draw();focusLast();return}
 var ty=document.createElement('div');ty.className='m a g ty';ty.innerHTML='<span class="av">'+AV+'</span><div class="mw"><span class="lb"><b>Isabel</b> '+esc(u('typing'))+'</span><div class="bub"><i></i><i></i><i></i></div></div>';
 B.appendChild(ty);B.scrollTop=B.scrollHeight;
 var len=0;list.forEach(function(m){len+=m.k==='kb'?ansText(byId[m.id]).join(' ').length:60});
 pend={l:list,tm:setTimeout(flush,ms||Math.min(1300,500+len*2))}}
/* ---------- Isabel Saber: cultura geral, contexto da conversa e aprendizagem ----------
   1) Perguntas sobre a KONEKTOS: motor interno (KB + base aprovada isabel-kb.json).
   2) Outras perguntas: serviço próprio /api/isabel (Cloudflare) que consulta a Wikipédia e guarda a resposta.
   3) Cada pergunta é registada de forma anónima para a equipa rever e alargar a base aprovada. */
var API='/api/isabel',apiSt=document.querySelector('meta[name="kx-noapi"]')?-1:0;/* 0 por saber, 1 disponível, -1 indisponível */
var SVC2=['#digital','Ver os serviços'],SVC2E=['#digital','See the services'];
var WK={pt:{
 nf:['Procurei em fontes fiáveis, mas não encontrei uma resposta segura para isso. Prefiro não arriscar.'],
 na:['Neste momento não consigo consultar fontes externas para confirmar essa resposta, e prefiro não arriscar.'],
 nfB:'Se quiser, a nossa equipa responde-lhe pelo WhatsApp. E se a dúvida for sobre um projeto digital, estou aqui para ajudar.',
 more:'Com certeza. Um pouco mais sobre o tema:',
 nomore:['Sobre esse tema, já partilhei o essencial.','Quer explorar outro assunto, ou prefere ver como a KONEKTOS pode ajudar no seu projeto?'],
 math:'O resultado é {v}.',
 mathB:'Contas certas também são connosco: criamos sistemas que fazem cálculos destes automaticamente para o seu negócio.',
 sens:['Esse é um tema que não abordo aqui.','Posso ajudar com outro assunto, ou mostrar-lhe o que a KONEKTOS faz.'],
 care:['Lamento que esteja a passar por um momento tão difícil. Não tem de enfrentar isto sem apoio.','Fale já com alguém de confiança ou procure ajuda profissional. Se estiver em perigo imediato, contacte os serviços de emergência.'],
 opin:['Em temas de política e de religião mantenho-me neutra: cada pessoa merece formar a sua própria opinião.','Se quiser, posso ajudar com outra dúvida ou com o seu projeto digital.'],
 med:['Não posso dar conselhos de saúde: para isso, o melhor é falar com um médico ou um farmacêutico.','Se precisar de informação sobre outro tema, ou de ajuda com um projeto digital, estou aqui.'],
 b:{tech:'A tecnologia é precisamente o nosso trabalho: na KONEKTOS criamos websites, aplicações e plataformas digitais à medida. Se tiver uma ideia, ajudamos a pô-la a funcionar.',
  biz:'Se tem um negócio, uma presença digital profissional pode trazer-lhe mais clientes. A KONEKTOS cria websites, lojas online e sistemas de gestão à medida.',
  edu:'Aprender também passa pelo digital: a KONEKTOS desenvolve plataformas e aplicações que ajudam escolas e formadores a chegar a mais pessoas.',
  ang:'E já que falamos de Angola: a KONEKTOS é uma empresa angolana que cria soluções digitais pensadas para a nossa realidade.',
  d:['Espero ter ajudado! Quando quiser, conto-lhe como a KONEKTOS pode levar a sua ideia para o digital, com websites, aplicações e plataformas feitos à medida.',
   'Gostei da conversa! E se um dia precisar de um site ou de uma aplicação, a nossa equipa está pronta para ajudar.',
   'Fico contente por ajudar. Aproveito para lembrar que pode pedir à KONEKTOS uma proposta para o seu projeto digital.']}},
en:{
 nf:['I searched reliable sources but could not find a trustworthy answer to that. I would rather not guess.'],
 na:['Right now I cannot check external sources to confirm that answer, and I would rather not guess.'],
 nfB:'If you like, our team can answer you on WhatsApp. And if your question is about a digital project, I am here to help.',
 more:'Of course. A little more on the subject:',
 nomore:['I have already shared the essentials on that subject.','Would you like to explore another topic, or see how KONEKTOS can help with your project?'],
 math:'The result is {v}.',
 mathB:'Getting the numbers right is our thing too: we build systems that do calculations like this automatically for your business.',
 sens:['That is a topic I do not discuss here.','I can help with something else, or show you what KONEKTOS does.'],
 care:['I am sorry you are going through such a hard time. You do not have to face this without support.','Please talk to someone you trust now, or seek professional help. If you are in immediate danger, contact the emergency services.'],
 opin:['On politics and religion I stay neutral: everyone deserves to form their own opinion.','If you like, I can help with another question or with your digital project.'],
 med:['I cannot give health advice: for that, it is best to talk to a doctor or a pharmacist.','If you need information on another topic, or help with a digital project, I am here.'],
 b:{tech:'Technology is exactly what we do: at KONEKTOS we build custom websites, apps and digital platforms. If you have an idea, we can help you make it work.',
  biz:'If you run a business, a professional digital presence can bring you more customers. KONEKTOS builds custom websites, online stores and management systems.',
  edu:'Learning goes digital too: KONEKTOS develops platforms and apps that help schools and trainers reach more people.',
  ang:'And speaking of Angola: KONEKTOS is an Angolan company that builds digital solutions designed for our reality.',
  d:['I hope that helped! Whenever you like, I can tell you how KONEKTOS can take your idea digital, with custom websites, apps and platforms.',
   'I enjoyed our chat! And if you ever need a website or an app, our team is ready to help.',
   'Happy to help. Just a reminder that you can ask KONEKTOS for a proposal for your digital project.']}}};
function wk(k){return (en()?WK.en:WK.pt)[k]}
/* temas: cuidado, sensíveis, opinião, saúde, tempo real */
var GCARE=/\b(suicid\w*|me matar|matar me|tirar a (minha )?vida|acabar com a minha vida|nao quero (mais )?viver|quero morrer|automutila\w*|auto mutila\w*|kill myself|end my life|self harm|want to die)\b/,
 GSENS=/\b(sexo|sexual|porn\w*|nudes?|xxx|cocaina|heroina|liamba|crack|metanfetamina|como (fazer|fabricar|construir) (uma |um )?(bomba|arma|explosivo)|como (hackear|piratear|invadir) |roubar|assassinar|sex|porn|cocaine|heroin|how to (make|build) a (bomb|weapon|gun)|how to hack)\b/,
 GOPIN=/\b(em quem (devo )?votar|melhor partido|pior partido|qual (e )?a (melhor|verdadeira) religiao|who should i vote|best (political )?party|best religion|true religion)\b/,
 GMED=/\b(que (remedio|medicamento|comprimido) (devo|posso)|(devo|posso) tomar (o |a |um |uma )?(remedio|medicamento|comprimido|paracetamol|ibuprofeno|antibiotico)|dose de|dosagem|estou doente|tenho (febre|dor|dores|tosse)|what medicine|should i take|dosage|i have (a )?(fever|pain|cough))\b/,
 LIVE=/\b(hoje|amanha|ontem|esta semana|neste momento|ultimas? noticias?|noticias? de hoje|cambio|cotacao|taxa de cambio|preco do (dolar|euro|petroleo|bitcoin|ouro)|quanto (esta|ta) o (dolar|euro|kwanza)|quem ganhou|placar|previsao do tempo|vai chover|today|tomorrow|yesterday|this week|latest news|exchange rate|who won|weather forecast|will it rain)\b/,
 OURSA=/\b(konektos|isabel|avi|vida em angola|voces|vcs|vosso|vossa|vossos|vossas|equipa|whatsapp|contactos?|orcamentos?|you guys|your (company|team|services?|prices?|work))\b/,
 OURSV=/\b(servico\w*|precos?|prazos?|websites?|site|sites|aplicac\w*|app|apps|loja\w* online|plataforma\w*|sistema\w* de (gestao|faturac\w*|vendas)|manutenc\w*|dominios?|hospedagem|portfolio|services?|prices?|pricing|quotes?|apps?|platforms?|maintenance|hosting|online stores?)\b/,
 OURSI=/\b(quero|queria|preciso|precisava|gostaria|pretendo|quanto custa\w*|custo\w*|fazem|criam|desenvolvem|contratar|encomendar|pedir|i want|i need|would like|how much|do you (make|build|do|create)|can you (make|build|create))\b/;
function ours(n,raw){return OURSA.test(n)||(OURSV.test(n)&&OURSI.test(n))||/\bVIDA\b/.test(raw||'')}
function guard(n){if(GCARE.test(n))return 'care';if(GSENS.test(n))return 'sens';if(GOPIN.test(n))return 'opin';if(GMED.test(n))return 'med';return ''}
/* assunto da pergunta: tira as fórmulas de pergunta e fica com o tema */
var QP=[/^(?:diga|diz|conte|conta|fale|fala|explique|explica|ensine|ensina)(?:-?me)?\s+(?:um pouco\s+)?(?:o que (?:é|e|são|sao)\s+|sobre\s+|acerca d[eoa]s?\s+|d[eoa]s?\s+)?/i,
 /^(?:você|voce|tu)?\s*(?:sabe|sabes|conhece|conheces)\s+(?:o que (?:é|e|são|sao)\s+|quem (?:é|e|foi)\s+|falar sobre\s+|sobre\s+)?/i,
 /^o que (?:é|e|são|sao|significa|quer dizer|era|foi)\s+/i,/^(?:o )?que é que (?:é|e)\s+/i,/^que é\s+/i,
 /^quem (?:é|e|foi|são|sao|era)\s+/i,/^quem\s+(?=\S+ou\b|\S+eu\b)/i,
 /^(?:onde|aonde) (?:fica|ficam|é|e|está|esta|estão|estao)\s+/i,
 /^(?:quando|em que ano) (?:foi|é|e|nasceu|morreu|começou|comecou|aconteceu|terminou)\s+/i,
 /^(?:qual|quais) (?:é|e|são|sao|foi|era|eram)\s+/i,
 /^(?:como funcionam?|para que serve|pra que serve|para que servem)\s+/i,
 /^what(?:'s|’s| is| are| was| were| does)\s+/i,/^who(?:'s|’s| is| was| were| are)\s+/i,/^where(?:'s|’s| is| are| was)\s+/i,/^when (?:was|did|is|were)\s+/i,
 /^(?:tell me|talk)(?: a bit| more)? about\s+/i,/^(?:explain|define|describe)\s+/i,/^how do(?:es)?\s+/i,/^do you know\s+(?:about\s+|what\s+|who\s+)?/i];
function defQ(text){var t=String(text).trim().replace(/^isabel[,!:]?\s+/i,'').replace(/^(?:olá|ola|oi|hello|hi)[,!]?\s+/i,'');for(var i=0;i<QP.length;i++)if(QP[i].test(t))return true;return false}
/* a base interna só fica com a pergunta se tratar do mesmo conceito; senão, a pergunta é de cultura geral */
function weak(r,text){if(!r.best||r.best.s>=1.5||r.best.e.x)return false;var n=norm(text);if(ours(n,text)||!defQ(text))return false;
 var E=en(),q=E?tokE(text):toks(text),e=r.best.e,et=(E&&e.en?e.en.qt:e.qt)||[];if(!q.length||!et.length)return false;
 var inE=q.filter(function(t){return et.indexOf(t)>-1}).length,allQ=et.every(function(t){return q.indexOf(t)>-1});
 return !(allQ||(inE===q.length&&q.length/et.length>=.5))}
function subj(text){var t=String(text).trim().replace(/^isabel[,!:]?\s+/i,'').replace(/^(?:olá|ola|oi|hello|hi)[,!]?\s+/i,'').replace(/[?!.…]+$/,'').trim();
 for(var i=0;i<QP.length;i++){var y=t.replace(QP[i],'');if(y!==t){t=y;break}}
 t=t.replace(/^(?:o|a|os|as|um|uma|uns|umas|the|an|a)\s+/i,'').replace(/\s+(?:por favor|please|isabel)$/i,'').replace(/[?!.…]+$/,'').trim();
 var w=norm(t).split(' ').filter(function(x){return x.length>1});
 if(!w.length||w.length>8||t.length>90||!/[a-zà-ú]/i.test(t))return '';return t}
/* contas simples, sem eval */
function calc(text){var lg=en()?'en':'pt',t=String(text).toLowerCase().trim().replace(/^isabel[,!:]?\s+/,'');
 t=t.replace(/^(?:quanto (?:é|e|dá|da|são|sao|fica)|calcul[ae]|qual (?:é|e) o resultado de|how much is|what is|what's|calculate)\s+/,'').replace(/[?=!\s.]+$/,'');
 var pc=t.match(/^(\d+(?:[.,]\d+)?)\s*%\s*(?:de|of)\s*(\d+(?:[.,]\d+)?)$/);
 if(lg==='pt')t=t.replace(/(\d)\.(?=\d{3}(?:\D|$))/g,'$1').replace(/,/g,'.');else t=t.replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1');
 if(pc){var a=+pc[1].replace(',','.'),b=+pc[2].replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');return fmtN(a*b/100)}
 t=t.replace(/×/g,'*').replace(/(\d)\s*x\s*(?=\d)/g,'$1*').replace(/÷/g,'/').replace(/\s+/g,'');
 if(!/^[\d.+\-*/()^]+$/.test(t)||!/\d[+\-*/^][\d(.-]/.test(t)||t.length>60)return '';
 var i=0;function num(){var m=t.slice(i).match(/^\d+(?:\.\d+)?|^\.\d+/);if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])}
 function fac(){if(t[i]==='-'){i++;return -fac()}if(t[i]==='+'){i++;return fac()}if(t[i]==='('){i++;var v=add();if(t[i]!==')')throw 0;i++;return v}return num()}
 function pw(){var b=fac();if(t[i]==='^'){i++;var e=pw();return Math.pow(b,e)}return b}
 function mul(){var v=pw();while(t[i]==='*'||t[i]==='/'){var o=t[i++],r=pw();if(o==='/'){if(r===0)throw 0;v/=r}else v*=r}return v}
 function add(){var v=mul();while(t[i]==='+'||t[i]==='-'){var o=t[i++],r=mul();v=o==='+'?v+r:v-r}return v}
 try{var v=add();if(i!==t.length||!isFinite(v)||Math.abs(v)>1e15)return '';return fmtN(v)}catch(e){return ''}}
function fmtN(v){if(!isFinite(v))return '';try{return v.toLocaleString(en()?'en-GB':'pt-PT',{maximumFractionDigits:6})}catch(e){return String(Math.round(v*1e6)/1e6)}}
function cat(s){var n=norm(s);
 if(/\b(tecnolog\w*|software|internet|inteligencia artificial|computador\w*|program\w*|digital|robo\w*|robot\w*|redes? socia\w*|telemove\w*|smartphone\w*|cloud|nuvem|ciberseg\w*|blockchain|algoritm\w*|technolog\w*|computer\w*|artificial intelligence|coding|website|aplicac\w*|informatic\w*|engenharia de software)\b/.test(n))return 'tech';
 if(/\b(empres\w*|negoci\w*|econom\w*|marketing|vend\w*|comerci\w*|empreend\w*|startup\w*|mercado\w*|financ\w*|business\w*|company|companies|sales|entrepreneur\w*|industria\w*)\b/.test(n))return 'biz';
 if(/\b(escola\w*|universidad\w*|curso\w*|ensino|educac\w*|aprend\w*|estud\w*|matematic\w*|ciencia\w*|fisica|quimica|school\w*|universit\w*|education|learn\w*|science\w*|math\w*)\b/.test(n))return 'edu';
 if(/\b(angola\w*|luanda|benguela|huambo|lobito|cabinda|kwanza|kuanza|lubango|malanje|namibe|huila|uige|bie|moxico|cunene|lunda\w*|bengo|kimbundu|umbundu|semba|kizomba|kuduro)\b/.test(n))return 'ang';
 return ''}
function bridge(c,bi){var b=wk('b');if(c&&b[c])return b[c];return b.d[(bi|0)%b.d.length]}
/* pedidos à rede */
function tmo(p,ms){return new Promise(function(res,rej){var h=setTimeout(function(){rej(0)},ms);p.then(function(v){clearTimeout(h);res(v)},function(e){clearTimeout(h);rej(e)})})}
function jget(url,ctl){return tmo(fetch(url,{signal:ctl?ctl.signal:undefined,credentials:'same-origin',headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw r.status;var ct=r.headers.get('content-type')||'';if(ct.indexOf('json')<0)throw 'nj';return r.json()}),7000)}
function probe(){return jget(API+'/ping').then(function(d){apiSt=d&&d.ok?1:-1},function(){apiSt=-1})}
function clip(s,n){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'…':s}
function pick(d){if(!d||d.ok!==true||typeof d.t!=='string'||!Array.isArray(d.x))return null;var x=d.x.filter(function(s){return typeof s==='string'&&s.trim()}).slice(0,6).map(function(s){return clip(s,360)});return x.length?{t:clip(d.t,120),x:x}:null}
/* sem o serviço próprio (site estático, por exemplo GitHub Pages): a Isabel consulta a Wikipédia diretamente, com as mesmas regras de qualidade, e guarda as respostas 30 dias neste navegador */
var WSTOP={};'a o os as um uma uns umas de do da dos das em no na nos nas por para com sem e ou que qual quais quem como onde quando the an of in on at for to and or is are was what who where when how'.split(' ').forEach(function(w){WSTOP[w]=1});
function wwords(s){return norm(s).split(' ').filter(function(w){return w.length>2&&!WSTOP[w]}).map(function(w){return w.slice(0,5)})}
function wcov(q,text){var a=[],seen={};wwords(q).forEach(function(w){if(!seen[w]){seen[w]=1;a.push(w)}});a=a.slice(0,6);if(!a.length)return 0;var t=' '+norm(text).split(' ').map(function(w){return w.slice(0,5)}).join(' ')+' ';return a.filter(function(w){return t.indexOf(' '+w+' ')>=0}).length/a.length}
function wtidy(text){var t=String(text||'').replace(/\s*\[\d+\]/g,''),prev;do{prev=t;t=t.replace(/\s*\([^()]*\)/g,'')}while(t!==prev);
 return t.replace(/\s*[()]/g,'').replace(/\.{3}|…/g,'… ').replace(/\.\s*,/g,',').replace(/\s+([,.;:!?…])/g,'$1').replace(/([,;:])(?=\S)/g,'$1 ').replace(/(\d), (?=\d)/g,'$1,').replace(/\s+/g,' ').trim()}
function wsent(text){var t=wtidy(text),raw=t.match(/(?:[^.!?]|[.!?](?![\s"'»”’]|$))+(?:[.!?]+["'»”’]*|$)/g)||[],out=[];
 raw.forEach(function(p){p=p.trim().replace(/^[,;:…\s]+/,'');if(!p)return;if(out.length&&(p.length<25||/\b(?:Sr|Sra|Dr|Dra|S|St|Mr|Mrs|Prof|n\.º|a\.C|d\.C)\.$/.test(out[out.length-1])))out[out.length-1]+=' '+p;else out.push(p)});
 return out.filter(function(x){return x.length>15}).slice(0,6).map(function(x){return x.length>360?x.slice(0,359).replace(/\s+\S*$/,'')+'…':x})}
function wfetch(url,ctl){return tmo(fetch(url,{signal:ctl?ctl.signal:undefined,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Accept':'application/json'}}).then(function(r){if(r.status===404)return null;if(!r.ok)throw r.status;return r.json()}),7000)}
function wget2(k){try{var c=JSON.parse(localStorage.getItem('kx-wk')||'{}'),e=c[k];if(e&&Date.now()-e.d<2592e6)return e.a}catch(e){}return null}
function wput(k,a){try{var c=JSON.parse(localStorage.getItem('kx-wk')||'{}'),ks=Object.keys(c);c[k]={a:a,d:Date.now()};if(ks.length>80){ks.sort(function(x,y){return c[x].d-c[y].d});delete c[ks[0]]}localStorage.setItem('kx-wk',JSON.stringify(c))}catch(e){}}
function wlook(q,lang,ctl){q=String(q).trim().slice(0,90);var nq=norm(q);if(!nq||nq.split(' ').length>8)return Promise.resolve(null);
 var ck=lang+':'+nq,hit=wget2(ck);if(hit)return Promise.resolve(hit);
 var h='https://'+lang+'.wikipedia.org',need=wwords(q).length>=4?.75:1;
 return wfetch(h+'/w/api.php?action=query&list=search&format=json&utf8=1&origin=*&srlimit=4&srprop=&srsearch='+encodeURIComponent(q),ctl).then(function(s){
  var list=((s&&s.query&&s.query.search)||[]).map(function(x){return x.title}).slice(0,3),i=0;
  function next(){if(i>=list.length)return null;var title=list[i++];
   return wfetch(h+'/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_'))+'?redirect=true',ctl).then(function(d){
    if(!d||d.type!=='standard'||!d.extract||wcov(q,(d.title||title)+' '+d.extract)<need)return next();
    var x=wsent(d.extract);if(!x.length)return next();var a={ok:true,t:String(d.title||title).slice(0,120),x:x};wput(ck,a);return a},function(){return next()})}
  return next()})}
/* conversa em curso: resposta a aguardar, cache da sessão */
var WC={},wt=null;
function wstop(){if(wt){if(wt.c)try{wt.c.abort()}catch(e){}if(wt.el&&wt.el.parentNode)wt.el.parentNode.removeChild(wt.el);clearTimeout(wt.h);wt=null}}
function typing(){var ty=document.createElement('div');ty.className='m a g ty';ty.innerHTML='<span class="av">'+AV+'</span><div class="mw"><span class="lb"><b>Isabel</b> '+esc(u('typing'))+'</span><div class="bub"><i></i><i></i><i></i></div></div>';B.appendChild(ty);B.scrollTop=B.scrollHeight;return ty}
function wmsg(a,text,t,lg){if(a==='na'||!a)return {r:'a',k:'w',s:a==='na'?'na':'nf',c:cat(text),q:text};
 var x=a.x,first=[x[0]];if(x[1]&&(x[0].length+x[1].length)<=440)first.push(x[1]);
 return {r:'a',k:'w',s:'web',lg:lg,tt:a.t,tx:first,mr:x.slice(first.length,first.length+4),c:cat(text+' '+a.t+' '+x.join(' ')),bi:S.m.filter(function(m){return m.k==='w'}).length,q:text,ck:norm(t)}}
function web(t,text,pre){var lg=en()?'en':'pt',ck=lg+':'+norm(t),tok={},t0=Date.now();
 flush();wstop();pre.forEach(push);if(pre.length)draw();
 function fin(a){if(wt!==tok)return;wstop();var m=wmsg(a,text,t,lg);note(m.s,text,m.tt||'',m.ck||'');push(m);draw();focusLast()}
 if(WC[ck]){tok.el=typing();wt=tok;tok.h=setTimeout(function(){fin(WC[ck])},Math.min(1300,500+WC[ck].x[0].length*2));return}
 tok.c=('AbortController' in window)?new AbortController():null;tok.el=typing();wt=tok;
 function direct(){return wlook(t,lg,tok.c).then(function(d){if(wt!==tok)return 'x';var a=pick(d);if(a)WC[ck]=a;return a},function(){return wt!==tok?'x':'na'})}
 (apiSt<0?direct():jget(API+'/ask?lang='+lg+'&q='+encodeURIComponent(t),tok.c).then(function(d){apiSt=1;var a=pick(d);if(a)WC[ck]=a;return a},function(e){if(wt!==tok)return 'x';if(e==='nj'||e===404||e===405){apiSt=apiSt===1?1:-1;if(apiSt<0)return direct()}return 'na'}))
  .then(function(a){if(a==='x')return;var wait=Math.max(0,650-(Date.now()-t0));tok.h=setTimeout(function(){fin(a)},wait)})}
/* "fale mais": continua o último tema da conversa */
var MORE=/^((fale|fala|conte|conta|diga|diz|explique|explica)( me)? mais( sobre (isso|isto|o tema|ele|ela))?|mais (detalhes|informac\w*|sobre isso)|quero saber mais|continua|continue|tell me more|more( details| info\w*)?|go on|keep going)$/;
function more(n){if(!MORE.test(n))return null;for(var j=S.m.length-1;j>=0;j--){var m=S.m[j];if(m.r!=='a')continue;if(m.k==='w'&&m.s==='web'){
  if(!m.mr||!m.mr.length)return {r:'a',k:'w',s:'nomore',c:m.c};var tx=[m.mr[0]];if(m.mr[1]&&(m.mr[0].length+m.mr[1].length)<=440)tx.push(m.mr[1]);
  return {r:'a',k:'w',s:'web',more:1,lg:m.lg,tt:m.tt,tx:tx,mr:m.mr.slice(tx.length),c:m.c,bi:m.bi,q:m.q,ck:m.ck}}if(m.k!=='st')break}return {r:'a',k:'w',s:'nomore',c:''}}
/* decisão: tema geral, contas, temas sensíveis ou tempo real */
function general(text,r,pre){var n=norm(text);
 var g=guard(n);if(g){note(g,text);reply(pre.concat([{r:'a',k:'w',s:g,q:text}]));return true}
 var v=calc(text);if(v){note('math',text);reply(pre.concat([{r:'a',k:'w',s:'math',v:v,q:text}]));return true}
 if(ours(n,text))return false;
 if(LIVE.test(n)){note('live',text);reply(pre.concat([{r:'a',k:'st',key:'off'}]));return true}
 if(r.top&&r.top.s>=.42)return false;
 var t=subj(text);if(!t)return false;
 web(t,text,pre);return true}
/* aprendizagem: registo anónimo das perguntas (só quando o serviço existe) */
var LQ=[],lastMiss=null,shT=0;
function scrub(s){return String(s).replace(/[^\s@]+@[^\s@]+/g,'[email]').replace(/https?:\/\/\S+/gi,'[link]').replace(/\+?\d[\d\s.\-]{6,}\d/g,'[número]').slice(0,200)}
function note(o,text,id,ck){var now=Date.now(),ev={o:o,q:scrub(text),lg:en()?'en':'pt'};if(id)ev.id=String(id).slice(0,120);if(ck)ev.k=String(ck).slice(0,90);
 if(o==='kb'&&lastMiss&&now-lastMiss.t<120000)ev.pq=lastMiss.q;
 lastMiss=(o==='miss'||o==='alts'||o==='nf'||o==='na')?{q:ev.q,t:now}:null;
 LQ.push(ev);if(LQ.length>40)LQ.shift();clearTimeout(shT);shT=setTimeout(send,4000)}
function send(){if(!LQ.length||apiSt<0)return;if(apiSt===0){probe().then(function(){if(apiSt<0)LQ=[];else send()});return}
 var b=JSON.stringify({e:LQ.splice(0,20)});
 try{if(navigator.sendBeacon&&navigator.sendBeacon(API+'/log',new Blob([b],{type:'application/json'})))return}catch(e){}
 try{fetch(API+'/log',{method:'POST',headers:{'Content-Type':'application/json'},body:b,keepalive:true,credentials:'same-origin'}).catch(function(){})}catch(e){}}
addEventListener('pagehide',send);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')send()});
/* base aprovada pela equipa (isabel-kb.json): perguntas novas que a Isabel aprende para todos os visitantes */
var XK=[],TIDS={};TOPICS.forEach(function(t){TIDS[t.id]=1});
function okGo(g){return Array.isArray(g)&&typeof g[0]==='string'&&/^#[a-z0-9-]{1,40}$/.test(g[0])&&typeof g[1]==='string'?[g[0],clip(g[1],40)]:null}
function xsv(v){return Array.isArray(v)?v.filter(function(x){return typeof x==='string'}).slice(0,20).map(function(x){return clip(x,160)}):[]}
function addX(o){if(!o||typeof o.id!=='string'||!/^x_[a-z0-9_]{1,40}$/.test(o.id)||byId[o.id]||typeof o.q!=='string'||typeof o.a!=='string')return;
 var e={id:o.id,t:TIDS[o.t]?o.t:'ped',q:clip(o.q,160),a:String(o.a).slice(0,1500),v:xsv(o.v),k:typeof o.k==='string'?o.k.slice(0,300):'',r:[],show:o.show===true,go:okGo(o.go),c:'',x:1};
 e.nq=norm(e.q);e.vt=[toks(e.q)].concat(e.v.map(function(y){return toks(y)}));e.all={};e.vt.forEach(function(a){a.forEach(function(t){e.all[t]=1})});toks(e.k).forEach(function(t){e.all[t]=1});
 var oe=o.en;if(oe&&typeof oe.q==='string'&&typeof oe.a==='string'){var x={q:clip(oe.q,160),a:String(oe.a).slice(0,1500),v:xsv(oe.v),k:typeof oe.k==='string'?oe.k.slice(0,300):'',go:okGo(oe.go)};
  x.nq=norm(x.q);x.vt=[tokE(x.q)].concat(x.v.map(function(y){return tokE(y)}));x.all={};x.vt.forEach(function(a){a.forEach(function(t){x.all[t]=1})});tokE(x.k).forEach(function(t){x.all[t]=1});x.e=e;e.en=x}
 if(e.go&&e.en&&e.en.go)e.en.go=e.en.go[1];else if(e.en)e.en.go='';
 KB.push(e);byId[e.id]=e;XK.push(e)}
function loadX(){try{fetch('/isabel-kb.json',{credentials:'same-origin',cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d&&Array.isArray(d.entries))d.entries.slice(0,500).forEach(addX)}).catch(function(){})}catch(e){}}
function matchX(text){var E=en(),n=norm(text),q=E?tokE(text):toks(text),b=null;if(!q.length)return null;
 XK.forEach(function(e){var x=E&&e.en?e.en:e,s=0;if(x.nq===n||x.v.some(function(y){return norm(y)===n}))s=1.5;
  else x.vt.forEach(function(a){if(!a.length)return;var h=0;a.forEach(function(t){if(q.indexOf(t)>-1)h++});s=Math.max(s,h/Math.max(a.length,q.length))});
  if(s>=.6&&(!b||s>b.s))b={e:e,s:s}});return b}
function best(text){var r=matchAny(text),x=matchX(text);if(x&&(!r.best||x.s>r.best.s))return {best:x,alts:r.alts,top:x,q:r.q};return r}
/* mensagem de cada tipo */
function wbody(m,i,last){var p=[],x='',E=en(),G=E?SVC2E:SVC2;
 if(m.s==='web'){p=(m.more?[wk('more')]:[]).concat(m.tx);if(!m.more||last)p.push(bridge(m.c,m.bi));x=goBtn(G);
  if(m.fb===1)x+='<p class="src">'+esc(u('thx'))+'</p>';else if(m.fb===-1)x+='<p class="src">'+esc(u('sorry'))+'</p>'+waBtn(m.q);
  else x+='<div class="fb"><span>'+esc(u('useful'))+'</span><button type="button" data-fb="1" data-i="'+i+'" aria-label="'+esc(u('yes'))+'">'+IC.up+'</button><button type="button" class="dn" data-fb="-1" data-i="'+i+'" aria-label="'+esc(u('no'))+'">'+IC.up+'</button></div>';
  if(last)x+='<p class="sl">'+esc(u('quick'))+'</p>'+chips(starters())}
 else if(m.s==='nf'||m.s==='na'){p=wk(m.s).concat([wk('nfB')]);x=waBtn(m.q);if(last)x+='<p class="sl">'+esc(u('quick'))+'</p>'+chips(starters())}
 else if(m.s==='math'){p=[wk('math').replace('{v}',m.v),wk('mathB')];x=goBtn(G)}
 else if(m.s==='nomore'){p=wk('nomore').slice();x=goBtn(G);if(last)x+='<p class="sl">'+esc(u('quick'))+'</p>'+chips(starters())}
 else if(m.s==='care'){p=wk('care').slice()}
 else{p=(wk(m.s)||wk('sens')).slice();if(m.s!=='med')x=goBtn(G)}
 return {p:p,x:x}}
function ask(text,id){text=String(text).trim();if(!text)return;wstop();tab('chat');flush();push({r:'u',txt:text});draw();B.scrollTop=B.scrollHeight;
 if(id&&byId[id]){note('kb',text,id);reply([{r:'a',k:'kb',id:id}]);return}
 var n=norm(text);
 var oc=window.KCALC&&window.KCALC.match(text);if(oc){note('calc',text,oc.join('.'));reply([{r:'a',k:'oc',ids:oc,q:text}]);return}
 var mo=more(n);if(mo){note('more',text,mo.tt||'',mo.ck||'');reply([mo]);return}
 var st=small(n);
 if(st&&st.rest){var rr=best(st.rest),hi=[{r:'a',k:'st',key:'hi2'}];
  if(rr.best&&weak(rr,st.rest)&&general(st.rest,{alts:[],top:null},hi))return;
  if(rr.best){note('kb',text,rr.best.e.id);reply(hi.concat([{r:'a',k:'kb',id:rr.best.e.id}]));return}
  if(general(st.rest,rr,hi))return;
  if(rr.alts.length){note('alts',text);reply(hi.concat([{r:'a',k:'alts',ids:rr.alts.map(function(x){return x.e.id}),q:text}]));return}
  if(QI.test(st.rest)||st.rest.split(' ').length>3){note('miss',text);reply(hi.concat([{r:'a',k:'fb',q:text}]));return}
  reply([{r:'a',k:'st',key:'greet',tw:st.tw}]);return}
 if(st){reply([{r:'a',k:'st',key:st.key,tw:st.tw}]);return}
 var r=best(text);
 if(r.best&&weak(r,text)&&general(text,{alts:[],top:null},[]))return;
 if(r.best){note('kb',text,r.best.e.id);reply([{r:'a',k:'kb',id:r.best.e.id}]);return}
 if(general(text,r,[]))return;
 if(r.alts.length){note('alts',text);reply([{r:'a',k:'alts',ids:r.alts.map(function(x){return x.e.id}),q:text}]);return}
 note('miss',text);reply([{r:'a',k:'fb',q:text}])}
function greet(){push({r:'a',k:'g'});draw();B.scrollTop=0}
/* separadores */
function home(){var c=ctx(),h='<div class="ih0">'+IC.inf+'<h3>'+esc(sal()+'! '+u('hi'))+'</h3><p>'+esc(u('thanks'))+'</p></div><div class="hcards">';
 h+='<button type="button" class="hc row" data-tab="chat"><span class="r"><b>'+esc(S.m.length?u('cont'):u('send'))+'</b><span>'+esc(u('sendS'))+'</span></span><span class="go">'+IC.go+'</span></button>';
 if(c.i&&byId[c.i+'_time'])h+='<button type="button" class="hc row" data-q="'+c.i+'_time"><span class="r"><b>'+esc(u('ctxT').replace('{n}',tt(c.n)))+'</b><span>'+esc(u('ctxS'))+'</span></span><span class="go">'+IC.go+'</span></button>';
 h+='<div class="hc"><b>'+esc(u('help'))+'</b><label class="hs">'+IC.srch+'<input id="hsq" type="search" autocomplete="off" aria-label="'+esc(u('faqPh'))+'" placeholder="'+esc(u('faqPh'))+'"></label></div>';
 h+='<div class="hc hl"><h4>'+esc(u('quick'))+'</h4><a href="#digital">'+esc(u('q1'))+IC.go+'</a><button type="button" data-q="g_prazos">'+esc(u('q2'))+IC.go+'</button><a href="'+waHref('')+'" target="_blank" rel="noopener noreferrer">'+esc(u('q3'))+IC.go+'</a><a href="#contacto">'+esc(u('q4'))+IC.go+'</a></div></div>';
 HS.innerHTML=h}
function faq(q){var nq=norm(q||''),qt=nq?(en()?tokE(q):toks(q)):[],h='',any=false;
 TOPICS.forEach(function(t){var l=KB.filter(function(e){if(e.t!==t.id||!e.show)return false;if(!nq)return true;
   var x=lx(e);return x.nq.indexOf(nq)>-1||(qt.length&&qt.every(function(k){return x.all[k]}))});
  if(!l.length)return;any=true;h+='<h4>'+esc(tt(t.t))+'</h4>'+l.map(function(e){return '<details><summary>'+esc(lq(e))+'</summary><div class="fa">'+ansText(e).map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'<button type="button" class="lnk" data-ask="'+e.id+'">'+esc(u('askChat'))+'</button></div></details>'}).join('')});
 FL.innerHTML=any?h:'<p class="no">'+esc(u('noRes'))+'</p>'+waBtn(q)}
function tab(t){S.tab=t;['home','chat','faq'].forEach(function(x){$('v-'+x).classList.toggle('on',x===t)});
 P.querySelectorAll('[data-tab]').forEach(function(b){if(b.getAttribute('role')==='tab')b.setAttribute('aria-selected',b.getAttribute('data-tab')===t?'true':'false')});
 if(t==='home')home();
 if(t==='faq'){if(!FL.innerHTML)faq(FS.value)}
 if(t==='chat'){S.unread=0;badge();if(!S.m.length&&!pend){draw();greet()}else if(!pend){draw();B.scrollTop=B.scrollHeight}if(window.innerWidth>600)setTimeout(function(){Q.focus()},30)}}
function labels(){$('iast').textContent=u('status');L.setAttribute('aria-label',P.classList.contains('on')?u('close'):u('open'));
 $('iars').setAttribute('aria-label',u('new'));$('iars').title=u('new');$('iax').setAttribute('aria-label',u('min'));$('iax').title=u('min');
 Q.placeholder=u('ph');Q.setAttribute('aria-label',u('inL'));SD.setAttribute('aria-label',u('sendL'));$('iatx').setAttribute('aria-label',u('close2'));
 $('fqt').textContent=u('faqT');FS.placeholder=u('faqPh');FS.setAttribute('aria-label',u('faqPh'));
 P.querySelectorAll('.itabs [data-tab]').forEach(function(b){b.querySelector('span').textContent=u(b.getAttribute('data-tab'))});
 $('iatt').textContent=TE.dataset.off?u('offer').replace('{n}',tt(TE.dataset.offn||'')):sal()+'! '+u('tease')}
function hideTease(keep){TE.classList.remove('on');if(keep)TE.dataset.x='1'}
function tease(){if(P.classList.contains('on')||TE.dataset.x)return;labels();TE.classList.add('on');if(innerWidth<1280){clearTimeout(TE._t);TE._t=setTimeout(function(){TE.classList.remove('on')},9000)}if(!S.unread){S.unread=1;badge()}}
function open(t){hideTease(true);P.classList.add('on');L.classList.add('op');L.setAttribute('aria-expanded','true');C.classList.add('hid');labels();tab(t||S.tab||'home')}
function close(quiet){flush();P.classList.remove('on');L.classList.remove('op');L.setAttribute('aria-expanded','false');C.classList.remove('hid');labels();if(!quiet)L.focus()}
function sendQ(){var v=Q.value;Q.value='';SD.disabled=true;ask(v)}
L.addEventListener('click',function(){if(P.classList.contains('on'))close();else open('chat')});
TE.addEventListener('click',function(e){if(e.target.closest('#iatx')){hideTease(true);delete TE.dataset.off;S.unread=0;badge()}else{var o=TE.dataset.off;delete TE.dataset.off;open('chat');if(o&&byId[o+'_def'])reply([{r:'a',k:'kb',id:o+'_def'}])}});
/* oferta única por sessão: ao fim de ~40 s numa página de serviço, a Isabel oferece um resumo (sem insistir) */
var OFT=0;function offerChk(){clearTimeout(OFT);var c=ctx();if(TE.dataset.off&&c.i!==TE.dataset.off){TE.classList.remove('on');delete TE.dataset.off}
 if(c.v!=='servico'||!c.i||!byId[c.i+'_def'])return;try{if(sessionStorage.getItem('isaOffer'))return}catch(e){}
 OFT=setTimeout(function(){var d=ctx();if(d.i!==c.i||P.classList.contains('on')||S.m.some(function(m){return m.r==='u'}))return;try{sessionStorage.setItem('isaOffer','1')}catch(e){}
  TE.dataset.off=c.i;TE.dataset.offn=c.n||'';labels();TE.classList.add('on');if(!S.unread){S.unread=1;badge()}},window.KOFFER_MS||40000)}

$('iax').addEventListener('click',close);
$('iars').addEventListener('click',function(){wstop();flush();S.m=[];save();FS.value='';FL.innerHTML='';tab('chat')});
SD.addEventListener('click',sendQ);Q.addEventListener('input',function(){SD.disabled=!Q.value.trim()});
Q.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(Q.value.trim())sendQ()}});
FS.addEventListener('input',function(){faq(FS.value)});
P.addEventListener('keydown',function(e){if(e.target.id==='hsq'&&e.key==='Enter'){e.preventDefault();FS.value=e.target.value;faq(FS.value);tab('faq')}});
P.addEventListener('input',function(e){if(e.target.id==='hsq'&&e.target.value.trim().length>2){FS.value=e.target.value;faq(FS.value);tab('faq');FS.focus();var v=FS.value;FS.value='';FS.value=v}});
P.addEventListener('click',function(e){
 var t=e.target.closest('[data-tab]');if(t){tab(t.getAttribute('data-tab'));return}
 var q=e.target.closest('[data-q]');if(q){var en_=byId[q.getAttribute('data-q')];if(en_)ask(lq(en_),en_.id);return}
 var k=e.target.closest('[data-ask]');if(k){var e2=byId[k.getAttribute('data-ask')];if(e2)ask(lq(e2),e2.id);return}
 var f=e.target.closest('[data-fb]');if(f){var m=S.m[+f.getAttribute('data-i')];if(m){m.fb=+f.getAttribute('data-fb');save();draw(true);note('fb',m.k==='w'?(m.q||''):(byId[m.id]?lq(byId[m.id]):''),m.k==='w'?(m.tt||''):(m.id||''),m.k==='w'?(m.ck||''):'');LQ[LQ.length-1].v=m.fb}return}
 var a=e.target.closest('a[data-h],a[href^="#"]');if(a)close()});
/* fecha sozinha quando o visitante clica ou passa o foco para fora da conversa (ex.: para preencher o formulário) */
function outside(t){return t&&t.closest&&!t.closest('#ia,#ial')}
document.addEventListener('pointerdown',function(e){if(P.classList.contains('on')&&outside(e.target))close(true)},true);
document.addEventListener('focusin',function(e){if(P.classList.contains('on')&&outside(e.target))close(true)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&P.classList.contains('on'))close()});
addEventListener('kxlang',function(){labels();if(P.classList.contains('on')){if(S.tab==='home')home();if(S.tab==='chat'&&!pend)draw(true)}if(FL.innerHTML)faq(FS.value)});
labels();badge();setTimeout(tease,700);setTimeout(loadX,1200);
addEventListener('hashchange',offerChk);setTimeout(offerChk,0);
function faqFor(id){var tp=TOPIC_OF[id]||'ped',l=[id+'_price'];
 KB.forEach(function(e){if(e.t===tp&&e.show&&!/^[a-z]\d_/.test(e.id)&&l.length<5)l.push(e.id)});
 l=l.concat(id.charAt(0)==='r'?['r_quando','r_apoio']:['g_garantia','g_supo']);
 var seen={};return l.filter(function(x){if(seen[x]||!byId[x])return false;seen[x]=1;return true}).map(function(x){var e=byId[x];
  return '<details><summary>'+esc(lq(e))+'</summary><div class="fa">'+ansText(e).map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</div></details>'}).join('')}
window.__isabelM=function(t){return matchAny(t)};window.__isabel={addX:addX,subj:subj,calc:calc,cat:cat,guard:guard,best:best,kb:KB,src:SRC,topics:TOPICS,match:match,ask:ask,open:open,close:close,state:S,faqFor:faqFor};if(window.KFILL)window.KFILL();
})();
