# Hälsa För Hela Människan
[halsa-forhelamanniskan.se](http://halsa-forhelamanniskan.se/)

## Table of contents
- [About](#about)
- [Volunteers](#volunteers)
- [Codebase](#codebase)
- [Technical debt & better ideas](#technical-debt--better-ideas)
- [Deployment](#deployment)
- [Acknowledgements](#acknowledgements)

## About
Hälsa För Hela Människan is an initiative with the mission to spread lifestyle advice that may enhance your quality of life through educational articles or external resources. Some advice are influenced by the practices of the Seventh-day Adventist Church, while most content is universally relevant regardless of religious belief or lack thereof.

## Volunteers

### Who can contribute?
Hälsa För Hela Människan is an initiative of a community of the Seventh-day Adventist Church. Contributions are welcome from everyone, regardless of religious belief or lack thereof. Volunteers join for many reasons: some are motivated by faith, others by the chance to build their skills as web developers, or by a mix of both.
All contributors are treated with equal respect, and no particular belief or religious practice is required to participate. If you'd like to participate, send an email to [info@halsa-forhelamanniskan.se](info@halsa-forhelamanniskan.se).

### Web developer(s) & Designer(s)
- Alma Isaksson

### Logo design
- Robert

### Content writer(s)
- Ellen Ljungberg
- Gabriel Stefan Kémenes

### Source code ownership
This project is currently under Alma Isaksson's Github account. If you're a web-developer interested to carry the ownership, communicate with the development team and inform [info@halsa-forhelamanniskan.se](info@halsa-forhelamanniskan.se).

## Codebase
The codebase is built with React for Vite. Most code is written in TypeScript, and styling is modular with SASS. In order to contribute, you'll need a solid understanding with TypeScript and the React framework. If you're already familiar with CSS, SASS should be easy to pick up.

### Language(s)
While the content is written in Swedish, the codebase and its documentation is written in english. ´index.html´'s lang attribute must be set to `se` (Swedish).

### Routing
This project use hash-routing with the react-dom and react-router node packages. main.tsx wrapped the `<App/>` within the `<HashRouter>`, so this is univeral across every DOM within App.tsx. Routing are specified inside each page-component within the "pages" directory. Those consist of two parts: the page display, and the page export. The "page display" render the DOM content related to that page on that route level. The "page export" wrap the current route level (index) and its children. This is repeated across all pages, and a practice to follow even if said page does not intend to feature children.
```tsx
function DisplayPage() {
    return (
        <p>This is my page</p>
        <NavLink to="my-page-child-1">Go to my page 1<NavLink/>
        <NavLink to="my-page-child-2">Go to my page 2<NavLink/>
        <NavLink to="my-page-child-3">Go to my page 3<NavLink/>
    )
}

function MyPage() {
    return (
        <Routes>
            <Route index element={<DisplayPage/>}/>
            <Route path="my-page-child-1" element={<MyPageChild1/>}/>
            <Route path="my-page-child-2" element={<MyPageChild2/>}/>
            <Route path="my-page-child-3" element={<MyPageChild3/>}/>
        </Routes>
    )
}

export default MyPage
```

### Storing content
Any content written by the content writers live as json data inside the content directory. Depending on the subject, the overall structure of a json file may vary across the subject. Because each json data doesn't follow a shared convention, the overall structure may vary. The structure of a json is revealed inside the models.ts file.

### Content JSON format
A common format of storing text content is as an array for a "paragraph" object. The array may contain a mix of a text string or an object specifying the format. This makes the content a plain paragraph by default, and anything else, such as external link or uList specified.
```json
"paragraphs": [
    "text 1",
    "text 2",
    {
        "type": "uList",
        "uListContent": [
            "subtext 1",
            "subtext 2",
            "subtext 3",
        ]
    },
    "text 3"
]
```

### SVG support "svgr"
Making SVG assets compatible with React for Vite.

To use, make a named import and end the path with `?react`, then place the SVG as a custom react element:
```tsx
import MySvg from '*/path/to/my-svg.svg?react'

function MyComponent() {
  return (
    <MySvg/>
  )
}
```

NOTE: If you intend to style vectors with stylesheets, you won't be able to use modular stylesheets.

## Technical debt & better ideas
Compromises and flaws are documented even without intention to handle them. Also including ideas for improvements, their abscence doesn't question the code quality.

### Unorganized models
The interfaces within the models directory could be cleaner.

### Content iterator as a component
Each page now has its own component function checking whether a string is a common paragraph or object content. this could be refactored to use one reusable component.

### uListContent as a standalone generation
Currently uListContent is strictly an array of strings, when they could be repurposed as stand slone content, enabling nested generations.

### navBarTabDestination at main isn't optimal
By a11y standards, a focusable element should have anything interactive or meaningful. Currently after selecting a destination on the navbar, the user is focusing on the `<main>` element. This introduces a meaningless element keyboard users have to tab through.

This could be resolved with some sort of smart element detector that automatically assigns that meaningful element as the tab-destination after picking a destination via the nav-bar.

## Deployment
This project use the gh-pages node package, this allow manual deployment, meaning developers can push changes and wait for releases when the code is stable and ready for publicity. The package.json file contian the script "deploy" which compile the code for the branch "gh-pages". The branch "gh-pages" is automatically created when running the script for the first time.

When the codebase of the main branch is ready for publicity, run the following script in terminal:
```zsh
npm run deploy
```

## Acknowledgements
- Google Fonts: https://fonts.google.com/specimen/Merriweather
- Unsplash
- Landing page image: https://unsplash.com/photos/red-and-white-flower-field-under-white-clouds-and-blue-sky-during-daytime-GDtK_T_lrEI