<!-- deskcrew-header:start -->
<p align="center">
  <a href="https://deskcrew.io"><img src="https://deskcrew.io/logo.png" alt="DeskCrew" width="96" height="96"></a>
</p>

<h1 align="center">sanity-plugin-deskcrew</h1>

<p align="center"><b>Sanity Studio plugin</b></p>

<p align="center">A "Send to DeskCrew as a ticket" document action for contact, feedback and support documents.</p>

<p align="center">
  <a href="https://deskcrew.io"><b>Website</b></a> •
  <a href="https://deskcrew.io/integrations"><b>Integrations</b></a> •
  <a href="https://deskcrew.io/agents"><b>For agents</b></a> •
  <a href="https://deskcrew.io/signup"><b>Sign up</b></a>
</p>

<p align="center">
  <a href="https://github.com/deskcrew-io/sanity-plugin-deskcrew/stargazers"><img src="https://img.shields.io/github/stars/deskcrew-io/sanity-plugin-deskcrew?style=flat&logo=github&label=Stars&color=ffd33d" alt="GitHub stars"></a>
  <a href="https://github.com/deskcrew-io/sanity-plugin-deskcrew"><img src="https://img.shields.io/github/license/deskcrew-io/sanity-plugin-deskcrew?style=flat&label=License&color=e3a82b" alt="License"></a>
</p>

<p align="center">
  <a href="https://deskcrew.io"><img src="https://img.shields.io/badge/Visit_our_website-6366F1?style=for-the-badge&logoColor=white" alt="Visit our website"></a>
  <a href="https://discord.gg/hdWZgrYDqB"><img src="https://img.shields.io/badge/Join_our_Discord-5865F2?style=for-the-badge&logoColor=white&logo=discord" alt="Join our Discord"></a>
  <a href="https://x.com/getdeskcrew"><img src="https://img.shields.io/badge/Follow_%40getdeskcrew-000000?style=for-the-badge&logoColor=white&logo=x" alt="Follow @getdeskcrew"></a>
  <a href="https://whop.com/deskcrew/"><img src="https://img.shields.io/badge/Join_us_on_Whop-FF6243?style=for-the-badge&logoColor=white" alt="Join us on Whop"></a>
  <a href="https://www.tiktok.com/@deskcrew"><img src="https://img.shields.io/badge/Follow_on_TikTok-111111?style=for-the-badge&logoColor=white&logo=tiktok" alt="Follow on TikTok"></a>
  <a href="https://www.instagram.com/costnerner/"><img src="https://img.shields.io/badge/Follow_on_Instagram-E4405F?style=for-the-badge&logoColor=white&logo=instagram" alt="Follow on Instagram"></a>
  <a href="https://www.youtube.com/channel/UCW7g7TLiUbnK8zWF513ckFA"><img src="https://img.shields.io/badge/Watch_on_YouTube-FF0000?style=for-the-badge&logoColor=white&logo=youtube" alt="Watch on YouTube"></a>
</p>

<p align="center">
  <a href="https://github.com/deskcrew-io/sanity-plugin-deskcrew"><img src="https://deskcrew.io/packages/deskcrew-star.gif" alt="Find DeskCrew useful? Star this repository. One click helps other small teams find us." width="640"></a>
</p>
<!-- deskcrew-header:end -->

![Send a Sanity document to DeskCrew as a ticket](https://deskcrew.io/packages/deskcrew-sanity.gif)

A Sanity Studio plugin that adds a **Send to DeskCrew as a ticket** action to the documents you choose (a contact form type, feedback, support requests). One click and the document's name, email and message land in your [DeskCrew](https://deskcrew.io) inbox as a support ticket.

DeskCrew is an AI-powered helpdesk: a support widget for your site, AI answers grounded in your knowledge base, a human approval step before anything sends, and every conversation as a ticket. You need a free DeskCrew account: https://deskcrew.io/signup

## Install

```
npm install sanity-plugin-deskcrew
```

```js
// sanity.config.js
import { defineConfig } from 'sanity'
import { deskcrewTicketAction } from 'sanity-plugin-deskcrew'

export default defineConfig({
  // ...
  plugins: [
    deskcrewTicketAction({
      widgetKey: 'pub_your_widget_key', // from Dashboard → Install
      types: ['contact', 'feedback'],
      // fields: { name: 'name', email: 'email', message: 'message' }, // dot paths allowed
    }),
  ],
})
```

Open a document of a listed type and the action appears in the document menu. Documents without an email or a message do not get the action. Sending is best-effort: a failure shows a dialog and never changes the document.

## The widget on your frontend

The widget itself lives in the site that renders your content, not in Sanity Studio. Add one script tag there, or use the package for your frontend framework: https://deskcrew.io/integrations

## What the plugin sends

Only the mapped name, email and message, with your public widget key, to `https://deskcrew.io/api/widget/submit` from the Studio in the editor's browser. Your Studio origin must be on the widget's allowed origins list (Dashboard → Install). Nothing else leaves the Studio. Terms: https://deskcrew.io/terms. Privacy: https://deskcrew.io/privacy.

## License

MIT
