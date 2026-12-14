# ReadRink

A one-page website for ReadRink, a cafe and bookstore. It walks visitors through the menu, drinks, food, the bookstore, the healthy options and the reading nook, and ends with a contact form that sends an email.

## Stack

Next.js and TypeScript, CSS modules, and Nodemailer for the contact form.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

The contact form needs these in `.env.local`:

```env
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
CONTACT_EMAIL=     # where form messages go
```
