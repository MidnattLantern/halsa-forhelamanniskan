import Styles from "./ArticleCardPage.module.scss"
import { NavLink, useParams } from "react-router"
import type { IArticleCardContent } from "@/models/article-card"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"

function ArticleCardPage({
    content,
    returnLinkDestination
}: {
    content: IArticleCardContent[],
    returnLinkDestination?: null |string
}) {
    const params = useParams()
    const articleItem = content[Number(params.id)] as IArticleCardContent
    window.scrollTo(0, 0)

    if (!articleItem) {
        return (
            <div className={Styles.error}>
                <h3>Inget innehåll hittades</h3>
                <p>Det verkar som att artikeln du försöker nå inte finns. Kontrollera att du har angett rätt adress.</p>
                {returnLinkDestination && <NavLink to={returnLinkDestination}>Tillbaka</NavLink>}
            </div>
        )
    }

    return (
        <>
        {returnLinkDestination && <NavLink to={returnLinkDestination}>Tillbaka</NavLink>}
            <article className={Styles.article}>
                <h3>{articleItem.title}</h3>
                <figure>
                    <img src={articleItem.photoUrl} alt={`Representativ bild för ${articleItem.title}`} width={300}/>
                    <figcaption>
                        <span>Foto av <a href={articleItem.photoCredit.nameUrl} target="_blank">{articleItem.photoCredit.name}</a></span>
                        <br/>
                        <span>Från <a href={articleItem.photoCredit.sourceUrl} target="_blank">{articleItem.photoCredit.source}</a></span>
                    </figcaption>
                </figure>
                <ul>
                    {articleItem.paragraphs.map((paragraph, index) => (
                        <ArticleParagraph key={index} content={paragraph} />
                    ))}
                </ul>
            </article>
        {returnLinkDestination && <NavLink to={returnLinkDestination}>Tillbaka</NavLink>}
        </>
    )
}

export default ArticleCardPage