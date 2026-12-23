/* Yeni sürüm yayına girince eski sekmelerin aradığı parçalar sunucuda kalmaz ve import() reddedilir.
   Sayfayı bir kez yenilemek yeni sürümü getirir. Aynı dakikada ikinci kez denenmez; döngüye girmez. */
const ANAHTAR = 'sry-yenile'
export const yukle = (al) => () => al().catch((e) => {
  let olur = false
  try { olur = navigator.onLine !== false && Date.now() - (+sessionStorage.getItem(ANAHTAR) || 0) > 60000; if (olur) sessionStorage.setItem(ANAHTAR, Date.now()) } catch { /* depolama kapalıysa yenileme yapılmaz */ }
  if (!olur) throw e
  window.location.reload()
  return new Promise(() => {})
})
