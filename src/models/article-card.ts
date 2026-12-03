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
    paragraphs: string [] // consider turning this into the univerally common/ formatted paragraph
}