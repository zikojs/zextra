import { UIElement, tags, callWithOptionalProps } from 'ziko/dom'

const { div } = tags
const defaultItems = []

class UIOptionWheel extends UIElement {
    constructor({
        items = defaultItems,
        options,
        value,
        defaultSelected = 0,
        label = 'Option wheel',
        onChange,
        textColor = '#a6a6a6',
        activeColor = '#ffffff',
        side = 'center',
        fontSize = 3,
        spacing = 1.4,
        curve = 1,
        tilt = 6,
        blur = 2,
        fade = 0.25,
        minOpacity = 0.05,
        smoothing = 200,
        inset = 80,
        loop = false,
        draggable = true,
        className = '',
        disabled = false
    } = {}) {
        super({ element: 'div' })

        const sourceItems = options ?? items
        if (!Array.isArray(sourceItems)) {
            throw new TypeError('OptionWheel items must be an array')
        }
        if (!['center', 'left', 'right'].includes(side)) {
            throw new TypeError('OptionWheel side must be "center", "left", or "right"')
        }

        this.options = sourceItems.map(option => {
            if (option && typeof option === 'object') {
                return {
                    source: option,
                    label: String(option.label ?? option.value ?? ''),
                    value: option.value !== undefined ? option.value : option.label
                }
            }

            return { source: option, label: String(option), value: option }
        })
        this.config = {
            textColor,
            activeColor,
            side,
            fontSize,
            spacing,
            curve,
            tilt,
            blur,
            fade,
            minOpacity,
            smoothing,
            inset,
            loop,
            draggable
        }
        this.disabled = disabled

        const valueIndex = value === undefined
            ? -1
            : this.options.findIndex(option => Object.is(option.value, value))
        this.selectedIndex = valueIndex >= 0
            ? valueIndex
            : this._normalizeIndex(defaultSelected)
        this.position = this.selectedIndex < 0 ? 0 : this.selectedIndex
        this.targetPosition = this.position
        this.frameId = null
        this.lastFrameTime = 0
        this.wheelTimer = null
        this.dragState = null
        this.dragMoved = false

        this.setAttr({
            class: `zextra option-wheel ${className}`.trim(),
            role: 'listbox',
            tabindex: disabled ? '-1' : '0',
            'aria-label': label,
            'aria-disabled': String(disabled)
        })
        this._setStyleVariables()

        this.optionItems = this.options.map((option, index) => {
            const item = div({
                class: `zextra option-wheel-item side-${side}`,
                role: 'option',
                tabindex: '-1',
                'aria-selected': 'false'
            }, option.label)
            item.element.addEventListener('click', () => this._handleItemClick(index))
            this.append(item)
            return item
        })

        if (typeof onChange === 'function') this.onChange(onChange)
        this._bindEvents()
        this._render()
    }

    get value() {
        return this.selectedIndex < 0 ? undefined : this.options[this.selectedIndex].value
    }

    get index() {
        return this.selectedIndex
    }

    setValue(value) {
        const index = this.options.findIndex(option => Object.is(option.value, value))
        if (index >= 0) this.setIndex(index)
        return this
    }

    setIndex(index) {
        if (!Number.isFinite(Number(index)) || !this.options.length) return this
        this._applyTarget(Number(index), true)
        return this
    }

    next() {
        return this.setIndex(this.selectedIndex + 1)
    }

    previous() {
        return this.setIndex(this.selectedIndex - 1)
    }

    onChange(callback) {
        this.on('change', event => callback(
            event.detail.index,
            event.detail.option,
            event.detail.value
        ))
        return this
    }

    disable() {
        this.disabled = true
        this.setAttr({ 'aria-disabled': 'true', tabindex: '-1' })
        return this
    }

    enable() {
        this.disabled = false
        this.setAttr({ 'aria-disabled': 'false', tabindex: '0' })
        return this
    }

    destroy() {
        if (this.frameId !== null) cancelAnimationFrame(this.frameId)
        if (this.wheelTimer !== null) clearTimeout(this.wheelTimer)
        this.element.removeEventListener('wheel', this._onWheel)
        this.element.removeEventListener('pointerdown', this._onPointerDown)
        this.element.removeEventListener('pointermove', this._onPointerMove)
        this.element.removeEventListener('pointerup', this._onPointerEnd)
        this.element.removeEventListener('pointercancel', this._onPointerEnd)
        this.element.removeEventListener('keydown', this._onKeyDown)
        this.element.removeEventListener('click', this._onClick)
        return this
    }

    _normalizeIndex(index) {
        if (!this.options.length || !Number.isFinite(Number(index))) return -1
        const rounded = Math.round(Number(index))
        if (!this.config?.loop) {
            return Math.max(0, Math.min(this.options.length - 1, rounded))
        }
        return (rounded % this.options.length + this.options.length) % this.options.length
    }

    _setStyleVariables() {
        const variables = {
            '--ow-text-color': this.config.textColor,
            '--ow-active-color': this.config.activeColor,
            '--ow-font-size': `${this.config.fontSize}rem`,
            '--ow-inset': `${this.config.inset}px`
        }
        for (const [name, value] of Object.entries(variables)) {
            this.element.style.setProperty(name, value)
        }
    }

    _rowHeight() {
        const remSize = parseFloat(getComputedStyle(this.element).fontSize) || 16
        return Math.max(this.config.fontSize * this.config.spacing * remSize, 1)
    }

    _applyTarget(value, snap) {
        if (!this.options.length || !Number.isFinite(Number(value))) return

        let next = value
        if (!this.config.loop) {
            next = Math.max(0, Math.min(this.options.length - 1, next))
        }
        if (snap) next = Math.round(next)

        this.targetPosition = next
        const nextIndex = this._normalizeIndex(next)
        if (nextIndex < 0 || nextIndex >= this.options.length) return
        if (nextIndex !== this.selectedIndex) {
            this.selectedIndex = nextIndex
            const option = this.options[nextIndex]
            this.emit('change', {
                index: nextIndex,
                option: option.source,
                value: option.value
            })
        }

        this._render()
        if (Math.abs(this.targetPosition - this.position) > 0.001) this._startAnimation()
    }

    _startAnimation() {
        if (this.frameId !== null) return
        this.lastFrameTime = performance.now()
        this.frameId = requestAnimationFrame(this._runFrame)
    }

    _runFrame = now => {
        const elapsed = Math.min((now - this.lastFrameTime) / 1000, 0.05)
        this.lastFrameTime = now
        const smoothing = Math.max(this.config.smoothing, 1) / 1000
        const progress = 1 - Math.exp(-elapsed / smoothing)
        this.position += (this.targetPosition - this.position) * progress

        if (Math.abs(this.targetPosition - this.position) < 0.001) {
            this.position = this.targetPosition
            this.frameId = null
        } else {
            this.frameId = requestAnimationFrame(this._runFrame)
        }
        this._render()
    }

    _render() {
        const count = this.options.length
        const mirror = this.config.side === 'right' ? -1 : 1
        const tiltRadians = this.config.tilt * Math.PI / 180
        const rowHeight = this._rowHeight()
        const radius = tiltRadians > 0.0005 ? rowHeight / tiltRadians : 0

        this.optionItems.forEach((item, index) => {
            let distance = index - this.position
            if (this.config.loop && count > 1) {
                distance = ((distance % count) + count) % count
                if (distance > count / 2) distance -= count
            }

            let x = 0
            let y = distance * rowHeight
            let rotation = 0
            if (radius > 0 && this.config.side !== 'center') {
                const angle = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, distance * tiltRadians))
                y = radius * Math.sin(angle)
                x = -mirror * radius * (1 - Math.cos(angle)) * this.config.curve
                rotation = mirror * angle * 180 / Math.PI
            }

            const proximity = Math.max(0, 1 - Math.min(Math.abs(distance), 1))
            item.element.style.transform = `translate(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%)) rotate(${rotation.toFixed(3)}deg)`
            item.element.style.opacity = String(Math.max(this.config.minOpacity, 1 - Math.abs(distance) * this.config.fade))
            item.element.style.filter = this.config.blur > 0
                ? `blur(${(Math.abs(distance) * this.config.blur).toFixed(2)}px)`
                : 'none'
            item.element.style.setProperty('--ow-p', `${(proximity * 100).toFixed(2)}%`)
            item.element.classList.toggle('is-selected', index === this.selectedIndex)
            item.setAttr({ 'aria-selected': String(index === this.selectedIndex) })
        })
    }

    _handleItemClick(index) {
        if (this.dragMoved || this.disabled) return
        let distance = index - this._normalizeIndex(Math.round(this.targetPosition))
        if (this.config.loop && this.options.length > 1) {
            if (distance > this.options.length / 2) distance -= this.options.length
            else if (distance < -this.options.length / 2) distance += this.options.length
        }
        this._applyTarget(this.targetPosition + distance, true)
    }

    _bindEvents() {
        this._onWheel = event => {
            if (this.disabled || !this.options.length) return
            event.preventDefault()
            const delta = event.deltaMode === 1 ? event.deltaY * 24 : event.deltaY
            const step = Math.max(-1, Math.min(1, delta / this._rowHeight()))
            this._applyTarget(this.targetPosition + step, false)

            if (this.wheelTimer !== null) clearTimeout(this.wheelTimer)
            this.wheelTimer = setTimeout(() => {
                this.wheelTimer = null
                this._applyTarget(this.targetPosition, true)
            }, 140)
        }

        this._onPointerDown = event => {
            if (this.disabled || !this.config.draggable || event.button > 0) return
            this.dragState = { y: event.clientY, start: this.targetPosition, id: event.pointerId }
            this.dragMoved = false
        }

        this._onPointerMove = event => {
            if (!this.dragState || this.disabled) return
            const deltaY = event.clientY - this.dragState.y
            if (!this.dragMoved && Math.abs(deltaY) > 4) {
                this.dragMoved = true
                this.element.classList.add('is-dragging')
                this.element.setPointerCapture(this.dragState.id)
            }
            if (this.dragMoved) {
                const nextTarget = this.dragState.start - deltaY / this._rowHeight()
                this._applyTarget(nextTarget, false)
            }
        }

        this._onPointerEnd = () => {
            if (!this.dragState) return
            this.dragState = null
            this.element.classList.remove('is-dragging')
            if (this.dragMoved) this._applyTarget(this.targetPosition, true)
        }

        this._onKeyDown = event => {
            if (this.disabled) return
            if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                event.preventDefault()
                this.previous()
            } else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                event.preventDefault()
                this.next()
            }
        }

        this._onClick = () => {
            this.dragMoved = false
        }

        this.element.addEventListener('wheel', this._onWheel, { passive: false })
        this.element.addEventListener('pointerdown', this._onPointerDown)
        this.element.addEventListener('pointermove', this._onPointerMove)
        this.element.addEventListener('pointerup', this._onPointerEnd)
        this.element.addEventListener('pointercancel', this._onPointerEnd)
        this.element.addEventListener('keydown', this._onKeyDown)
        this.element.addEventListener('click', this._onClick)
    }
}

export const OptionWheel = callWithOptionalProps(UIOptionWheel)
