import Styles from "./FirstAidKit.module.scss"
import { Route, Routes } from "react-router"
import firstAidKitDataRaw from "@/content/firstAid/first-aid-kit.json"
import firstAidKitRecipeDataRaw from "@/content/firstAid/recipe.json"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import type { IFirstAid, IRecipe } from "@/models/first-aid"
import RecipeCard from "@/components/recipeCard/RecipeCard"
import { useEffect } from "react"

function DisplayPage() {
    const firstAidKitData = firstAidKitDataRaw as IFirstAid[]
    const firstAidKitRecipeData = firstAidKitRecipeDataRaw as IRecipe[]

    useEffect(() => {
        window.scrollTo(0,0)
    }, [])

    return (
        <div className={Styles.container}>
            <h2>Första hjälpen kit</h2>
            {firstAidKitData.map((section, index) => (
                <ArticleParagraph key={index} content={section}/>
            ))}
            {firstAidKitRecipeData.map((recipe, index) => (
                <details key={index}>
                    <summary>{recipe.name}</summary>
                    <RecipeCard ingredients={recipe.recipeSection} instructions={recipe.recipeInstructionsSection} />
                    <div className={Styles.treatmentInstructionsSection}>
                        {recipe.treatmentInstructionsSection?.map((instruction, index) => (
                            <ArticleParagraph key={index} content={instruction} />
                        ))}
                    </div>
                </details>
            ))}
        </div>
    )
}

function FirstAidKit() {

    return (
        <Routes>
            <Route index element={<DisplayPage/>}/>
        </Routes>
    )
}

export default FirstAidKit