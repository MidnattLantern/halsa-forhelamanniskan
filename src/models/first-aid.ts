export type IFirstAid = {
    type: "uList",
    uListHeading: string,
    uListContent: string[]
}

type IUListFormat = {
    type: "uList",
    uListHeading?: string,
    uListContent: string[]
}

type IUrlFormat = {
    type: "url",
    urlString: string,
    friendlyUrlString: string
}

export type IRecipeSection = {
    item: string,
    volume: string
}

type IDecorated = {
    type: "decorated",
    decoration: "strong" | "strikethrough" | "underline" | "italic",
    text: string
}

export type IRecipe = {
    name: string,
    effectsSection?: string[] | IUListFormat[] | IUrlFormat[] | IDecorated[],
    recipeSection?: IRecipeSection[],
    recipeInstructionsSection?: string[],
    treatmentInstructionsSection?:  string[] | IUListFormat[] | IUrlFormat[] | IDecorated[]
}