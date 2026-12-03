import { type IArticleParagraph } from "@/models/article-paragraph"

type IUrl = {
    type: "url",
    urlString: string,
    friendlyUrlString: string
}

type IUListFormat = {
    type: "uList",
    uListHeading: string,
    uListContent: string[]
}

type IPhotoCredit = {
    name: string,
    nameUrl: string,
    source: string,
    sourceUrl: string
}

export type IOverview = string | IUListFormat | IUrl

export type IAddictiveSubstance = {
    title: string,
    photoUrl: string,
    photoCredit: IPhotoCredit,
    paragraphs: IArticleParagraph[]
}

export type IReplacement = string | IUListFormat | IUrl