# Form

Use [`.fe-input`](input.md) for each field. This contract covers the form around it.

| What you need | Class |
|---|---|
| Stacked fields and one button | `.fe-form` |
| Problem with one field | `.fe-input-error-msg`, below the field |
| Result for the whole form | `.fe-form-message` for a problem, plus `--success` when sent, below the button |

## States

| State | Behaviour |
|---|---|
| Submit with errors | Do not send. Show one message per field and move focus to the first one. |
| Correcting | Check a marked field again on each change. Remove its message once the entry is right. |
| Sent | Redirect to a thank-you page, or show `.fe-form-message--success`. |
| Failed | Keep what the reader wrote and show `.fe-form-message`. |

## Accessibility

- Set `novalidate` on the form, so your messages replace the browser bubbles. Keep `required` on the fields.
- Give a marked field `aria-invalid="true"` and `aria-describedby` with the id of its message.
- Put the result inside an element with `role="status"` that is already on the page.
- Say what to do: "Enter your email address.", not "Invalid input".

## Security

Checks in the browser help the reader; they protect nothing. On a form that sends data:

- Repeat every check on the server: required fields, type and maximum length. Set `maxlength` on the fields too.
- Show entries only as text, never as HTML, and never put them in the URL. Send with `POST` over HTTPS.
- Reject line breaks in name, email and subject before they reach an email header.
- Limit how often one sender can submit, and add a CSRF token and a hidden trap field.
- Keep messages general: do not reveal whether an address exists or what failed on the server.

A demo form gets no `name` on its fields and no `action`, so nothing can be sent.

## Minimal snippet

```html
<form class="fe-form" novalidate>
  <label class="fe-label" for="email">Email</label>
  <input id="email" class="fe-input fe-input--error" type="email" required
    aria-invalid="true" aria-describedby="email-error">
  <button type="submit" class="fe-btn-primary">Subscribe</button>
  <p id="email-error" class="fe-input-error-msg">Enter your email address.</p>
  <div role="status"></div>
</form>
```

[Working example](../../prototype/app/_components/FormDemo.tsx)
