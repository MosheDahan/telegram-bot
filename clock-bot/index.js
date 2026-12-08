import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
  const keyboard = new InlineKeyboard()
    .text('מה השעה? 🕒', 'get_time')

  ctx.reply('לחץ על הכפתור כדי לבדוק את השעה:', {
    reply_markup: keyboard
  })
})

bot.callbackQuery('get_time', (ctx) => {
  const currentTime = new Date().toLocaleTimeString('he-IL')

  ctx.answerCallbackQuery({
    text: 'השעה עכשיו היא: ' + currentTime,
    show_alert: true
  })
})

bot.start()
console.log('הבוט רץ...')