import Styles from "./InstructionsSection.module.scss"

function InstructionsSection({
    content
} : {
    content: string[]
}) {
    return (
        <section className={Styles.container}>
            <h4>Gör så här</h4>
            <ul>
                {content.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                ))}
            </ul>
        </section>
    )
}

export default InstructionsSection