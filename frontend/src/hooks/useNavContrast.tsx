import { useEffect, useState } from 'react'

const useNavContrast = () => {
    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        const navHeight = 50
        let ticking = false

        const checkContrast = () => {
            ticking = false

            const localIsDark = localStorage.getItem('isDark') === 'true'
            const sections = document.querySelectorAll<HTMLElement>('[data-bg]')
            let activeDark = localIsDark // start with local dark mode state

            sections.forEach(section => {
                const rect = section.getBoundingClientRect()

                // If the navbar overlaps this section
                if (rect.top <= navHeight && rect.bottom >= navHeight) {
                    const bg = section.getAttribute('data-bg')
                    // Section takes priority over global preference
                    if (bg === 'dark') activeDark = true
                    else if (bg === 'light') activeDark = false
                }
            })

            setIsDark(activeDark)
        }

        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(checkContrast)
                ticking = true
            }
        }

        // Watch scroll
        window.addEventListener('scroll', onScroll)
        // Initial check
        checkContrast()

        // Watch for manual localStorage changes (dark mode toggle)
        window.addEventListener('storage', checkContrast)

        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('storage', checkContrast)
        }
    }, [])

    return isDark
}

export default useNavContrast