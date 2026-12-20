import Styles from "./HerbsForService.module.scss"
import { Route, Routes } from "react-router"
import overviewDataRaw from "@/content/herbsForService/overview.json"
import classificationDataRaw from "@/content/herbsForService/classification.json"
import herbRecipesDataRaw from "@/content/herbsForService/herb-recipes.json"
import floraDataRaw from "@/content/herbsForService/flora.json"
import type { IRecipe, IOverview } from "@/models/herbs-for-service"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import RecipeCard from "@/components/recipeCard/RecipeCard"

type IFloraData = {
    type: "uList",
    uListHeading: string,
    uListContent: string[]
}

type IClassificationData = {
    type: "uList",
    uListHeading: string,
    uListContent: string[]
}

function DisplayPage() {
    const overviewData = overviewDataRaw as IOverview[]
    const classificationData = classificationDataRaw as IClassificationData[]
    const herbRecipesData = herbRecipesDataRaw as IRecipe[]
    const floraData = floraDataRaw as IFloraData[]

    return (
        <>
            <h2>Örter till människans tjänst</h2>
            <div className={Styles.container}>
                <section>
                    {overviewData.map((overview, index) => (
                        <ArticleParagraph key={index} content={overview}/>
                    ))}
                </section>

                <section className={Styles.classificationSection}>
                    <h3>Klassificering av örter efter användningsområde</h3>
                    {classificationData.map((classification, index) => (
                        <details key={index}>
                            <summary>{classification.uListHeading}</summary>
                            <ul>
                                {classification.uListContent.map((classification, index) => (
                                    <li key={index}>{classification}</li>
                                ))}
                            </ul>
                        </details>
                    ))}
                </section>

                <section>
                    <h3>Recept</h3>
                    {herbRecipesData.map((herbRecipe, index) => (
                        <div key={index}>
                            <h4>{herbRecipe.name}</h4>
                            {/* <ul>
                                {herbRecipe.ingredients.map((ingredient, index) => (
                                    <li key={index}>{ingredient}</li>
                                ))}
                            </ul>
                            <ul>
                                {herbRecipe.instructions.map((instruction, index) => (
                                    <li key={index}>{instruction}</li>
                                ))}
                            </ul> */}
                            <RecipeCard ingredients={herbRecipe.recipeSection} instructions={herbRecipe.recipeInstructionsSection}/>

                        </div>
                    ))}
                </section>

                <section className={Styles.floraSection}>
                    <h3>Flora</h3>
                    {floraData.map((flora, index) => (
                        <details key={index}>
                            <summary>{flora.uListHeading}</summary>
                            <ul>
                            {flora.uListContent.map((liContent, index) => (
                                <li key={index}>{liContent}</li>
                            ))}
                            </ul>
                        </details>
                    ))}
                </section>
            </div>
        </>
    )
}

function HerbsForService() {

    return (
        <Routes>
            <Route index element={<DisplayPage/>}/>
        </Routes>
    )
}

export default HerbsForService