type IUrl = {
    type: "url",
    urlString: string,
    friendlyUrlString: string
}

type IDecorated = {
    type: "decorated",
    decoration: "strong" | "strikethrough" | "underline" | "italic",
    text: string
}

type IUListFormat = {
    type: "uList",
    uListHeading?: string,
    uListContent: string[]
}

export type IRecipeSection = {
    item: string,
    volume: string
}

export type IOverview = string | IUListFormat | IUrl
export type IClassification = string | IUListFormat | IUrl
export type IFlora = string | IUListFormat | IUrl

export type IRecipe = {
    name: string,
    effectsSection?: string[] | IUListFormat[] | IUrl[] | IDecorated[],
    recipeSection?: IRecipeSection[],
    recipeInstructionsSection?: string[],
    treatmentInstructionsSection?:  string[] | IUListFormat[] | IUrl[] | IDecorated[]
}