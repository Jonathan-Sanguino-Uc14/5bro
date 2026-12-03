const url = process.env.NEXT_PUBLIC_APK_URL
const version = process.env.NEXT_PUBLIC_APK_VERSION
const size = Number(process.env.NEXT_PUBLIC_APK_BYTES)
const date = process.env.NEXT_PUBLIC_APK_DATE
const requirements = process.env.NEXT_PUBLIC_APK_REQUIREMENTS
const notes = process.env.NEXT_PUBLIC_APK_NOTES

function isHttpsApk(value: string) {
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' && parsed.pathname.toLowerCase().endsWith('.apk')
  } catch {
    return false
  }
}

export const androidRelease = url && isHttpsApk(url) && version && Number.isSafeInteger(size) && size > 0 &&
  date && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && requirements && notes
  ? { url, version, size, date, requirements, notes }
  : null

export const downloadQr = process.env.NEXT_PUBLIC_DOWNLOAD_QR || 'descarga-qr.png'
