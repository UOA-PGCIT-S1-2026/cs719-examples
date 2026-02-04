# CS719 - Multi-page applications

This project contains several examples from the lecture on multi-page applications, along with helpful comments.

In this project, you can see the following:

- **Routes**: Until now, our examples have all had only one _route_, or _page_. In this application, we have several:
  - `/`: The homepage
  - `/about`: The "about me" page
  - `/articles`: Displays a list of articles, and allows the user to select one of them to read.

- **Filesystem-based router**: In this course, we are using [SvelteKit](https://kit.svelte.dev/), which includes a filesystem-based router. With this, we can easily define different routes with folders inside the `routes` directory.
  - `/routes/+page.svelte` is the homepage.
  - `/routes/about/+page.svelte` is the "about me" page.
  - `/routes/articles/+page.svelte` is the "articles" page.
  - `/routes/articles/[id]/+page.svelte` is individual article reader page (see below).

- **Layouts and the `children` prop**: SvelteKit layouts allow us to define common page layouts which are shared amongst many pages. For example, the root layout ([`/routes/+layout.svelte`](./src/routes/+layout.svelte)) contains a top navbar, which is rendered for all pages in our application. In this layout, we also get its **children** (i.e. the element in the page to be displayed) using `$props()` on line 10. The actual page content is rendered using `{@render children()}` (see `routes/+layout.svelte` line 48).

- **Nested layouts**: We can have multiple layouts, all of which will be rendered for a matching route. In this application, we have two layouts. `routes/+layout.svelte` is the root layout, and will be rendered for all pages. In addition, we have [`/routes/articles/+layout.svelte`](./src/routes/articles/+layout.svelte), which will _also_ be rendered when we navigate to `/articles` or any sub-routes (e.g. `/articles/1`, `/articles/2`...).

  Let's say we navigate to `/articles`. In that case, we will render the root layout. Inside that, we will render the articles layout. Inside _that_, we will in turn render the [articles page](./src/routes/articles/+page.svelte).

- **Hyperlinks and client-side routing**: There are many links (`<a>` elements) throughout the app - for example, in `/routes/+layout.svelte` line 29. These work just the same as regular HTML links, except that when we navigate to another page within our own app, this navigation will be performed _client-side_. We don't need any roundtrips to the server or page refreshes, leading to a much better user experience.

- **`<svelte:head>`**: Svelte has a `<svelte:head>` element which we can use to define information in our pages which would usually go into the HTML `<head>` section of an HTML document. We can see examples of this in many of the `+page.svelte` files in this app, where we use this for its most common purpose - to change the `<title>` and thus, what text appears in the browser tab.

- **Route parameters**: Let's say we want to include some _dynamic_ routes in our app - these are routes which we don't necessarily know exist when we create our app. For example, in this app, we want to let users browse one or more articles, by supplying the article ID as part of the URL, as a _route parameter_.

  With SvelteKit, we can create a route parameter by naming the route's folder with square brackets `[ ]`. In our app, we can see a folder named `[id]` inside the `routes/articles` folder.

  This has created a route parameter named `id`, which will match any string. For example, navigating to `/articles/1`, `/articles/4`, and `/articles/foo` would all end up displaying the page located at `/articles/[id]/+page.svelte`. We can access this value from our code to display different articles (see below).

- **The `page` object**: SvelteKit provides a `page` object in its `$app/state` package, which can be accessed like so:

  ```js
  import { page } from "$app/state";
  ```

  This object is a _readonly **reactive** object_ which contains a couple of useful bits of information:
  - **Page URL**: Using the page object, we can get the URL / path name of the user's current page within our application. You can see one use of this in the root layout (`/routes/+layout.svelte`). On line 7, we're deriving the `url.pathname` from the page object, then on line 29, we're using it to conditionally apply the `active` CSS class to our hyperlinks, based on whether the user is currently viewing the corresponding page.

  - **Route params**: Using `page`'s `params` property, we can access all route parameters on the user's current page. In [`/routes/articles/[id]/+page.svelte`](/routes/articles/[id]/+page.svelte) line 9, we're getting the `id` param from the `page.params` property, and using it to find the article to display with the matching `id`.
