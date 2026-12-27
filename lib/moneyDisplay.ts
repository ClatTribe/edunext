// Short fee and package labels for MBA tables. Microsite data sometimes puts
// other text in these fields ("UG (3 Years)", "Duration: 2 Years", a monthly
// stipend), so a value is shown only when it clearly is a fee or a salary;
// otherwise the table says "See page".

const MONEY = /(₹|INR|Rs\.?)?\s?[\d.,]+(\s?(lakhs?|lacs?))?(\s?(-|–|to)\s?(₹|INR|Rs\.?)?\s?[\d.,]+)?\s?(lakhs?|lacs?|L\b|Cr\b|crores?|LPA)?/i
const UNIT = /(lakhs?|lacs?|\bL\b|\bCr\b|crores?|LPA)/i
const CURRENCY = /(₹|INR|Rs\.?)/i

/** First money amount in the text, e.g. "About INR 2.60 lakh: INR 65,075 per term" -> "INR 2.60 lakh". */
export function shortMoney(v: string | undefined): string | undefined {
  if (!v) return undefined
  const m = v.match(MONEY)
  return m ? m[0].trim() : undefined
}

/** A course fee: needs a number with a currency or a lakh/crore unit. */
export function feeLabel(v: string | undefined): string | undefined {
  const s = shortMoney(v)
  return s && /\d/.test(s) && (UNIT.test(s) || CURRENCY.test(s)) ? s : undefined
}

/** An average or median package: needs an LPA, lakh or crore unit, so stipends and stray text are dropped. */
export function packageLabel(v: string | undefined): string | undefined {
  const s = shortMoney(v)
  return s && /\d/.test(s) && UNIT.test(s) ? s : undefined
}
