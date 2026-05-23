import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportPDF(
  container: HTMLElement,
  filename: string,
  orientation: 'portrait' | 'landscape' = 'portrait',
  scale = 1.5
): Promise<void> {
  container.classList.add('pdf-optimized')
  await new Promise(r => setTimeout(r, 120))
  try {
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg-white')?.trim() || '#ffffff'
    const canvas = await html2canvas(container, {
      scale, useCORS: true, allowTaint: true,
      backgroundColor: bg,
      width: container.offsetWidth,
      height: container.offsetHeight,
      scrollX: 0, scrollY: 0,
    })
    const pdf = new jsPDF(orientation, 'mm', 'a4')
    const [pw, ph] = orientation === 'landscape' ? [297, 210] : [210, 297]
    const m = 12, cw = pw - 2 * m, ch = ph - 2 * m
    const imgH = (canvas.height * cw) / canvas.width
    if (imgH <= ch) {
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', m, m, cw, imgH)
    } else {
      let y = 0, page = 0
      const sliceH = (ch * canvas.width) / cw
      while (y < canvas.height) {
        if (page++ > 0) pdf.addPage()
        const srcH = Math.min(sliceH, canvas.height - y)
        const tmp = document.createElement('canvas')
        tmp.width = canvas.width; tmp.height = srcH
        tmp.getContext('2d')!.drawImage(canvas, 0, y, canvas.width, srcH, 0, 0, canvas.width, srcH)
        pdf.addImage(tmp.toDataURL('image/png'), 'PNG', m, m, cw, (srcH * cw) / canvas.width)
        y += srcH
      }
    }
    pdf.save(`${filename}-${new Date().toISOString().split('T')[0]}.pdf`)
  } finally {
    container.classList.remove('pdf-optimized')
  }
}
