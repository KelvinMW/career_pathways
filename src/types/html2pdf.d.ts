declare module 'html2pdf.js' {
  function html2pdf(): Html2PdfWrapper
  function html2pdf(element: HTMLElement, options?: Html2PdfOptions): Html2PdfWrapper

  interface Html2PdfOptions {
    margin?: number | number[]
    filename?: string
    image?: { type?: string; quality?: number }
    html2canvas?: { scale?: number; useCORS?: boolean }
    jsPDF?: { unit?: string; format?: string; orientation?: string }
  }

  interface Html2PdfWrapper {
    set(options: Html2PdfOptions): Html2PdfWrapper
    from(element: HTMLElement): Html2PdfWrapper
    save(): Promise<void>
  }

  export = html2pdf
}
