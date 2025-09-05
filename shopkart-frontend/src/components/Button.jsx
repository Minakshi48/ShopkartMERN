import { clsx } from 'clsx'


export default function Button({ as:Comp='button', variant='primary', className, ...props }) {
const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition shadow-soft'
const variants = {
primary: 'bg-brand-600 text-white hover:bg-brand-700',
ghost: 'bg-white/60 hover:bg-white border border-white/70',
outline: 'border border-brand-600 text-brand-700 hover:bg-brand-50',
}
return <Comp className={clsx(base, variants[variant], className)} {...props} />
}