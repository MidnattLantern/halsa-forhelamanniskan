import { NavLink } from "react-router"
import Styles from "./ArticleCardPreview.module.scss"

type IContent = {
    title: string,
    photoUrl: string,
    photoCredit: {
        name: string,
        nameUrl: string,
        source: string,
        sourceUrl: string
    }
}

function ArticleCardPreview({
    content,
    index
} : {
    content: IContent,
    index: number
}) {
    return (
        <div className={Styles.container}>
            <div className={Styles.articleCardContainer}>
                <img className={Styles.photoAsBackground} src={content.photoUrl} alt={`Dekorativ bakgrundsbild för ${content.title}`} width={300}/>
                <section>
                    <h3>{content.title}</h3>
                    <figure>
                        <img src={content.photoUrl} alt={`Representativ bild för ${content.title}`} width={300}/>
                        <figcaption>
                            <span>Foto av <a href={content.photoCredit.nameUrl} target="_blank">{content.photoCredit.name}</a></span>
                            <br/>
                            <span>Från <a href={content.photoCredit.sourceUrl} target="_blank">{content.photoCredit.source}</a></span>
                        </figcaption>
                    </figure>
                    <NavLink to={String(index)} className={Styles.readMoreLink}><span>Läs mer</span></NavLink>
                </section>
            </div>
        </div>
    )
}

export default ArticleCardPreview