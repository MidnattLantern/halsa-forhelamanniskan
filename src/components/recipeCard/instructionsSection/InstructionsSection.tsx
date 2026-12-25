import Styles from "./InstructionsSection.module.scss"

function InstructionsSection({
    content
} : {
    content: string[]
}) {
    return (
        <section className={Styles.container}>
            <h5>Gör så här</h5>
            <ul>
                {content.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                ))}
            </ul>
        </section>
    )
}

export default InstructionsSection