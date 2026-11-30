export interface PortfolioImage { src: string; alt: string }
export interface Publication {
  id: string
  client: string
  platform: 'Instagram' | 'LinkedIn'
  url: string
  title?: string
  description?: string
  images: PortfolioImage[]
  order: number
}
export interface ProjectSection {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  roles: string
  publications: Publication[]
}
