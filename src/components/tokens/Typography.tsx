import { useEffect, useState } from 'react'
import { FONT_FAMILIES, FONT_WEIGHTS, TEXT_STYLES } from '../../data/foundations'
import { Callout, Code, CopyButton, Meta, OriginBadge, SectionTitle, SubTitle } from '../ui/Doc'

/** Verifica se os arquivos VWHead/VWText carregaram ou se a página está na fonte substituta. */
function useBrandFontsLoaded(): boolean | null {
  const [loaded, setLoaded] = useState<boolean | null>(null)
  useEffect(() => {
    let alive = true
    Promise.all([document.fonts.load('300 16px VWHead'), document.fonts.load('400 16px VWText')])
      .then(([head, text]) => alive && setLoaded(head.length > 0 && text.length > 0))
      .catch(() => alive && setLoaded(false))
    return () => {
      alive = false
    }
  }, [])
  return loaded
}

export function Typography() {
  const brandLoaded = useBrandFontsLoaded()

  return (
    <div>
      <SectionTitle
        title="Tipografia"
        description="Duas famílias da marca: VWHead para títulos e VWText para todo o resto. O portal usa 11 tamanhos e 13 entrelinhas; agrupando o que se repete, 10 estilos cobrem todas as telas."
        meta={<Meta>2 famílias · 3 pesos · {TEXT_STYLES.length} estilos</Meta>}
      />

      {brandLoaded === false && (
        <Callout tone="warning">
          <strong>Você está vendo a fonte substituta (Inter).</strong> VWHead e VWText são proprietárias da
          Volkswagen e não vêm com o projeto. Para ver a tipografia real, coloque os arquivos <Code>.woff2</Code> em{' '}
          <Code>public/fonts/</Code> com os nomes listados em <Code>public/fonts/LEIA-ME.txt</Code>, ou instale as
          fontes no computador. Tamanhos, pesos e entrelinhas já estão corretos.
        </Callout>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {FONT_FAMILIES.map((f) => (
          <div
            key={f.family}
            className="px-6 py-6"
            style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-lg)' }}
          >
            <p className="m-0" style={{ fontFamily: f.cssVar, fontSize: 48, lineHeight: '56px', fontWeight: 300 }}>
              {f.family}
            </p>
            <p className="m-0 mt-3" style={{ fontFamily: f.cssVar, fontSize: 18, lineHeight: '26px', fontWeight: 300 }}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz 0123456789
            </p>
            <div className="mt-4 flex flex-wrap gap-5">
              {f.weights.map((w) => (
                <span key={w} style={{ fontFamily: f.cssVar, fontWeight: w, fontSize: 18 }}>
                  {FONT_WEIGHTS.find((x) => x.value === w)?.label} {w}
                </span>
              ))}
            </div>
            <p className="m-0 mt-4" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>
              {f.use}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <Code>{f.token}</Code>
              <CopyButton text={`var(${f.token})`} label="var" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4" />
      <Callout>
        Fora do sistema: <strong>Arial</strong> (DEF), <strong>-apple-system</strong> (Mercado de troca) e as cópias{' '}
        <strong>VWFS-vw-head / VWFS-vw-text</strong> (Sign&amp;Drive). Também saem os pesos 500 e 600, que o portal
        declara mas não carrega: o navegador simula o negrito e o resultado varia por sistema.
      </Callout>

      <SubTitle>Escala de estilos</SubTitle>
      <p className="-mt-2 mb-5 max-w-3xl" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        Cada estilo é um token <Code>font</Code> completo (peso, tamanho, entrelinha e família). Use{' '}
        <Code>font: var(--vwp-type-body)</Code>. A linha "Hoje no portal" mostra as combinações que cada estilo
        substitui.
      </p>

      <div className="space-y-3">
        {TEXT_STYLES.map((s) => (
          <div key={s.name} className="px-5 py-5" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="m-0 font-mono text-[13px] font-bold">{s.name}</p>
              <p className="m-0 font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                {s.family === 'head' ? 'VWHead' : 'VWText'} {s.weight} · {s.size}/{s.lineHeight} px
              </p>
              <OriginBadge origin={s.origin} />
              <span className="ml-auto">
                <CopyButton text={`font: var(${s.token});`} label="css" />
              </span>
            </div>
            <p className="m-0 overflow-hidden text-ellipsis whitespace-nowrap" style={{ font: `var(${s.token})`, color: 'var(--vwp-color-text-primary)' }}>
              {s.example}
            </p>
            <p className="m-0 mt-3 font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
              Hoje no portal: {s.found}
            </p>
          </div>
        ))}
      </div>

      <SubTitle>Regras de uso</SubTitle>
      <ul className="m-0 max-w-3xl list-disc space-y-2 pl-5" style={{ font: 'var(--vwp-type-body)' }}>
        <li>Um único estilo de título de página em todas as telas: <Code>display</Code> nas listas e <Code>heading.xl</Code> nas telas internas.</li>
        <li>Entrelinha nunca menor que 1,1 vez o tamanho da fonte nos títulos.</li>
        <li>O chip de status usa sempre VWText (<Code>body.sm</Code>), também na lista de Veículos para entrega.</li>
        <li>Nome do modelo do veículo: VWHead Bold 700, não 600.</li>
        <li>Sem letter-spacing e sem texto em maiúsculas forçadas, como o portal já faz.</li>
      </ul>
    </div>
  )
}
