# sanity-plugin-deskcrew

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
