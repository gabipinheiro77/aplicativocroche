import { ReactNode } from 'react';

interface ModuleContent {
  id: number;
  title: string;
  content: ReactNode;
  buttonLabel?: string;
  buttonHref?: string;
}

export const moduleContents: ModuleContent[] = [
  {
    id: 9,
    title: '200 Receitas de Bolsas',
    content: (
      <div className="space-y-4">
        <div className="bg-pink-500/20 border border-pink-500/30 rounded-lg p-4">
          <p className="text-gray-300 mb-4">Acesse nossa coleção completa com 200 receitas de bolsas de crochê! Todos os modelos, tamanhos e níveis de dificuldade em um único lugar.</p>
          <a
            href="https://drive.google.com/drive/u/1/folders/125wQ29NdfIbN6y0rAMv4LUT1uyY0SJ86"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-3 rounded-xl transition-all text-center"
          >
            ACESSAR AS 200 RECEITAS
          </a>
        </div>
      </div>
    ),
  },
  {
    id: 10,
    title: 'Como Lavar Suas Bolsas',
    content: (
      <div className="space-y-4">
        <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4 mb-4">
          <h3 className="text-white font-bold mb-2">Como Lavar Suas Bolsas de Crochê do Jeito Certo</h3>
          <p className="text-gray-300 text-sm">Aprenda os segredos para manter suas peças sempre lindas e rigorosas com este guia completo e prático</p>
        </div>

        <div className="bg-blue-500/10 rounded-lg p-4">
          <h4 className="text-blue-400 font-bold mb-3 flex items-center gap-2">Por que este guia e essencial?</h4>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-xl">🎨</span>
              <div>
                <p className="text-white font-bold">Preserve sua arte</p>
                <p className="text-gray-400 text-sm">Bolsas bem cuidadas duram anos e mantêm a beleza original do seu trabalho artesanal.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xl">🛡️</span>
              <div>
                <p className="text-white font-bold">Evite danos</p>
                <p className="text-gray-400 text-sm">Técnicas erradas podem deformar, desbotar ou danificar permanentemente suas peças de crochê.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xl">💰</span>
              <div>
                <p className="text-white font-bold">Economize dinheiro</p>
                <p className="text-gray-400 text-sm">Cuidados corretos aumentam a vida útil e evitam substituições frequentes.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-500/10 rounded-lg p-4">
          <h4 className="text-amber-400 font-bold mb-3">Preparando para a Lavagem</h4>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Identifique o tipo de fio – algodão, barbante ou sintético. Cada material tem cuidados e temperatura específicos.</li>
            <li>• Teste a cor – molhe um cantinho discreto para verificar se a tinta solta.</li>
            <li>• Separe os materiais – balde, sabão neutro, toalha macia e água adequada.</li>
          </ul>
        </div>

        <div className="bg-green-500/10 rounded-lg p-4">
          <h4 className="text-green-400 font-bold mb-3">Materiais Necessarios</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <p><strong>Balde ou bacia:</strong> Grande o suficiente para a bolsa ficar submersa</p>
            <p><strong>Sabão neutro:</strong> Sem cloro ou alvejante</p>
            <p><strong>Toalha macia:</strong> Para retirar o excesso de água sem deformar</p>
          </div>
        </div>

        <div className="bg-teal-500/10 rounded-lg p-4">
          <h4 className="text-teal-400 font-bold mb-3">Manual Passo a Passo da Lavagem</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex gap-3">
              <span className="text-white font-bold">1</span>
              <p>Prepare uma água: fria ou morna, nunca quente.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-white font-bold">2</span>
              <p>Adicione o sabão: dissolva antes de colocar no saco.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-white font-bold">3</span>
              <p>Lave com cuidado: esfregue suavemente, sem torcer.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-white font-bold">4</span>
              <p>Enxague bem: troque a água até retirar todo o sabão.</p>
            </div>
          </div>
        </div>

        <div className="bg-orange-500/10 rounded-lg p-4">
          <h4 className="text-orange-400 font-bold mb-3">Como Secar Corretamente</h4>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Retire o excesso: pressione suavemente com toalhas.</li>
            <li>• Posição na sombra: superfície plana, nunca no sol.</li>
            <li>• Mantenha a forma: ajuste o formato original enquanto estiver seco.</li>
          </ul>
        </div>

        <div className="bg-cyan-500/10 rounded-lg p-4">
          <h4 className="text-cyan-400 font-bold mb-3">Cuidados Extras para Durabilidade</h4>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Passar ferro com cuidado: temperatura baixa, pano úmido e teste em pequena área.</li>
            <li>• Armazenamento correto: em local arejado e seco, longe da umidade.</li>
            <li>• Proteção extra: utilize saquinhos de TNT para evitar poeira e mofo.</li>
          </ul>
        </div>

        <div className="bg-red-500/10 rounded-lg p-4">
          <h4 className="text-red-400 font-bold mb-3">5 erros que voce deve evitar</h4>
          <ul className="text-gray-300 text-sm space-y-1">
            <li>• Lavar na máquina</li>
            <li>• Usar produtos granel</li>
            <li>• Torcer a peça</li>
            <li>• Pendurar</li>
            <li>• Secar no sol direto</li>
          </ul>
        </div>

        <div className="bg-emerald-500/10 rounded-lg p-4">
          <h4 className="text-emerald-400 font-bold mb-3">Lista de verificacao de cuidados</h4>
          <div className="space-y-3 text-sm text-gray-300">
            <div>
              <p className="text-white font-bold mb-2">Antes da lavagem:</p>
              <ul className="space-y-1">
                <li>• Identifiquei o tipo de fio</li>
                <li>• Testei se a cor solta</li>
                <li>• Separei materiais</li>
                <li>• Preparei água na temperatura certa</li>
              </ul>
            </div>
            <div>
              <p className="text-white font-bold mb-2">Durante e depois:</p>
              <ul className="space-y-1">
                <li>• Lavei sem torcer</li>
                <li>• Enxaguei completamente</li>
                <li>• Sequei à sombra em superfície plana</li>
                <li>• Guardei em local arejado</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 11,
    title: 'Como Vender Suas Bolsas',
    content: (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-pink-500/20 to-blue-500/20 border border-pink-500/30 rounded-lg p-4 mb-4">
          <div className="flex gap-2 mb-2">
            <span className="text-2xl">💼</span>
            <div>
              <h3 className="text-white font-bold">Como Vender Suas Bolsas de Croche e Aumentar suas Vendas</h3>
            </div>
          </div>
          <p className="text-gray-300 text-sm">Transforme sua paixao pelo croche em um negocio prospero com estrategias praticas e modernas para artesas brasileiras.</p>
        </div>

        <div className="bg-red-500/10 border-l-4 border-red-500 rounded-lg p-4">
          <h4 className="text-red-400 font-bold mb-3 flex items-center gap-2">Por Que Muitas Artesas Nao Conseguem Vender?</h4>
          <div className="space-y-3">
            <div className="flex gap-3">
              <span className="text-xl">📋</span>
              <div>
                <p className="text-white font-bold text-sm">Falta de estrategia</p>
                <p className="text-gray-400 text-xs">Fazem pecas lindas, mas nao sabem como apresentar ao publico certo.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xl">💰</span>
              <div>
                <p className="text-white font-bold text-sm">Medo de precificar</p>
                <p className="text-gray-400 text-xs">Cobram muito pouco por nao valorizar o trabalho artesanal.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-white font-bold text-sm">Ausencia online</p>
                <p className="text-gray-400 text-xs">Nao aproveitem as oportunidades das redes sociais para divulgar.</p>
              </div>
            </div>
          </div>
          <div className="mt-3 p-3 bg-pink-500/10 rounded">
            <p className="text-gray-300 text-xs">Vender e uma habilidade que se aprende! Este guia vai te ensinar estrategias simples e eficazes para transformar seu talento em renda.</p>
          </div>
        </div>

        <div className="bg-green-500/10 rounded-lg p-4">
          <h4 className="text-green-400 font-bold mb-3">Conhecendo Seu Publico-Alvo</h4>
          <div className="space-y-3">
            <div>
              <p className="text-white font-bold text-sm mb-2">Quem compra Bolsas de Croche?</p>
              <div className="space-y-2 text-sm">
                <p className="text-gray-300">Mulheres modernas (25-45 anos) que valorizam pecas unicas</p>
                <p className="text-gray-300">Maes conscientes que conhecem produtos artesanais</p>
                <p className="text-gray-300">Jovens estilosas em busca de acessorios exclusivos</p>
                <p className="text-gray-300">Profissionais liberais que apreciam qualidade e originalidade</p>
              </div>
            </div>
            <div className="bg-pink-500/20 rounded p-3 mt-3">
              <p className="text-white font-bold text-sm mb-2">Sua Persona Ideal</p>
              <p className="text-gray-300 text-xs mb-2">Ana, 32 anos, advogada</p>
              <ul className="text-gray-300 text-xs space-y-1">
                <li>• Valoriza produtos unicos e sustentaveis</li>
                <li>• Usa redes sociais ativamente</li>
                <li>• Prefira comprar diretamente da artesa</li>
                <li>• Orcamento entre R$ 80-200 para bolsas especiais</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-blue-500/10 rounded-lg p-4">
          <h4 className="text-blue-400 font-bold mb-3">Onde Vender Suas Bolsas</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-blue-500/20 rounded p-3">
              <p className="text-white font-bold text-sm mb-2">Vendas Presenciais</p>
              <ul className="text-gray-300 text-xs space-y-1">
                <li>• Feiras de artesanato locais</li>
                <li>• Lojas parceiras na sua regiao</li>
                <li>• Indicacao boca a boca</li>
                <li>• Eventos e bazares</li>
              </ul>
              <p className="text-green-400 text-xs mt-2">Vantagem: Cliente ve e toca o produto</p>
            </div>
            <div className="bg-teal-500/20 rounded p-3">
              <p className="text-white font-bold text-sm mb-2">Vendas Online</p>
              <ul className="text-gray-300 text-xs space-y-1">
                <li>• Instagram e Facebook</li>
                <li>• WhatsApp Business</li>
                <li>• Shopee e Mercado Livre</li>
                <li>• Especialista em Elo7</li>
              </ul>
              <p className="text-green-400 text-xs mt-2">Vantagem: Alcance nacional e 24h</p>
            </div>
          </div>
        </div>

        <div className="bg-cyan-500/10 rounded-lg p-4">
          <h4 className="text-cyan-400 font-bold mb-3">Dominando as Redes Sociais</h4>
          <div className="space-y-3 text-sm">
            <div className="flex gap-2">
              <span className="text-white font-bold">01</span>
              <div>
                <p className="text-white font-bold text-xs">Fotos Irresistiveis</p>
                <p className="text-gray-400 text-xs">Use luz natural, fundos limpos e diferentes angulos. Mostre a bolsa sendo usada por pessoas reais.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-white font-bold">02</span>
              <div>
                <p className="text-white font-bold text-xs">Conteudo Variado</p>
                <p className="text-gray-400 text-xs">Alterna entre: processo de criacao, produtos finais, clientes satisfeitos e dicas de uso.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-white font-bold">03</span>
              <div>
                <p className="text-white font-bold text-xs">Legendas Conectivas</p>
                <p className="text-gray-400 text-xs">Conte a historia da peca, faca perguntas, use emojis e inclua call to action claro.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-white font-bold">04</span>
              <div>
                <p className="text-white font-bold text-xs">Hashtags Estrategicas</p>
                <p className="text-gray-400 text-xs">#bolsacroche #artesanatobrasil #feitoamao #bolsaexclusiva #crochetbag #handmade</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-500/10 rounded-lg p-4">
          <h4 className="text-amber-400 font-bold mb-3">Tecnicas de Vendas Que Funcionam</h4>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-white font-bold text-xs mb-1">Resposta</p>
              <p className="text-gray-400 text-xs">Atendimento em ate 2 horas. Configure respostas automaticas no WhatsApp para fora do horario comercial.</p>
            </div>
            <div>
              <p className="text-white font-bold text-xs mb-1">Escassez Verdadeira</p>
              <p className="text-gray-400 text-xs">"Ultima peca disponivel" ou "Edicao limitada de 5 unidades" - sempre seja honesto sobre a disponibilidade.</p>
            </div>
            <div>
              <p className="text-white font-bold text-xs mb-1">Combinacoes Irresistiveis</p>
              <p className="text-gray-400 text-xs">Ofereca kit bolsa + carteira com desconto especial. Aumente o ticket medio com produtos complementares.</p>
            </div>
          </div>
        </div>

        <div className="bg-rose-500/10 rounded-lg p-4">
          <h4 className="text-rose-400 font-bold mb-3">Fidelizando Seus Clientes</h4>
          <p className="text-gray-300 text-xs font-bold mb-2">Experiencia Completa</p>
          <div className="space-y-2 text-xs">
            <div className="flex gap-2">
              <span>🎀</span>
              <div>
                <p className="text-white font-bold">Especial</p>
                <p className="text-gray-400">Utilize papel de seda, fitinhas e adesivos personalizados.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>💌</span>
              <div>
                <p className="text-white font-bold">Cartao de Agradecimento</p>
                <p className="text-gray-400">Bilhetinho manuscrito cria conexao emocional.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>📞</span>
              <div>
                <p className="text-white font-bold">Pos-venda Ativo</p>
                <p className="text-gray-400">Pergunte se chegou bem, tire foto do cliente usando.</p>
              </div>
            </div>
          </div>
          <div className="mt-3 p-2 bg-amber-500/20 rounded">
            <p className="text-white text-xs font-bold">Dica de Ouro:</p>
            <p className="text-gray-300 text-xs">Crie um grupo VIP no WhatsApp para clientes especiais. Ofereca lancamentos exclusivos e promocoes antecipadas.</p>
          </div>
        </div>

        <div className="bg-yellow-500/10 rounded-lg p-4">
          <h4 className="text-yellow-400 font-bold mb-3">Precifique com Confianca</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center bg-yellow-500/20 rounded p-2">
              <span className="text-white font-bold text-xs">3x Valor do Material</span>
              <span className="text-gray-300 text-xs">Multiplique o custo dos materiais por 3 para cobrir mao de obra e lucro</span>
            </div>
            <div className="flex justify-between items-center bg-yellow-500/20 rounded p-2">
              <span className="text-white font-bold text-xs">R$ 15 Hora de Trabalho</span>
              <span className="text-gray-300 text-xs">Valor minimo por hora trabalhada. Sua habilidade tem valor!</span>
            </div>
            <div className="flex justify-between items-center bg-yellow-500/20 rounded p-2">
              <span className="text-white font-bold text-xs">30% Margem de Lucro</span>
              <span className="text-gray-300 text-xs">Percentual minimo para reinvestir no negocio e crescer</span>
            </div>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <p className="text-white font-bold">Frases prontas para objecoes:</p>
            <p className="text-gray-300">"E caro" → "Entendo! E um investimento em uma peca unica, feita especialmente para voce."</p>
            <p className="text-gray-300">"Vou pensar" → "Perfeito! Enquanto pensa, posso separar esta peca por 24h?"</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-4">
          <h4 className="text-emerald-400 font-bold mb-3">Comunique Seu Diferencial</h4>
          <div className="space-y-2 text-sm">
            <div className="flex gap-2">
              <span>🎨</span>
              <div>
                <p className="text-white font-bold text-xs">100% Artesanal</p>
                <p className="text-gray-400 text-xs">Cada ponto feito a mao com carinho e atencao aos detalhes. Nao e produto de fabrica!</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>💎</span>
              <div>
                <p className="text-white font-bold text-xs">Peca Exciosa</p>
                <p className="text-gray-400 text-xs">Design unico que ninguem mais tera igual. Voce sera o unico com este modelo.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>🏆</span>
              <div>
                <p className="text-white font-bold text-xs">Qualidade Garantida</p>
                <p className="text-gray-400 text-xs">Materiais selecionados e acabamento profissional. Durabilidade comprovada.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>🇧🇷</span>
              <div>
                <p className="text-white font-bold text-xs">Apoio Local</p>
                <p className="text-gray-400 text-xs">Comprando comigo, voce valoriza o trabalho de uma artesa brasileira.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg p-4">
          <h4 className="text-cyan-400 font-bold mb-3">Sua Jornada de Sucesso Comeca Agora!</h4>
          <p className="text-white font-bold text-sm mb-2">Acredite no seu talento</p>
          <p className="text-gray-300 text-xs mb-3">Voce tem tudo o que precisa: habilidade, criatividade e agora as estrategias certas. Vender e uma habilidade que se desenvolve com pratica e dedicacao.</p>
          <div className="space-y-2 text-xs">
            <div className="flex gap-2">
              <span className="text-white font-bold">01</span>
              <div>
                <p className="text-white font-bold">Defina sua persona ideal</p>
                <p className="text-gray-400">Identifique quem sao seus clientes dos sonhos.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-white font-bold">02</span>
              <div>
                <p className="text-white font-bold">Escolha seus canais</p>
                <p className="text-gray-400">Comece com 1-2 plataformas e domine antes de expandir.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-white font-bold">03</span>
              <div>
                <p className="text-white font-bold">Como tecnicas</p>
                <p className="text-gray-400">Teste as estrategias apresentadas e ajuste conforme seus resultados.</p>
              </div>
            </div>
          </div>
          <div className="mt-3 p-3 bg-green-500/20 rounded">
            <p className="text-white text-xs font-bold">Lembre-se:</p>
            <p className="text-gray-300 text-xs">Cada "nao" te aproxima do proximo "sim". Sua arte merece ser valorizada e suas bolsas serao encontradas por pessoas certas. Maos a obra!</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 12,
    title: 'Lista de Fornecedores',
    content: (
      <div className="space-y-4">
        <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
          <p className="text-gray-300 mb-4">Acesse nossa lista completa de fornecedores selecionados com os melhores preços e qualidade garantida para seus materiais de crochê!</p>
          <a
            href="https://drive.google.com/drive/folders/1ohSz6kG8OkWLRUeoHCHNFahDarWoIhT1?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-xl transition-all text-center"
          >
            ACESSAR LISTA DE FORNECEDORES
          </a>
        </div>
      </div>
    ),
  },
  {
    id: 13,
    title: 'Grupo VIP WhatsApp',
    content: (
      <div className="space-y-4">
        <div className="bg-gray-800/50 rounded-lg p-4">
          <h3 className="text-white font-bold mb-2">Comunidade Exclusiva</h3>
          <p>Entre para o nosso grupo exclusivo no WhatsApp! Conecte-se com outras alunas, compartilhe suas criações, tire dúvidas e receba dicas especiais.</p>
        </div>
      </div>
    ),
    buttonLabel: 'ENTRAR NO GRUPO WHATSAPP',
    buttonHref: 'https://chat.whatsapp.com/IlSdZUTJK7AJheiXCBnovI?mode=hqrt2',
  },
];
