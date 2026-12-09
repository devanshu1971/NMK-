# NMK Electronics – demo website

A static HTML/CSS demo page, styled after the layout of nmkelectronics.com, used to test the
**NMK Assistant** web chat (Creatio.ai Studio) on a public website.

- `index.html` – page and the chat widget loader
- `style.css` – styles

Not the official NMK website. Photos are free stock images from [Unsplash](https://unsplash.com) (Unsplash License), loaded from images.unsplash.com.

## Chat widget

The page loads the Creatio.ai Studio web chat:

```html
<script src="https://omnichannel-messaging.creatio.com/assets-react/loader.js?deploymentId=d410a32a-37ab-4f0b-8fc0-25a8404ca5b6"
  data-channel-id="d410a32a-37ab-4f0b-8fc0-25a8404ca5b6"
  data-api-base-url="https://omnichannel-messaging.creatio.com"
  data-feature-files="false" async></script>
```

The domain the page is hosted on must be added to the web chat's **allowed domains** in AI Studio.

## Run locally

Open the folder with any static server, for example `npx serve .`, and browse to the printed URL.
