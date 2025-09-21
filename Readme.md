# WhatsApp Bulk Messaging Automation

Send personalized WhatsApp messages to contacts listed in an Excel file using a personal WhatsApp account.

---

## Features

* Reads an Excel file with names and phone numbers.
* Auto-detects the phone number column (`Phone`, `Number`, `phone`, `number`).
* Prepends `+880` for Bangladeshi numbers automatically.
* Sends a personalized greeting message to each contact.
* Includes a delay between messages to reduce the risk of WhatsApp blocking.
* Works with your **personal WhatsApp account** via `whatsapp-web.js`.

---

## Prerequisites

* Node.js installed (v18+ recommended)
* NPM installed
* WhatsApp account (personal)
* Excel file (`.xlsx` or `.xls`) with at least phone numbers

---

## Setup Instructions

1. **Create a project folder**

Example:

```
C:\Users\Administrator\Desktop\web-js\
```

2. **Place your Excel file** in the project folder

* Recommended file name: `contacts.xlsx`
* Example structure:

| Name  | Phone      |
| ----- | ---------- |
| Arpon | 1xxxxxxx |
| John  | 1xxxxxxxx |

* Supported phone column names: `Phone`, `Number`, `phone`, `number`.
* `Name` column is optional for personalized greetings.

3. **Create `sendMessages.js`** in the same folder with the script code provided.

4. **Install dependencies**

Open a terminal in the project folder:

```bash
npm init -y
npm install whatsapp-web.js qrcode-terminal xlsx
```

5. **Run the script**

```bash
node .\sendMessages.js
```

* A QR code will appear in the terminal.
* Open WhatsApp → Menu → WhatsApp Web → Scan QR code.
* Messages will be sent automatically to all contacts in the Excel file.

---

## Folder Structure Example

```
web-js/
├─ sendMessages.js       # Node.js script
├─ contacts.xlsx         # Excel file with contacts
├─ package.json          # Node project file
└─ node_modules/         # Installed dependencies
```

---

## Notes

* Messages are sent from your **personal WhatsApp account**.
* The script adds `+880` automatically if the phone number is missing it.
* Delay between messages (3 seconds) is included to reduce risk of WhatsApp blocking.
* Supports `.xlsx` and `.xls` formats.
* Works even if the `Name` column is missing; greetings will just skip the name.
* You can customize the message text directly in the `sendMessages.js` file:

```js
const message = `Hi ${contact.Name || ''}! 👋
I'm Arpon from xyz.`;
```

* You can also adjust the delay between messages here:

```js
await new Promise(r => setTimeout(r, 3000)); // 3000 ms = 3 seconds
```

---

## Disclaimer

* Do not spam; sending too many messages too quickly may result in WhatsApp blocking your account.
* Only send messages to people who have consented to receive them.
