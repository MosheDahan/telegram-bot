import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
  const keyboard = new InlineKeyboard()
    .text('תל אביב', 'wrong_1')
    .text('ירושלים', 'correct')
    .text('חיפה', 'wrong_2')

  ctx.reply('מהי עיר הבירה של ישראל? 🇮🇱', { reply_markup: keyboard })
})

bot.callbackQuery('correct', (ctx) => {
  ctx.answerCallbackQuery()
  ctx.reply('נכון! 🎉')
})

bot.callbackQuery('wrong_1', (ctx) => {
  ctx.answerCallbackQuery()
  ctx.reply('נסו שוב ❌')
})

bot.callbackQuery('wrong_2', (ctx) => {
  ctx.answerCallbackQuery()
  ctx.reply('נסו שוב ❌')
})

bot.start()
console.log('הבוט רץ...')