import type { PortfolioImage, Publication, ProjectSection } from '../types/portfolio'

// Arquivos são ordenados pelo número do slide no nome: sdg-01-01.webp, sdg-01-02.jpg etc.
const imageFiles = import.meta.glob<string>('../assets/portfolio/**/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' })
const videoFiles = import.meta.glob<string>('../assets/portfolio/card-generator/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' })

function publication(id: string, client: string, platform: Publication['platform'], url: string, order: number): Publication {
  const expression = new RegExp(`/${id.toLowerCase()}-(\\d+)\\.(webp|jpe?g|png)$`, 'i')
  const images: PortfolioImage[] = Object.entries(imageFiles)
    .map(([path, src]) => ({ match: path.match(expression), src }))
    .filter((item): item is { match: RegExpMatchArray; src: string } => item.match !== null)
    .sort((a, b) => Number(a.match[1]) - Number(b.match[1]))
    .map(({ src }, index) => ({ src, alt: `${client}, publicação ${id}, imagem ${index + 1}` }))
  return { id, client, platform, url, order, images }
}

const sdgLinks = [
  'https://www.instagram.com/p/DZ5H1R3kaHi/',
  'https://www.instagram.com/p/DXcDo3ViRcf/',
  'https://www.instagram.com/p/DZSUHG5xxHq/',
  'https://www.instagram.com/p/DX-Rvm-kVbz/',
  'https://www.linkedin.com/posts/sindigas_propostas-de-venda-fracionada-ou-abastecimento-activity-7446928419960995841-8Gwg',
  'https://www.linkedin.com/posts/sindigas_poucas-cadeias-alcan%C3%A7am-territ%C3%B3rios-t%C3%A3o-diversos-activity-7470121349882204161-7JqH',
  'https://www.linkedin.com/posts/sindigas_construir-uma-infraestrutura-energ%C3%A9tica-leva-activity-7487903465487400963-odGp',
  'https://www.linkedin.com/posts/sindigas_o-brasil-%C3%A9-o-6%C2%BA-maior-mercado-residencial-activity-7498832883399413760-XGwG',
  'https://www.linkedin.com/posts/sindigas_um-botij%C3%A3o-pode-permanecer-em-circula%C3%A7%C3%A3o-activity-7505660212792668160-grWZ',
  'https://www.linkedin.com/posts/sindigas_algumas-decis%C3%B5es-de-investimento-s%C3%B3-fazem-activity-7513636980006703104-VyBd',
  'https://www.linkedin.com/posts/sindigas_antes-de-chegar-%C3%A0-cozinha-o-botij%C3%A3o-passa-activity-7516899578303082496-DeVB',
  'https://www.linkedin.com/posts/sindigas_todo-botij%C3%A3o-de-g%C3%A1s-tem-uma-marca-gravada-activity-7525956032456499201-FjMV',
]
const bioLinks = ['DclfQy2gDui', 'Db31391FBGn', 'DcgvnAygH9Z', 'DcuOQhjAq60', 'DcOfcmMgQkU', 'DbqJKPag-Ml', 'Db0SBDlFBxM']
export const sections: ProjectSection[] = [
  { id: 'sindigas', number: '01', title: 'Sindigás', subtitle: 'Comunicação institucional e design editorial', description: 'Seleção de trabalhos desenvolvidos para a comunicação digital do Sindigás, explorando diferentes abordagens visuais para temas institucionais, técnicos e regulatórios do setor de GLP.', roles: 'Direção de arte · Design gráfico · Comunicação institucional', publications: sdgLinks.map((url, i) => publication(`SDG-${String(i + 1).padStart(2, '0')}`, 'Sindigás', i < 4 ? 'Instagram' : 'LinkedIn', url, i + 1)) },
  { id: 'biodiesel', number: '02', title: 'Biodiesel', subtitle: 'Design e comunicação digital', description: 'Desenvolvimento de materiais visuais para a comunicação digital do setor de biodiesel, com foco na apresentação de informações institucionais, sustentabilidade, energia e relevância do setor produtivo.', roles: 'Design gráfico · Comunicação digital · Direção de arte', publications: bioLinks.map((code, i) => publication(`BIO-${String(i + 1).padStart(2, '0')}`, 'Biodiesel', 'Instagram', `https://www.instagram.com/p/${code}/`, i + 1)) },
]

// Preencha somente com endereços reais; campos vazios não são exibidos.
export const contact = { linkedin: '', email: '' }
export const cardGenerator = {
  links: { tool: 'https://wcgen.pages.dev/', demo: '', source: '' },
  challenge: 'A produção recorrente de materiais de comunicação pode envolver etapas manuais e repetitivas de composição visual. O projeto surgiu como uma oportunidade de simplificar esse processo.',
  solution: 'Desenvolvimento de uma ferramenta web voltada à geração de cards para WhatsApp, conectando design de interface e automação da produção de materiais visuais.',
  roles: ['Concepção da solução', 'Design da interface', 'Desenvolvimento web', 'Automação da composição visual'],
  screenshots: Object.entries(imageFiles).filter(([path]) => path.includes('/card-generator/')).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([, src], i) => ({ src, alt: `Card Generator, captura de tela ${i + 1}` })),
  videos: Object.entries(videoFiles).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([, src]) => src),
}
