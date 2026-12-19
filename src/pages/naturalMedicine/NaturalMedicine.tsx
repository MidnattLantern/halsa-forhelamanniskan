import Styles from "./NaturalMedicine.module.scss"
import { Route, Routes } from "react-router"
import naturalMedicineDataRaw from "@/content/natural-medicine.json"
import type {
    INaturalMedicine
} from "@/models/natural-medicine"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import RecipeCard from "@/components/recipeCard/RecipeCard"

function DisplayPage() {
    const naturalMedicineData = naturalMedicineDataRaw as INaturalMedicine[]

    return (
        <>
            <section>
                <h2>Förkylning & Naturlig behandling</h2>
                {naturalMedicineData.map((section, index) => (
                    <section key={index} className={Styles.container}>
                        <h3>{section.name}</h3>
                        {section.effectsSection?.map((content, index) => (
                            <ArticleParagraph key={index} content={content}/>
                        ))}
                        {section.recipeSection && <RecipeCard ingredients={section.recipeSection} instructions={section.recipeInstructionsSection}/>}
                        {section.treatmentInstructionsSection?.map((content, index) => (
                            <ArticleParagraph key={index} content={content}/>
                        ))}
                    </section>
                ))}
            </section>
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