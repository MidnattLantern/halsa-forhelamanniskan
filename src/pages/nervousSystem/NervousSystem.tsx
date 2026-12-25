import Styles from "./NervousSystem.module.scss"
import { Route, Routes } from "react-router"
import nervousSystemDataRaw from "@/content/nervous-system.json"
import type { INervousSystem } from "@/models/nervous.system"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import { useEffect } from "react"

function DisplayPage() {
    const nervousSystemData = nervousSystemDataRaw as INervousSystem[]

    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <>
            <div className={Styles.container}>
                <h2>Hälsa för nervsystemet</h2>
                {nervousSystemData.map((nervousSection, index) => (
                    <section key={index} className={Styles.nervousContainer}>
                        <h3>{nervousSection.heading}</h3>
                        <div key={index} className={Styles.nervousSection}>
                            {nervousSection.textContent.map((content, index) => (
                                <ArticleParagraph key={index} content={content}/>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    )
}

function NervousSystem() {
    
    return (
        <Routes>
            <Route index element={<DisplayPage/>}/>
        </Routes>
    )
}

export default NervousSystem