import IngredientsSection from "./ingredientsSection/IngredientsSection"
import InstructionsSection from "./instructionsSection/InstructionsSection"
import Styles from "./RecipeCard.module.scss"

type IIngredients = {
    item: string,
    volume: string
}

function RecipeCard({
    ingredients,
    instructions
} : {
    ingredients?: IIngredients[],
    instructions?: string[]
}) {

    return (
        <div className={Styles.container}>
            {ingredients && <IngredientsSection content={ingredients}/>}
            {instructions && <InstructionsSection content={instructions}/>}
        </div>
    )
}

export default RecipeCard