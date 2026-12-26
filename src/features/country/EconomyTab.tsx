import type { CountryDetail } from '../../api/types'
import { formatDate, formatValue } from '../../lib/format'
import { groupSeries, latestPoint, worldBankUrl } from './logic'
import { Chart, Empty, SourceLine } from './ui'

export function Economy({ detail }: { detail: CountryDetail }) {
  const groups = groupSeries(detail.indicators)
  return (
    <>
      {!groups.length && <Empty title="Aucune série disponible">La Banque mondiale n’a rien renvoyé.</Empty>}
      {groups.map(([group, series]) => (
        <section key={group}>
          <h3>{group}</h3>
          <div className="cty-cards">
            {series.map((item) => {
              const point = latestPoint(item)
              if (!point) return null
              return (
                <article className="cty-card" key={item.id}>
                  <h4>{item.label}</h4>
                  <p className="cty-value">
                    {formatValue(point.value, item.format)} <small>en {point.year}</small>
                  </p>
                  <Chart
                    label={`${item.label}, évolution`}
                    data={[...item.points].sort((a, b) => a.year - b.year)}
                    lines={[{ key: 'value', name: item.label, color: 'var(--accent)' }]}
                    format={item.format}
                    height={130}
                  />
                  <SourceLine href={worldBankUrl(detail, item.id)} name="Banque mondiale" />
                </article>
              )
            })}
          </div>
        </section>
      ))}
      {!!detail.currencyRates?.length && (
        <section>
          <h3>Taux de change</h3>
          {detail.currencyRates.map((rate) => (
            <div key={rate.code}>
              <p className="cty-value">
                1 € = {new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4 }).format(rate.perEuro)} {rate.code}
              </p>
              <SourceLine href={rate.url} name="Taux de référence" date={formatDate(rate.date)} />
            </div>
          ))}
        </section>
      )}
    </>
  )
}
