import { tags } from 'ziko/dom'
import { OptionWheel } from 'zextra/inputs'

export default function Page() {
    const { h1, main, p, section } = tags
    const items = [
        'ziko-jsx', 'ziko-server', 'ziko-tgl', 'zextra', 'mdzjs', 'numz',
        'ziko-i18n', 'zikofy', 'ziko-wrapper', 'ziko-lucide', 'ufbr', 'ziko-atropos'
    ]
    const selection = p('Selected: ziko-tgl')

    const wheel = OptionWheel({
        label: 'Choose a ZikoJS package',
        items,
        defaultSelected: 2,
        fontSize: 3,
        spacing: 1.4,
        blur: 1.5,
        fade: 0.2,
        curve :100,
        onChange: (index, item) => {
            selection.element.textContent = `Selected: ${item} (${index + 1} of ${items.length})`
        }
    }).style({ height: '100%' })

    return main({
        style: {
            position: 'relative',
            boxSizing: 'border-box',
            display: 'grid',
            placeItems: 'center',
            height: '100vh',
            minHeight: '400px',
            overflow: 'hidden',
            background: '#09090b',
            color: '#fafafa',
            fontFamily: 'system-ui, sans-serif'
        }
    },
        h1({
            style: {
                position: 'absolute',
                top: '0.75rem',
                zIndex: 1,
                margin: 0,
                fontSize: '1rem',
                opacity: 0.6
            }
        }, 'Option Wheel'),
        p({
            style: {
                position: 'absolute',
                top: '2.5rem',
                zIndex: 1,
                margin: 0,
                fontSize: '0.75rem',
                opacity: 0.6
            }
        }, 'Drag, scroll, click, or use the arrow keys to choose a package.'),
        section({
            style: {
                position: 'relative',
                width: 'min(100%, 465px)',
                height: '100%',
                overflow: 'hidden',
                background: '#090909'
            }
        },
            wheel
        ),
        selection.style({
            position: 'absolute',
            bottom: '0.75rem',
            zIndex: 1,
            margin: 0,
            fontSize: '0.75rem',
            opacity: 0.6
        })
    )
}
