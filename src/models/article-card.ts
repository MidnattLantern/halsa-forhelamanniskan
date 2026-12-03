import type { IArticleParagraph } from "./article-paragraph"

type IPhotoCredit = {
    name: string,
    nameUrl: string,
    source: string,
    sourceUrl: string
}

export type IArticleCardContent = {
    title: string,
    photoUrl: string,
    photoCredit: IPhotoCredit,
    paragraphs: IArticleParagraph[]
}