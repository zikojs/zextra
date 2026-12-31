import { UIElement, tags } from "ziko/dom";
import { useState } from "ziko/hooks";
import { clamp } from "ziko/math/utils";
// import Heart from "ziko-lucide/heart" 
// import Star from "ziko-lucide/star" 

class UIRatingInput extends UIElement{
    constructor(...icons){
        super({element : 'div', name : 'rating_input'})
        const [currentValue, updateValue, controller] = useState(0)
        this.controller = controller
        Object.assign(this.cache, {
            state : {
                current : currentValue, 
                update : updateValue
            }, 
            disabled : false,
            min : 0, 
            max : icons.length
        })
        this.setAttr({
            role : 'radiogroup',
            'aria-label' : 'Rating',
            tabindex : '0',
            'aria-valuemin' : '0',
            'aria-valuemax' : String(this.cache.max),
            'aria-valuenow' : '0',
        })
        this.add(...icons)
        update_viusal(this.icons, 0)
        this.element.addEventListener('keydown', event => this._handleKeyDown(event))
    }
    get icons(){
        return this.items.map(n => n.items[0])
    }
    get value(){
        return +this.cache.state.current().value
    }
    get current_state(){
        return this.cache.state.current
    }
    get min(){
        return this.cache.min;
    }
    get max(){
        return this.cache.max;
    }
    add(...icons){
        icons.forEach(icon => {
            const index = this.icons.length
            const wrapper = icon_wrapper(icon, index)
            this.append(wrapper)
            this._bindIcon(icon, index)
        })
        this.cache.max = this.icons.length
        this.setAttr({
            'aria-valuemax': String(this.cache.max)
        })
        update_viusal(this.icons, this.value)
        return this
    }
    onChange(callback){
        this.on('value-changed', e=> callback(e.detail.value))
        return this
    }
    disable(){
        if (this.cache.disabled) return this
        this.cache.disabled = true
        this.setAttr({
            tabindex: '-1',
            'aria-disabled': 'true'
        })
        this.items.forEach(item => item.setAttr({ tabindex: '-1' }))
        return this
    }
    enable(){
        if (!this.cache.disabled) return this
        this.cache.disabled = false
        this.setAttr({
            tabindex: '0',
            'aria-disabled': 'false'
        })
        return this
    }
    setValue(value){
        if (this.cache.disabled) return this
        const nextValue = Number.isFinite(Number(value))
            ? clamp(Math.round(Number(value)), this.min, this.max)
            : this.min
        const previousValue = this.value
        this.cache.state.update(nextValue)
        update_viusal(this.icons, nextValue)
        this.setAttr({ 'aria-valuenow': String(nextValue) })
        if (previousValue !== nextValue) {
            this.emit('value-changed', { value: nextValue })
        }
        return this
    }
    increment(n = 1){
        if (!Number.isFinite(Number(n))) return this
        return this.setValue(this.value + Math.round(Number(n)))
    }
    decrement(n = 1){
        if (!Number.isFinite(Number(n))) return this
        return this.setValue(this.value - Math.round(Number(n)))
    }
    _bindIcon(icon, index){
        const wrapper = icon.element?.parentElement
        if (!wrapper) return

        wrapper.addEventListener('pointerenter', () => {
            if (this.cache.disabled) return
            update_viusal(this.icons, index + 1)
            icon.element.style.transform = 'scale(1.2)'
        })
        wrapper.addEventListener('pointerleave', () => {
            update_viusal(this.icons, this.value)
            icon.element.style.transform = ''
        })
        wrapper.addEventListener('click', () => {
            if (this.cache.disabled) return
            this.setValue(index + 1)
        })
        wrapper.addEventListener('dblclick', () => {
            if (this.cache.disabled) return
            this.setValue(index)
        })
    }
    _handleKeyDown(event){
        if (this.cache.disabled) return
        if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
            event.preventDefault()
            this.increment()
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
            event.preventDefault()
            this.decrement()
        } else if (event.key === 'Home') {
            event.preventDefault()
            this.setValue(this.min)
        } else if (event.key === 'End') {
            event.preventDefault()
            this.setValue(this.max)
        }
    }
}

const icon_wrapper = (icon, index) => tags.span({
    'data-value': index + 1
}, icon).setAttr({
    role : 'radio',
    'aria-checked' : false,
    tabindex : '-1',
    'aria-label': String(index + 1)
}).style({ cursor : 'pointer' })

const update_viusal=(icons, count)=>{
    const safeCount = Number.isFinite(Number(count)) ? Number(count) : 0
    icons.forEach((icon, index)=>{
        const active = index < safeCount
        icon.style({
            fill : active ? '#e63946' : '#777',
            color : active ? '#e63946' : '#777'
        })
        icon.setAttr({
            'aria-hidden': 'true'
        })
        icon.element?.querySelectorAll('svg, path').forEach(node => {
            node.style.fill = active ? '#e63946' : 'none'
            node.style.stroke = active ? '#e63946' : '#777'
        })
        const wrapper = icon.element?.parentElement
        if (wrapper) {
            wrapper.setAttribute('aria-checked', String(active))
        }
    })
}

const RatingInput = (...icons) => new UIRatingInput(...icons)
export{
    UIRatingInput,
    RatingInput
}