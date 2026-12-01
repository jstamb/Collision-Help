import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import { Link } from '@/i18n/navigation'
import { Camera, Calculator, Car, ArrowRight } from 'lucide-react'
import { localeUrl } from '@/lib/seo'

interface ToolsPageProps {
  params: Promise<{ locale: string }>
}

const copy = {
  en: {
    crumb: 'Tools',
    title: 'Free car accident tools',
    description: 'Estimate repair damage, compare a total-loss offer, or review a settlement range. These tools are educational. They do not replace an adjuster, a shop, or a lawyer.',
    open: 'Open tool',
    cards: {
      analyzer: 'Upload crash photos and get a plain-language read on the visible damage.',
      totalLoss: 'Compare an insurer’s actual-cash-value offer with the numbers on the valuation report.',
      settlement: 'See how medical bills, lost wages, and fault can change an injury claim range.',
    },
  },
  es: {
    crumb: 'Herramientas',
    title: 'Herramientas gratis para accidentes de auto',
    description: 'Estime el daño, compare una oferta de pérdida total o revise un rango de compensación. Estas herramientas son educativas. No reemplazan a un ajustador, un taller ni un abogado.',
    open: 'Abrir herramienta',
    cards: {
      analyzer: 'Suba fotos del choque y obtenga una lectura clara del daño visible.',
      totalLoss: 'Compare la oferta de valor real del asegurador con las cifras del informe de valuación.',
      settlement: 'Vea cómo las facturas médicas, el salario perdido y la culpa cambian un rango de reclamación.',
    },
  },
} as const

export async function generateMetadata({ params }: ToolsPageProps): Promise<Metadata> {
  const { locale } = await params
  const text = locale === 'es' ? copy.es : copy.en
  const canonical = localeUrl(locale, '/tools')

  return {
    title: text.title,
    description: text.description,
    alternates: {
      canonical,
      languages: {
        en: localeUrl('en', '/tools'),
        es: localeUrl('es', '/tools'),
        'x-default': localeUrl('en', '/tools'),
      },
    },
    openGraph: {
      title: text.title,
      description: text.description,
      url: canonical,
      type: 'website',
    },
  }
}

export default async function ToolsPage({ params }: ToolsPageProps) {
  const { locale } = await params
  const text = locale === 'es' ? copy.es : copy.en
  const tTools = await getTranslations('tools')

  const cards = [
    {
      href: '/ai-damage-analyzer',
      icon: Camera,
      title: tTools('aiDamageAnalyzer'),
      description: text.cards.analyzer,
    },
    {
      href: '/tools/total-loss-calculator',
      icon: Car,
      title: tTools('totalLossCalculator'),
      description: text.cards.totalLoss,
    },
    {
      href: '/tools/settlement-calculator',
      icon: Calculator,
      title: tTools('settlementCalculator'),
      description: text.cards.settlement,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: text.crumb }]} />
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-3">{text.title}</h1>
        <p className="text-lg text-slate-600 mb-8 max-w-3xl">{text.description}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-brand-400 hover:shadow-sm transition-shadow"
            >
              <card.icon className="w-6 h-6 text-brand-600 mb-3" />
              <h2 className="text-lg font-semibold text-slate-900 mb-2">{card.title}</h2>
              <p className="text-sm text-slate-600 mb-4">{card.description}</p>
              <span className="inline-flex items-center text-sm font-medium text-brand-700">
                {text.open}
                <ArrowRight className="w-4 h-4 ml-1" />
              </span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
