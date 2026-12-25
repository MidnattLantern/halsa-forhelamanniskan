import Styles from "./ArticleCardPage.module.scss"
import { NavLink, useParams } from "react-router"
import type { IArticleCardContent } from "@/models/article-card"
import ArticleParagraph from "@/components/articleParagraph/ArticleParagraph"
import RoundArrow from "@/assets/round-arrow.svg?react"

function ReturnLink({returnLinkDestination}: {returnLinkDestination: string}) {
    return <NavLink to={returnLinkDestination} className={Styles.returnLink}><RoundArrow/><span>Tillbaka</span></NavLink>
}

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
            <div className={Styles.doesNotExist}>
                <h3>Inget innehåll hittades</h3>
                <p>Det verkar som att artikeln du försöker nå inte finns. Kontrollera att du har angett rätt adress.</p>
                {returnLinkDestination && <ReturnLink returnLinkDestination={returnLinkDestination}/>}
            </div>
        )
    }

    return (
        <>
            <article className={Styles.container}>
                {returnLinkDestination && <ReturnLink returnLinkDestination={returnLinkDestination}/>}
                <div className={Styles.articleCardContainer}>
                    <img className={Styles.photoAsBackground} src={articleItem.photoUrl} alt={`Dekorativ bakgrundsbild för ${articleItem.title}`} width={300}/>
                    <section>
                        <h3>{articleItem.title}</h3>
                        <figure>
                            <img src={articleItem.photoUrl} alt={`Representativ bild för ${articleItem.title}`} width={300}/>
                            <figcaption>
                                <span>Foto av <a href={articleItem.photoCredit.nameUrl} target="_blank">{articleItem.photoCredit.name}</a></span>
                                <br/>
                                <span>Från <a href={articleItem.photoCredit.sourceUrl} target="_blank">{articleItem.photoCredit.source}</a></span>
                            </figcaption>
                        </figure>
                    </section>
                    <div className={Styles.articlesSection}>
                        {articleItem.paragraphs.map((paragraph, index) => (
                            <ArticleParagraph key={index} content={paragraph} />
                        ))}
                    </div>
                </div>
                {returnLinkDestination && <ReturnLink returnLinkDestination={returnLinkDestination}/>}
            </article>
        </>
    )
}

export default ArticleCardPage