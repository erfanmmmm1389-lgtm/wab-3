export function toPersianDigits(n: number | string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(n).replace(/\d/g, (d) => persianDigits[parseInt(d, 10)]);
}

export function formatPrice(price: number, showCurrency = true): string {
  if (isNaN(price) || price === null || price === undefined) {
    return '۰ تومان';
  }
  const formattedNumber = Math.round(price).toLocaleString('fa-IR');
  return showCurrency ? `${formattedNumber} تومان` : formattedNumber;
}

export function formatVolume(volume: string): string {
  // convert e.g. "50ml" to "۵۰ میل"
  const match = volume.match(/(\d+)\s*(ml|mil|میل)?/i);
  if (match) {
    return `${toPersianDigits(match[1])} میل`;
  }
  return toPersianDigits(volume);
}
