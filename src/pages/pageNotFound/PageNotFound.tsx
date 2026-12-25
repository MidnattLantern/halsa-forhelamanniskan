import { NavLink } from "react-router"
import Styles from "./PageNotFound.module.scss"
import { useEffect } from "react"

function PageNotFound() {
    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <div className={Styles.container}>
            <h2>404</h2>
            <p>Det verkar som att sidan du försöker nå inte finns. Kontrollera att du har angett rätt adress.</p>
            <NavLink to={'/'}><span>Tillbaka till huvudmenyn</span></NavLink>
        </div>
    )
}

export default PageNotFound