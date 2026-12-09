import type { Metadata } from 'next'
import { localeAlternates, localeUrl } from '@/lib/seo'

const baseMetadata: Metadata = {
  title: 'Is My Car Totaled? | Free Total Loss Calculator by State (2026)',
  description: 'Free total loss calculator — instantly check if your car is totaled using your state\'s threshold. Calculates actual cash value, salvage value, and estimated insurance payout for 2026.',
  keywords: 'is my car totaled calculator, total loss calculator, totaled car value calculator, car total loss value calculator, total loss threshold, total loss formula calculator, stolen car insurance payout calculator, actual cash value calculator',
  openGraph: {
    title: 'Total Loss Calculator | Is My Car Totaled? Free Estimator (2026)',
    description: 'Free total loss calculator — find out if your car is totaled and estimate your insurance payout. Uses state-specific thresholds.',
    type: 'website',
    siteName: 'Collision Help',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Total Loss Calculator | Is My Car Totaled? (2026)',
    description: 'Find out if your car is totaled and estimate your insurance payout with our free calculator.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // SEO Utils test #6: English-only title/description override. /es gets localized Spanish metadata.
  const localeOverrides: Metadata = locale === 'en'
    ? {
        title: { absolute: 'Totaled Car Value & Payout Calculator: Is My Car Totaled?' },
        description: "Check if your car is totaled under your state's total loss threshold, then estimate your payout from its actual cash value (ACV) minus your deductible.",
      }
    : locale === 'es'
      ? {
          title: '¿Es Pérdida Total Mi Auto? | Calculadora Gratis por Estado (2026)',
          description: 'Calculadora gratuita de pérdida total — verifica al instante si tu auto es pérdida total según el umbral de tu estado. Calcula valor real (ACV), salvamento y pago estimado.',
          keywords: 'calculadora pérdida total, es pérdida total mi auto, valor real en efectivo, umbral de pérdida total por estado, pago seguro auto',
          openGraph: {
            title: 'Calculadora de Pérdida Total | ¿Es Pérdida Total Mi Auto? (2026)',
            description: 'Verifica al instante si tu auto es pérdida total y estima el pago del seguro según las reglas de tu estado.',
            type: 'website',
            siteName: 'Collision Help',
          },
          twitter: {
            card: 'summary_large_image',
            title: 'Calculadora de Pérdida Total | ¿Es Pérdida Total Mi Auto? (2026)',
            description: 'Descubre si tu auto es pérdida total y calcula el pago estimado de tu seguro.',
          },
        }
      : {}
  return {
    ...baseMetadata,
    ...localeOverrides,
    openGraph: {
      ...(localeOverrides.openGraph ?? baseMetadata.openGraph),
      url: localeUrl(locale, '/tools/total-loss-calculator'),
    },
    alternates: localeAlternates(locale, '/tools/total-loss-calculator'),
  }
}

export default function TotalLossCalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
