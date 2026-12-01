import Script from 'next/script'

export function Analytics() {
  const source = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL
  if (!source || !/^https:\/\/plausible\.io\/js\/[\w-]+\.js$/.test(source)) return null

  return (
    <>
      <Script
        id="plausible-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: `
          window.plausible = window.plausible || function () {
            (window.plausible.q = window.plausible.q || []).push(arguments)
          }
          window.plausible.init = window.plausible.init || function (options) {
            window.plausible.o = options || {}
          }
          window.plausible.init()
        ` }}
      />
      <Script src={source} strategy="afterInteractive" />
    </>
  )
}
