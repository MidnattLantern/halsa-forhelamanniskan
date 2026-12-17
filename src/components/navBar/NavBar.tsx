import { useState } from "react"
import Styles from "./NavBar.module.scss"
import { NavLink } from "react-router"
import RoundArrow from "@/assets/round-arrow.svg?react"
import Textlogo from "@/assets/textlogo.svg?react"

function NavLinks() {
    return <ul>
        <li><NavLink to="atta-halsonycklar">Åtta hälsonycklar</NavLink></li>
        <li><NavLink to="om-oss">Om oss</NavLink></li>
        <li><NavLink to="naturlig-behandling">Naturlig behandling</NavLink></li>
        <li><NavLink to="missbruk">Missbruk</NavLink></li>
        <li><NavLink to="halsa-for-nervsystemet">Hälsa för nervsystemet</NavLink></li>
        <li><NavLink to="orter-till-manniskans-tjänst">Örter till människans tjänst</NavLink></li>
        <li><NavLink to="forsta-hjalpen-kit">Första hjälpen kit</NavLink></li>
    </ul>
}

/** Allowing the user to navigate across pages
 * Usable as header and as a component in a page (by default), both share the same component here, making one change automatically universal across every page that utulize this.
 */
function NavBar({
    asHeader = false
} : {
    asHeader? : boolean
}) {
    const [asHeaderExpanded, setAsHeaderExpanded] = useState<boolean>(false)

    function handleToggleShowNavBar() {
        setAsHeaderExpanded(!asHeaderExpanded)
    }

    function handleHideNavBar() {
        setAsHeaderExpanded(false)
        document.getElementById("navBarTabDestination")?.focus() // Specify element to focus for better UX for a11y
    }

    if (asHeader) return (
        <header className={`${Styles.asHeaderContainer} ${!asHeaderExpanded ? Styles.asHeaderContainerNoEvents : undefined}`} onClick={asHeaderExpanded ? handleHideNavBar : undefined}>
            <button onClick={handleToggleShowNavBar} className={`${Styles.toggleNavBarButton} ${asHeaderExpanded ? Styles.toggleNavBarButtonExpanded : ""}`}>
                <span className={Styles.logoA11y}>Hälsa</span>
                <Textlogo className={Styles.expandButtonLogo}/>
                <RoundArrow className={`${Styles.roundArrow} ${asHeaderExpanded ? Styles.roundArrowIsExpanded : undefined}`}/>
            </button>
            <nav className={asHeaderExpanded ? Styles.navIsVisible : Styles.navIsHidden}>
                <h1><NavLink to="/">Hälsa</NavLink></h1>
                <NavLinks/>
            </nav>
        </header>
    )

    return (
        <div className={Styles.asGenericContainer}>
            <NavLinks/>
        </div>
    )
}

export default NavBar