import { type ComponentProps, type InputEventHandler, type ClipboardEventHandler, useState, useEffectEvent, useEffect, useRef } from 'react'
import { getErrorMessage } from 'react-error-boundary'
import { TbHelp } from 'react-icons/tb'

import { type Radix, num2str, str2num, allowedCharaters, createRadix } from '#/radixes.ts'
import type { UpdateValue } from '#/app.tsx'
import { sanitizeInput } from '#/common.ts'
import { getCharsForTooltip } from './table.tsx'


const BIG_INT_0 = 0n
const BIG_INT_1 = 1n
const BIG_INT_2 = 2n
const BIG_INT_3 = 3n
const BIG_INT_4 = 4n
const BIG_INT_5 = 5n
const BIG_INT_6 = 6n
const BIG_INT_7 = 7n
const BIG_INT_8 = 8n
const BIG_INT_9 = 9n
const BIG_INT_10 = 10n

const TB_HELP = `Keyboard shortcuts:
Backspace / Delete: reset to zero
- / _: subtract 1
+ / =: add 1
2: multiply by 2
@: divide by 2
3: multiply by 3
#: divide by 3
4: multiply by 4
$: divide by 4
5: multiply by 5
%: divide by 5
6: multiply by 6
^: divide by 6
7: multiply by 7
&: divide by 7
8: multiply by 8
*: divide by 8
9: multiply by 9
(: divide by 9
0: multiply by 10
): divide by 10`


export default function Convert({ radixes, value, updateValue }: {
	radixes: Radix[],
	value: bigint,
	updateValue: UpdateValue,
}) {
	const deleteButtonRef = useRef<HTMLButtonElement>(null)
	const minusButtonRef = useRef<HTMLButtonElement>(null)
	const plusButtonRef = useRef<HTMLButtonElement>(null)
	const divideByTwoButtonRef = useRef<HTMLButtonElement>(null)
	const divideByTenButtonRef = useRef<HTMLButtonElement>(null)
	const multiplyByTwoButtonRef = useRef<HTMLButtonElement>(null)
	const multiplyByTenButtonRef = useRef<HTMLButtonElement>(null)

	const keyDown = useEffectEvent((e: KeyboardEvent) => {
		switch (e.key) {
			case 'Backspace':
			case 'Delete':
				deleteButtonRef.current?.focus()
				setTimeout(() => deleteButtonRef.current?.blur(), 500)
				updateValue(BIG_INT_0)
				break
			case '-':
			case '_':
				minusButtonRef.current?.focus()
				setTimeout(() => minusButtonRef.current?.blur(), 500)
				updateValue(value - BIG_INT_1)
				break
			case '+':
			case '=':
				plusButtonRef.current?.focus()
				setTimeout(() => plusButtonRef.current?.blur(), 500)
				updateValue(value + BIG_INT_1)
				break
			case '2':
				multiplyByTwoButtonRef.current?.focus()
				setTimeout(() => multiplyByTwoButtonRef.current?.blur(), 500)
				updateValue(value * BIG_INT_2)
				break
			case '@':
				divideByTwoButtonRef.current?.focus()
				setTimeout(() => divideByTwoButtonRef.current?.blur(), 500)
				updateValue(value / BIG_INT_2)
				break
			case '3':
				updateValue(value * BIG_INT_3)
				break
			case '#':
				updateValue(value / BIG_INT_3)
				break
			case '4':
				updateValue(value * BIG_INT_4)
				break
			case '$':
				updateValue(value / BIG_INT_4)
				break
			case '5':
				updateValue(value * BIG_INT_5)
				break
			case '%':
				updateValue(value / BIG_INT_5)
				break
			case '6':
				updateValue(value * BIG_INT_6)
				break
			case '^':
				updateValue(value / BIG_INT_6)
				break
			case '7':
				updateValue(value * BIG_INT_7)
				break
			case '&':
				updateValue(value / BIG_INT_7)
				break
			case '8':
				updateValue(value * BIG_INT_8)
				break
			case '*':
				updateValue(value / BIG_INT_8)
				break
			case '9':
				updateValue(value * BIG_INT_9)
				break
			case '(':
				updateValue(value / BIG_INT_9)
				break
			case '0':
				multiplyByTenButtonRef.current?.focus()
				setTimeout(() => multiplyByTenButtonRef.current?.blur(), 500)
				updateValue(value * BIG_INT_10)
				break
			case ')':
				divideByTenButtonRef.current?.focus()
				setTimeout(() => divideByTenButtonRef.current?.blur(), 500)
				updateValue(value / BIG_INT_10)
				break
		}
	})

	useEffect(() => {
		document.addEventListener('keydown', keyDown)
		return () => { document.removeEventListener('keydown', keyDown) }
	}, [])

	return (
		<main className="flex flex-col text-[clamp(1rem,1.5vw,1.5rem)] mx-2 mb-2">
			<div className="flex max-w-fit gap-2 mb-1">
				<span className="hidden lg:inline w-30"/>
				<span className="flex justify-center items-center tooltip tooltip-right lg:tooltip-top" data-tip="Divide by 10">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={divideByTenButtonRef} type="button" onClick={() => { updateValue(value / BIG_INT_10) }}>/10</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-top" data-tip="Divide by 2">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={divideByTwoButtonRef} type="button" onClick={() => { updateValue(value / BIG_INT_2) }}>/2</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-top" data-tip="Minus 1">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={minusButtonRef} type="button" onClick={() => { updateValue(value - BIG_INT_1) }}>-1</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-top" data-tip="Reset">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={deleteButtonRef} type="button" onClick={() => { updateValue(BIG_INT_0) }}>␡</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-top" data-tip="Plus 1">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={plusButtonRef} type="button" onClick={() => { updateValue(value + BIG_INT_1) }}>+1</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-top" data-tip="Multiply by 2">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={multiplyByTwoButtonRef} type="button" onClick={() => { updateValue(value * BIG_INT_2) }}>*2</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-top" data-tip="Multiply by 10">
					<button className="btn btn-circle btn-sm md:btn-xs lg:btn-sm" ref={multiplyByTenButtonRef} type="button" onClick={() => { updateValue(value * BIG_INT_10) }}>*10</button>
				</span>
				<span className="flex justify-center items-center tooltip tooltip-right tooltip-start before:content-[attr(data-tip)] before:max-w-200 before:whitespace-pre before:text-left" data-tip={TB_HELP}>
					<TbHelp/>
				</span>
			</div>{ radixes.map((radix, index) =>
			<div className="leading-none *:align-middle" key={radix.name}>
				<span className="tooltip tooltip-right text-center hidden lg:inline-block before:content-[attr(data-tip)] w-32" data-tip={getCharsForTooltip(radix)}>
					<span className="badge badge-neutral badge-outline badge-md">{radix.name}</span>
				</span>
				<span className="hidden md:inline-flex items-center gap-2">
					<span className="tooltip tooltip-right lg:tooltip-top" data-tip="Filling shift left">
						<button className="btn btn-circle btn-xs lg:btn-sm" type="button" onClick={() => { updateValue(filling_shl(value, radix), radix) }}>⋘</button>
					</span>
					<span className="tooltip tooltip-top" data-tip="Shift left">
						<button className="btn btn-circle btn-xs lg:btn-sm" disabled={value === BIG_INT_0 || radix.system === 'bijective' || radix.system === 'sum'} type="button" onClick={() => { updateValue(shl(value, radix), radix) }}>≪</button>
					</span>
					<span className="tooltip tooltip-top" data-tip="Shift right">
						<button className="btn btn-circle btn-xs lg:btn-sm" disabled={value === BIG_INT_0} type="button" onClick={() => { updateValue(shr(value, radix), radix) }}>≫</button>
					</span>
				</span>
				<span className="mx-5">=</span>
				<NumberLine value={value} radix={radix} radixIndex={index} numRadixes={radixes.length} updateValue={updateValue}/>
			</div>)}
		</main>
	)
}

function NumberLine({ value, radix, radixIndex, numRadixes, updateValue }: ComponentProps<'div'> & {
	value: bigint,
	radix: Radix,
	radixIndex: number,
	numRadixes: number,
	updateValue: UpdateValue,
}) {
	const [ strVal, setStrVal ] = useState(() => num2str(value, radix))
	const [ editing, setEditing ] = useState(false)
	const [ error, setError ] = useState<unknown>()
	const [ errorLevel, setErrorLevel ] = useState<'error' | 'warning'>('error')
	const ref = useRef<HTMLSpanElement>(null)

	const updateError = (error: unknown, errorLvl: typeof errorLevel) => {
		setError(error)
		setErrorLevel(errorLvl)
		setTimeout(() => { setError(undefined) }, 10_000)
	}

	const setCaretPosition = (position: number) => {
		setTimeout(() => { if (ref.current) getSelection()?.setPosition(ref.current.childNodes[0], position) }, 0)
	}

	const handleBeforeInput: InputEventHandler<HTMLSpanElement> = e => {
		e.stopPropagation()

		if (!e.data) return // Delete/backspace operations

		const selection = getSelection()?.getRangeAt(0)
		const currentText = e.currentTarget.textContent

		// When text is selected, it gets replaced, not appended
		const resultText = selection && selection.startOffset !== selection.endOffset
			? currentText.slice(0, selection.startOffset) + e.data + currentText.slice(selection.endOffset)
			: currentText + e.data

		try {
			str2num(resultText.toUpperCase(), radix)
			// Valid - allow the insertion
		} catch (error) {
			// Invalid - prevent insertion
			e.preventDefault()
			updateError(error, 'error')
		}
	}

	const handleInput: InputEventHandler<HTMLSpanElement> = e => {
		e.stopPropagation()

		const s = e.currentTarget.textContent.toUpperCase()
		if (s === '') {
			updateValue(BIG_INT_0)
			setError(undefined)
			return
		}

		const selection = getSelection()
		const cursorPos = selection?.getRangeAt(0).startOffset ?? 0
		const shouldRestoreCursor = selection && e.currentTarget.firstChild

		try {
			const parsed = str2num(s, radix)
			// Uppercase the text in the DOM
			e.currentTarget.textContent = s
			// Restore cursor position
			if (shouldRestoreCursor) {
				selection.collapse(e.currentTarget.firstChild, cursorPos)
			}

			updateValue(parsed, radix)
			setError(undefined)
		} catch (error) {
			// Should not happen since beforeinput prevents invalid input
			updateError(error, 'error')
		}
	}

	const handlePaste: ClipboardEventHandler<HTMLSpanElement> = e => {
		e.preventDefault()

		const [ input, rest ] = sanitizeInput(e.clipboardData.getData('text'), radix)
		if (rest) {
			updateError(`Non-Base characters "${rest}" has been filtered out. ${allowedCharaters(radix)}`, 'warning')
		}

		const position = getCaretPosition()
		const range = getSelection()?.getRangeAt(0)
		const newV = range?.startContainer === ref.current ? input : Array.from(strVal).toSpliced(position, range ? range.endOffset - range.startOffset : 0, input).join('')

		try {
			setStrVal(newV)
			updateValue(str2num(newV, radix), radix)
			setCaretPosition(position + input.length)
		} catch (error) {
			updateError(error, 'error')
		}
	}

	useEffect(() => { if (!editing) setStrVal(num2str(value, radix)) }, [ editing, value, radix ])

	return (
		<>
			<span className="max-w-full">
				<span
					className={`break-all leading-11 font-mono font-medium
						rounded-md px-0.5 mr-0.5
						${editing ? ' outline outline-solid outline-current -outline-offset-0' : ''}
						${error ? ` tooltip tooltip-open tooltip-${errorLevel}` : ''}`}
					data-tip={getErrorMessage(error) ?? 'Unknown error'}
					role="textbox"
					tabIndex={0}
					contentEditable
					suppressContentEditableWarning
					spellCheck={false}
					onKeyDown={e => { if (e.key === 'Escape' || e.key === 'Enter') { e.currentTarget.blur() } else e.stopPropagation() }}
					onBeforeInput={handleBeforeInput}
					onInput={handleInput}
					onPaste={handlePaste}
					onDoubleClick={() => { if (ref.current) getSelection()?.selectAllChildren(ref.current) }}
					onFocus={() => { setEditing(true) }}
					onBlur={() => { setEditing(false); setError(undefined); setStrVal(num2str(value, radix)) }}
					style={{ color: `hsl(${radixIndex / numRadixes * 300} 80% 40%)` }}
					ref={ref}
				>
					{strVal}
				</span>
				<sub className="inline text-[0.6rem] lg:hidden">{radix.name}</sub>
			</span>
			<span className="text-[0.5em] mx-1">#{strVal.length}</span>
			<span className="text-[0.5em] mx-1">{ getDigitSumArray(value, radix).map(([ sum, system ]) =>
				<span key={`${system}-${sum}`}>
					<span className="whitespace-nowrap">∑</span>
					<span>=</span>
					<span className="font-mono font-medium">{sum}</span>
					<sub className="font-mono font-medium text-nowrap">{system}</sub>
				</span>)}
			</span>
		</>
	)
}

function getDigitSumArray(number: bigint, radix: Radix): [string, string][] {
	let num = num2str(number, radix)

	let neg = false
	if (num.startsWith('-')) {
		neg = true
		num = num.slice(1)
	}

	let n = Iterator.from(num).reduce((a, v) => a + str2num(v, radix), 0n)
	if (neg) n = -n

	num = num2str(n, radix)

	if (radix.system === 'standard' && radix.radix === 10n) {
		return (num.length === 1 || neg && num.length === 2) ? [[ num, radix.name ]] : [[ num, radix.name ], ...getDigitSumArray(n, radix) ]
	}

	return [[ num, radix.name ], ...getDigitSumArray(n, createRadix(10, 'standard')) ]
}

const getCaretPosition = () => getSelection()?.getRangeAt(0).startOffset ?? 0

function filling_shl(value: bigint, radix: Radix): bigint {
	return value ? value > 0 ? value * radix.radix + 1n : value * radix.radix - 1n : 1n
}

function shl(value: bigint, radix: Radix): bigint {
	return value * radix.radix
}

function shr(value: bigint, radix: Radix): bigint {
	return radix.system === 'sum' ? str2num(num2str(value, radix).slice(1), radix) : str2num(num2str(value, radix).slice(0, -1), radix)
}
