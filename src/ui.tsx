import { getLanguage, t } from './domain/language.ts'
import {
  ArrowLeftRight, Banknote, Bike, Briefcase, Building, BusFront, Car, CarTaxiFront, Check, ChevronDown,
  CircleParking, Coffee, Coins, CreditCard, Dumbbell, Film, Fuel, Gift, GraduationCap, HeartPulse, House,
  PawPrint, Plane, Receipt, Ship, Shirt, ShoppingBasket, ShoppingCart, Star, TrainFront, UtensilsCrossed, WalletMinimal, Wifi, X,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { digitsFromAmount, groupedAmount, type Language } from './domain/amount.ts'
import type { Account, Category } from './domain/finance.ts'

export const glyphs = {
  bank: Building, card: CreditCard, cash: Banknote, wallet: WalletMinimal, piggy: Coins,
  meal: UtensilsCrossed, bag: ShoppingCart, coffee: Coffee, house: House, briefcase: Briefcase, zap: Receipt, gift: Gift,
  bike: Bike, train: TrainFront, car: Car, bus: BusFront, taxi: CarTaxiFront,
  plane: Plane, ship: Ship, fuel: Fuel, parking: CircleParking,
  cart: ShoppingBasket, health: HeartPulse, education: GraduationCap, wifi: Wifi,
  pet: PawPrint, clothing: Shirt, fitness: Dumbbell, film: Film,
} satisfies Record<Account['iconKey'], LucideIcon>
export function Glyph({ item, size = 18 }: { item?: Pick<Account | Category, 'iconKey' | 'colorKey'>; size?: number }) {
  const Symbol = item ? glyphs[item.iconKey] : ArrowLeftRight
  return <span className="glyph" data-color={item?.colorKey ?? 'slate'} aria-hidden="true"><Symbol size={size} strokeWidth={1.8} /></span>
}
type SelectOption = { label: string; disabled: boolean; group: string; hidden: boolean }

export function Select({ children, ref, id, label, ...props }: ComponentProps<'select'> & { label: string }) {
  const native = useRef<HTMLSelectElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const field = useRef<HTMLDivElement>(null)
  const listId = useId()
  const controlId = id ?? `${listId}-control`
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [snapshot, setSnapshot] = useState({ options: [] as SelectOption[], selected: -1, disabled: false })
  const [error, setError] = useState('')
  const search = useRef({ text: '', time: 0 })
  // Keep a real select for FormData, controlled values, refs, reset, and constraints.
  // Multiple/size selects retain their native list interaction.
  const nativeList = props.multiple || (props.size ?? 0) > 1
  useImperativeHandle(ref, () => native.current!, [])
  function sync() {
    const select = native.current
    if (!select) return
    const next = {
      options: Array.from(select.options, option => ({ label: option.label,
        disabled: option.disabled || (option.parentElement instanceof HTMLOptGroupElement && option.parentElement.disabled),
        group: option.parentElement instanceof HTMLOptGroupElement ? option.parentElement.label : '', hidden: option.hidden,
      })),
      selected: select.selectedIndex,
      disabled: select.matches(':disabled'),
    }
    setSnapshot(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next)
    if (select.validity.valid) setError('')
  }
  useLayoutEffect(sync)
  useEffect(() => {
    const form = native.current?.form
    let frame = 0
    const reset = () => { setOpen(false); setError(''); frame = requestAnimationFrame(sync) }
    form?.addEventListener('reset', reset)
    return () => { form?.removeEventListener('reset', reset); cancelAnimationFrame(frame) }
  })
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!field.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  useEffect(() => {
    if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, listId])
  const enabled = snapshot.options.flatMap((option, index) => option.disabled || option.hidden ? [] : [index])
  function show() {
    if (native.current?.matches(':disabled')) return
    trigger.current?.focus({ preventScroll: true })
    setActive(enabled.includes(snapshot.selected) ? snapshot.selected : enabled[0] ?? -1)
    search.current = { text: '', time: 0 }
    setOpen(true)
  }
  function choose(index: number) {
    const select = native.current
    if (!select || select.matches(':disabled') || !enabled.includes(index)) return
    select.selectedIndex = index
    // Dispatch through React's native select change path so consumers receive
    // the actual select as target/currentTarget, including its name and value.
    select.dispatchEvent(new Event('change', { bubbles: true }))
    sync()
    setOpen(false)
    trigger.current?.focus()
  }
  return <div className="field" ref={field} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <label className="select-label" htmlFor={controlId}>{label}</label>
    <span className={`select-wrap${nativeList ? '' : ' custom-select'}`}>
      <select {...props} ref={native} id={nativeList ? controlId : undefined} hidden={nativeList ? props.hidden : true}
        tabIndex={nativeList ? props.tabIndex : -1} aria-hidden={nativeList ? props['aria-hidden'] : true}
        autoFocus={nativeList ? props.autoFocus : false}
        onFocus={event => { if (!nativeList) trigger.current?.focus(); props.onFocus?.(event) }}
        onChange={event => { props.onChange?.(event); sync() }}
        onInvalid={event => {
          props.onInvalid?.(event)
          if (!nativeList && !event.defaultPrevented) {
            event.preventDefault()
            setError(event.currentTarget.validationMessage)
            trigger.current?.focus()
          }
        }}>{children}</select>
      {!nativeList && <>
        <button type="button" id={controlId} ref={trigger} className="select-trigger" role="combobox"
          autoFocus={props.autoFocus} tabIndex={props.tabIndex} disabled={snapshot.disabled || props.disabled}
          aria-label={props['aria-label']} aria-labelledby={props['aria-labelledby']}
          aria-describedby={[props['aria-describedby'], error ? `${listId}-error` : ''].filter(Boolean).join(' ') || undefined}
          aria-invalid={error ? true : props['aria-invalid']} aria-required={props.required}
          aria-expanded={open && !snapshot.disabled} aria-controls={open ? listId : undefined} aria-haspopup="listbox"
          aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
          onClick={event => { event.preventDefault(); if (open) setOpen(false); else show() }}
          onKeyDown={event => {
            if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); return }
            if (event.key === 'Tab') { setOpen(false); return }
            if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
              event.preventDefault()
              if (!open) show()
              const current = enabled.indexOf(active)
              setActive(event.key === 'Home' ? enabled[0] ?? -1 : event.key === 'End' ? enabled.at(-1) ?? -1
                : enabled[Math.max(0, Math.min(enabled.length - 1, (open ? current : enabled.indexOf(snapshot.selected)) + (event.key === 'ArrowDown' ? 1 : -1)))] ?? -1)
            } else if (event.key === 'Enter' || (event.key === ' ' && (!search.current.text || Date.now() - search.current.time > 700))) {
              event.preventDefault()
              if (open) choose(active); else show()
            } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
              event.preventDefault()
              const now = Date.now()
              const text = (now - search.current.time > 700 ? '' : search.current.text) + event.key.toLocaleLowerCase()
              if (!open) show()
              search.current = { text, time: now }
              const query = [...text].every(char => char === text[0]) ? text[0] : text
              const ordered = [...enabled.filter(index => index > active), ...enabled.filter(index => index <= active)]
              const match = ordered.find(index => snapshot.options[index].label.toLocaleLowerCase().startsWith(query))
              if (match !== undefined) setActive(match)
            }
          }}><span>{snapshot.options[snapshot.selected]?.label || '\u00a0'}</span><ChevronDown size={16} aria-hidden="true" /></button>
        {open && !snapshot.disabled && <span className="select-options" role="listbox" id={listId}
          aria-label={props['aria-label'] ?? label} aria-labelledby={props['aria-labelledby']}>
          {snapshot.options.map((option, index) => !option.hidden && <span key={index}>
            {option.group && (index === 0 || option.group !== snapshot.options[index - 1].group) && <span className="select-group">{option.group}</span>}
            <span role="option" id={`${listId}-${index}`} aria-selected={index === snapshot.selected}
              aria-disabled={option.disabled || undefined} className="select-option" data-active={index === active}
              onPointerMove={() => { if (!option.disabled) setActive(index) }}
              onMouseDown={event => event.preventDefault()}
              onClick={event => { event.preventDefault(); choose(index) }}>
              <span>{option.label}</span>{index === snapshot.selected && <Check size={16} aria-hidden="true" />}
            </span>
          </span>)}
        </span>}
        {error && <span className="select-error" id={`${listId}-error`} role="alert">{error}</span>}
      </>}
    </span>
  </div>
}
export function Empty({ children }: { children: ReactNode }) {
  return <p className="empty">{children}</p>
}
export function download(filename: string, value: string, type: string) {
  const url = URL.createObjectURL(new Blob([value], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export type PickerOption = { id: string; name: string; iconKey: Account['iconKey']; colorKey: Account['colorKey'] }

export function VisualPicker({ label, name, value, options, placeholder, onChange }: {
  label: string; name: string; value: string; options: PickerOption[]; placeholder: string; onChange: (value: string) => void;
}) {
  const list = useRef<HTMLDetailsElement>(null)
  const selected = options.find(item => item.id === value)
  return <div className="field">
    <span>{label}</span>
    <input name={name} type="hidden" value={value} />
    <details className="visual-picker" ref={list} onKeyDown={event => {
      if (event.key === 'Escape' && list.current?.open) {
        event.preventDefault()
        event.stopPropagation()
        list.current.open = false
        list.current.querySelector('summary')?.focus()
      }
    }}>
      <summary aria-label={`${label}: ${selected?.name ?? placeholder}`}><Glyph item={selected} /><span>{selected?.name ?? placeholder}</span><ChevronDown size={16} /></summary>
      <div className="picker-options" role="group" aria-label={label}>
        {options.length ? options.map(item => <button key={item.id} type="button" aria-pressed={item.id === value} onClick={() => {
          onChange(item.id)
          if (list.current) {
            list.current.open = false
            list.current.querySelector('summary')?.focus()
          }
        }}><Glyph item={item} /><span>{item.name}</span>{item.id === value && <Check size={16} />}</button>)
          : <p className="muted">{placeholder}</p>}
      </div>
    </details>
  </div>
}

export function AmountInput({ name, label, initial, signed = false, autoFocus, onAmount, prefix, language = getLanguage(), favorites = [], onFavoritesChange, error }: {
  name: string; label: string; initial?: number; signed?: boolean; autoFocus?: boolean; onAmount?: (raw: string) => void; prefix?: string; language?: Language;
  favorites?: number[]; onFavoritesChange?: (favorites: number[]) => void | Promise<unknown>; error?: string;
}) {
  const errorId = useId()
  const [raw, setRaw] = useState(initial === undefined ? '' : String(initial))
  const [favoritesBusy, setFavoritesBusy] = useState(false)
  const [favoritesError, setFavoritesError] = useState('')
  const validFavorites = [...new Set(favorites.filter(value => Number.isSafeInteger(value) && value > 0))]
  const amount = Number(raw)
  const canFavorite = Number.isSafeInteger(amount) && amount > 0
  async function changeFavorites(next: number[]) {
    if (!onFavoritesChange || favoritesBusy) return
    setFavoritesBusy(true)
    setFavoritesError('')
    try { await onFavoritesChange(next) }
    catch { setFavoritesError(t('Gagal menyimpan nominal favorit. Coba lagi.')) }
    finally { setFavoritesBusy(false) }
  }
  const box = useRef<HTMLInputElement>(null)
  const caret = useRef<number | null>(null)
  useLayoutEffect(() => {
    if (caret.current === null) return
    const position = caret.current
    caret.current = null
    box.current?.setSelectionRange(position, position)
  })
  function update(text: string, inputPosition = text.length) {
    const next = digitsFromAmount(text, signed)
    if (next === null) return
    const preceding = text.slice(0, inputPosition).replace(/[.,\s]/g, '').length
    const formatted = groupedAmount(next, language)
    let position = 0
    let digits = 0
    while (digits < preceding && position < formatted.length) {
      if (formatted[position] !== '.' && formatted[position] !== ',') digits += 1
      position += 1
    }
    caret.current = position
    if (next === raw) box.current?.setSelectionRange(position, position)
    setRaw(next)
    onAmount?.(next)
  }
  return <div className="field"><span>{label}</span>
    <div className="money-input">
      <div className="money-field">
        {prefix && <span aria-hidden="true" className="amount-prefix">{prefix}</span>}
        <input ref={box} aria-label={label} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} autoFocus={autoFocus} required inputMode={signed ? 'decimal' : 'numeric'}
          placeholder="0" value={groupedAmount(raw, language)} onChange={event => update(event.currentTarget.value, event.currentTarget.selectionStart ?? undefined)} />
      </div>
      <input type="hidden" name={name} value={raw} />
      <button type="button" className="button secondary" aria-label={t("Tambah tiga nol")} onClick={() => {
        update(raw && raw !== '-' ? raw + '000' : '0')
        box.current?.focus()
      }}>000</button>
    </div>
    {error && <p id={errorId} className="form-error" role="alert">{error}</p>}
    {(validFavorites.length > 0 || onFavoritesChange) && <div role="group" aria-label={t('Nominal favorit')}
      className="amount-favorites">
      {validFavorites.map(value => <span key={value} className="amount-favorite" data-selected={amount === value}>
        <button type="button" className="amount-favorite-value" aria-pressed={amount === value} onClick={() => {
          update(String(value))
          box.current?.focus()
        }}>{prefix && `${prefix} `}{groupedAmount(String(value), language)}</button>
        {onFavoritesChange && <button type="button" className="amount-favorite-remove" disabled={favoritesBusy}
          aria-label={`${t('Hapus nominal favorit')}: ${groupedAmount(String(value), language)}`}
          onClick={() => void changeFavorites(validFavorites.filter(item => item !== value))}><X size={13} aria-hidden="true" /></button>}
      </span>)}
      {onFavoritesChange && <button type="button" className="amount-favorite-save" disabled={favoritesBusy || !canFavorite || validFavorites.includes(amount)}
        aria-label={t('Simpan nominal favorit')} title={t('Simpan nominal favorit')} aria-busy={favoritesBusy}
        onClick={() => void changeFavorites([...validFavorites, amount])}><Star size={17} aria-hidden="true" fill={validFavorites.includes(amount) ? 'currentColor' : 'none'} /></button>}
    </div>}
    {favoritesError && <p className="danger-text" role="alert">{favoritesError}</p>}
  </div>
}
