import Styles from "./EightHealthKeys.module.scss"
import { Route, Routes } from "react-router"
import healthKeyDataRaw from "@/content/health-keys.json"
import ArticleCardPage from "@/components/articleCard/articleCardPage/ArticleCardPage"
import ArticleCardPreview from "@/components/articleCard/articleCardPreview/ArticleCardPreview"
import type { IHealthKey } from "@/models/health-keys"
import { useEffect } from "react"

function DisplayPage({
    healthKeyData
} : {
    healthKeyData: IHealthKey[]
}) {

    return (
        <div className={Styles.articlesContainer}>
            {healthKeyData.map((healthKey, index) => (
                <ArticleCardPreview key={index} content={healthKey} index={index}/>
            ))}
        </div>
    )
}

function EightHealthKeys() {
    const healthKeyData = healthKeyDataRaw as IHealthKey[]

    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <>
            <h2 className={Styles.heading}>Åtta Hälsonycklar</h2>
            <Routes>
                <Route index element={<DisplayPage healthKeyData={healthKeyData}/>}/>
                <Route path="/:id" element={<ArticleCardPage content={healthKeyData} returnLinkDestination="/atta-halsonycklar"/>}/>
            </Routes>
        </>
    )
}

export default EightHealthKeys