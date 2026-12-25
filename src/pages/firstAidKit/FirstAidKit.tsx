import Styles from "./FirstAidKit.module.scss"
import { Route, Routes } from "react-router"
import firstAidKitDataRaw from "@/content/firstAid/first-aid-kit.json"
import firstAidKitRecipeDataRaw from "@/content/firstAid/recipe.json"
import WebResourcesDataRaw from "@/content/firstAid/web-resources.json"
import BookResourcesDataRaw from "@/content/firstAid/book-resources.json"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import type { IFirstAid, IRecipe } from "@/models/first-aid"
import RecipeCard from "@/components/recipeCard/RecipeCard"
import { useEffect } from "react"
import type { IArticleParagraph } from "@/models/article-paragraph"

function DisplayPage() {
    const firstAidKitData = firstAidKitDataRaw as IFirstAid[]
    const firstAidKitRecipeData = firstAidKitRecipeDataRaw as IRecipe[]
    const WebResourcesData = WebResourcesDataRaw as IArticleParagraph[]
    const BookResourcesData = BookResourcesDataRaw as IArticleParagraph[]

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

            <section>
                <h3>Lästips på hemsidor</h3>
                {WebResourcesData.map((link, index) => (
                    <ArticleParagraph key={index} content={link}/>
                ))}
            </section>

            <section>
                <h3>Lästips på böcker</h3>
                {BookResourcesData.map((link, index) => (
                    <ArticleParagraph key={index} content={link}/>
                ))}
            </section>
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