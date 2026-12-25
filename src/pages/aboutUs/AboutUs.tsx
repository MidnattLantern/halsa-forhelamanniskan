import Styles from "./AboutUs.module.scss"
import { Route, Routes } from "react-router"
import aboutUsDataRaw from "@/content/about-us.json"
import type { IAboutUs } from "@/models/about-us"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import { useEffect } from "react"

function DisplayPage() {
    const aboutUsData = aboutUsDataRaw as IAboutUs

    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <>
            <section className={Styles.container}>
                <h2>Om oss</h2>
                {aboutUsData.map((aboutPoint, index) => (
                    <ArticleParagraph key={index} content={aboutPoint}/>
                ))}
            </section>
        </>
    )
}

function AboutUs() {

    return (
        <Routes>
            <Route index element={<DisplayPage/>}/>
        </Routes>
    )
}

export default AboutUs