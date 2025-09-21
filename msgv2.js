const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js');
const XLSX = require('xlsx');
const path = require('path');

// Load Excel file
const workbook = XLSX.readFile(path.join(__dirname, 'contacts.xlsx'));
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet);

// Detect phone number column (common options)
const phoneKeys = ['Phone', 'Number', 'phone', 'number'];

// Initialize WhatsApp client
const client = new Client();

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('Scan QR code with WhatsApp Web.');
});

client.on('ready', async () => {
    console.log('WhatsApp client ready!');

    for (const contact of data) {
        // Find phone number dynamically
        let number = null;
        for (const key of phoneKeys) {
            if (contact[key]) {
                number = contact[key].toString().trim();
                break;
            }
        }
        if (!number) {
            console.log(`No phone number found for ${contact.Name || 'Unknown'}`);
            continue;
        }

        if (!number.startsWith('+880')) number = '+880' + number;
        const chatId = number.replace('+', '') + '@c.us';

        const message = `Hi ${contact.Name || ''}! 👋\nI'm Arpon from UIU Robotics Club. Please confirm your ICT Olympiad registration by filling out this form: https://forms.gle/FdSxqEcEeS7bA6KH6. Kindly complete it as soon as possible.`;

        try {
            await client.sendMessage(chatId, message);
            console.log(`Sent to ${contact.Name || 'Unknown'} (${number})`);
        } catch (err) {
            console.error(`Failed to send to ${contact.Name || 'Unknown'} (${number}):`, err.message);
        }

        // Delay 3 seconds between messages
        await new Promise(r => setTimeout(r, 3000));
    }

    console.log('All messages attempted.');
    process.exit();
});

client.initialize();
