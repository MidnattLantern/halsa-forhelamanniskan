import Styles from "./IngredientsSection.module.scss"

type IIngredients = {
    item: string,
    volume: string
}

function IngredientsSection({
    content
} : {
    content: IIngredients[]
}) {
    return (
        <table className={Styles.container}>
            <caption>Detta behöver du</caption>
            <thead>
                <tr>
                    <td>Ingrediens</td>
                    <td>Volym</td>
                </tr>
            </thead>
            <tbody>
                {content.map((recipe, index) => (
                    <tr key={index}>
                        <td>{recipe.item}</td>
                        <td>{recipe.volume}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default IngredientsSection