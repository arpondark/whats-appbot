const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js');

// Numbers (with +880)
const numbers = [
    '+880',
    
];

// Message
const message = `Hey bro, I’m Arpon from UIU Robotics Club. Please confirm your ICT Olympiad registration by filling out this form: https://forms.gle/FdSxqEcEeS7bA6KH6. Kindly complete it as soon as possible.`;

// Initialize client
const client = new Client();

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('Scan the QR code above with WhatsApp Web.');
});

client.on('ready', async () => {
    console.log('Client is ready! Sending messages...');

    for (const number of numbers) {
        const chatId = number.replace('+', '') + "@c.us";
        try {
            await client.sendMessage(chatId, message);
            console.log(`Message sent to ${number}`);
        } catch (err) {
            console.error(`Failed to send to ${number}:`, err.message);
        }
    }

    console.log('All messages attempted. You can close the script.');
    process.exit();
});

client.initialize();
