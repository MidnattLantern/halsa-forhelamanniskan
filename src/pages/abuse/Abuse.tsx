import Styles from "./Abuse.module.scss"
import { Route, Routes } from "react-router"
import overviewDataRaw from "@/content/abuse/overview.json"
import addictiveSubstancesDataRaw from "@/content/abuse/addictive-substances.json"
import replacementsDataRaw from "@/content/abuse/replacements.json"
import type { IAddictiveSubstance, IOverview, IReplacement } from "@/models/abuse"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import ArticleCardPage from "@/components/articleCard/articleCardPage/ArticleCardPage"
import ArticleCardPreview from "@/components/articleCard/articleCardPreview/ArticleCardPreview"
import { useEffect } from "react"

function DisplayPage() {
    const overviewData = overviewDataRaw as IOverview[][] // consider rewriting the format as a paragraph
    const addictiveSubstancesData = addictiveSubstancesDataRaw as IAddictiveSubstance[]
    const replacementsData = replacementsDataRaw as IReplacement[]

    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <div className={Styles.displayPageContainer}>
            <div className={Styles.section}>
                {overviewData.map((overviewsection, index) => (
                    <div key={index}>
                        {overviewsection.map((subOverview, index) => (
                            <ArticleParagraph key={index} content={subOverview}/>
                        ))}
                    </div>
                ))}
            </div>
            <div className={`${Styles.articlesContainer} ${Styles.displayPageContainer}`}>
                {addictiveSubstancesData.map((substance, index) => (
                    <ArticleCardPreview key={index} content={substance} index={index}/>
                ))}
            </div>
            <div className={Styles.displayPageContainer}>
                {replacementsData.map((replacement, index) => (
                    <ArticleParagraph key={index} content={replacement}/>
                ))}
            </div>
        </div>
    )
}

function Abuse() {
    const addictiveSubstancesData = addictiveSubstancesDataRaw as IAddictiveSubstance[]

    return (
        <>
            <h2>Missbruk</h2>
            <Routes>
                <Route index element={<DisplayPage/>}/>
                <Route path="/:id" element={<ArticleCardPage content={addictiveSubstancesData} returnLinkDestination="/missbruk"/>}/>
            </Routes>
        </>
    )
}

export default Abuse