import bolt from '@slack/bolt';
import dotenv from 'dotenv';

dotenv.config();

const { App } = bolt;

// Initializes your app with credentials
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true, // enable to use socket mode
  appToken: process.env.APP_TOKEN,
});

// matches any string with RegEx
app.message(/hi/, async ({ message, say }) => {
  try {
    await say(`Hello <@${message.user}>! 👋`);
  } catch (error) {
    console.error('Error replying to message:', error);
  }
});

(async () => {
  const port = 3000;
  await app.start(process.env.PORT || port);
  console.log('Bolt app started!!');
})();
