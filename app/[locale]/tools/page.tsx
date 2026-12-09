import React from 'react'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import CTABanner from '@/components/shared/CTABanner'
import { Calculator, Car, Camera, ArrowRight, Wrench } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { localeAlternates, localeUrl } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'toolsHub' })
  const title = t('metaTitle')
  const description = t('metaDescription')

  return {
    title,
    description,
    openGraph: {
      title: `${title} | Collision Help`,
      description,
      url: localeUrl(locale, '/tools'),
      type: 'website',
      siteName: 'Collision Help',
    },
    alternates: localeAlternates(locale, '/tools'),
  }
}

export default async function ToolsHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await getTranslations('toolsHub')
  const tNav = await getTranslations('nav')
  const tTools = await getTranslations('tools')

  const tools = [
    {
      name: tTools('totalLossCalculator'),
      description: t('totalLossDesc'),
      href: '/tools/total-loss-calculator',
      icon: Car,
    },
    {
      name: tTools('settlementCalculator'),
      description: t('settlementDesc'),
      href: '/tools/settlement-calculator',
      icon: Calculator,
    },
    {
      name: tTools('aiDamageAnalyzer'),
      description: t('analyzerDesc'),
      href: '/ai-damage-analyzer',
      icon: Camera,
    },
  ]

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('title'),
    description: t('description'),
    url: localeUrl(locale, '/tools'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: tools.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: tool.name,
        url: localeUrl(locale, tool.href),
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Header />
      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-b from-white to-slate-50 pt-24 pb-16">
          <div className="container mx-auto px-4">
            <Breadcrumbs items={[{ label: tNav('tools') }]} />

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Wrench className="w-4 h-4" />
                {t('badge')}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                {t('title')}
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                {t('description')}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6">
              {tools.map((tool) => {
                const Icon = tool.icon
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-brand-300 hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                        <Icon className="w-6 h-6 text-brand-600" />
                      </div>
                      <h2 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-brand-700 transition-colors">
                        {tool.name}
                      </h2>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {tool.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:gap-2 transition-all">
                      {t('openTool')}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        <CTABanner
          title={t('guidesTitle')}
          description={t('guidesDescription')}
          primaryAction={{ label: t('browseGuides'), href: '/guides' }}
        />
      </main>
      <Footer />
    </>
  )
}
