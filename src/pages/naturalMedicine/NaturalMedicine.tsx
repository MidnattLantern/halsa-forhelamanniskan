import Styles from "./NaturalMedicine.module.scss"
import { Route, Routes } from "react-router"
import naturalMedicineDataRaw from "@/content/natural-medicine.json"
import type {
    INaturalMedicine
} from "@/models/natural-medicine"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import RecipeCard from "@/components/recipeCard/RecipeCard"
import { useEffect } from "react"

function DisplayPage() {
    const naturalMedicineData = naturalMedicineDataRaw as INaturalMedicine[]

    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <>
            <div className={Styles.container}>
                <h2>Förkylning & Naturlig behandling</h2>
                {naturalMedicineData.map((section, index) => (
                    <details open={false} key={index}>
                        <summary>{section.name}</summary>
                        {section.effectsSection && <div className={Styles.effectsInstructionsSection}>
                            {section.effectsSection.map((content, index) => (
                                <ArticleParagraph key={index} content={content}/>
                            ))}
                        </div>}
                        {section.recipeSection && <RecipeCard ingredients={section.recipeSection} instructions={section.recipeInstructionsSection}/>}

                        {section.treatmentInstructionsSection && <div className={Styles.effectsInstructionsSection}>
                            {section.treatmentInstructionsSection.map((content, index) => (
                                <ArticleParagraph key={index} content={content}/>
                            ))}
                        </div>}
                    </details>
                ))}
            </div>
        </>
    )
}

function NaturalMedicine() {

    return (
        <Routes>
            <Route index element={<DisplayPage/>}/>
        </Routes>
    )
}

export default NaturalMedicine