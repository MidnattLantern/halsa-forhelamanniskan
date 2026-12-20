// This component will replace all repeated formatters across most pages
// Debt: This component cannot tell what level the header should be, it's hardcoded as h4 and assumes each page use three levels before this

import Styles from "./ArticleParagraph.module.scss"
import type { IArticleParagraph } from "@/models/article-paragraph"

function ArticleParagraph({
    content
} : {
    content: IArticleParagraph
}) {

    // Common paragraph
    if (typeof content === 'string') return <p className={Styles.common}>{content}</p>

    // Formatted
    if (typeof content === 'object') {

        if (content.type === 'uList') return <section className={Styles.uList}>
            <h4>{content.uListHeading}</h4>
            <ul>
                {content.uListContent.map((content, index) => (
                    <li key={index}>{content}</li>
                ))}
            </ul>
        </section>
        
        if (content.type === 'url') return <a className={Styles.url} href={content.urlString} target="_blank">{content.friendlyUrlString}</a>

        if (content.type === 'decorated') {
            switch(content.decoration) {
                case 'strong':
                    return <strong className={Styles.decoratedStrong}>{content.text}</strong>
                case 'strikethrough':
                    return <s className={Styles.decoratedStrikethrough}>{content.text}</s>
                case 'underline':
                    return <u className={Styles.decoratedUnderline}>{content.text}</u>
                case 'italic':
                    return <i className={Styles.decoratedItalic}>{content.text}</i>
            }
        }
    }
}

export default ArticleParagraph