const mineflayer = require('mineflayer')
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder')

const bot = mineflayer.createBot({
  host: process.env.SERVER_IP,
  port: Number(process.env.SERVER_PORT || 25565),
  username: process.env.BOT_NAME
})

bot.loadPlugin(pathfinder)

bot.on('spawn', () => {
  const mcData = require('minecraft-data')(bot.version)
  const movements = new Movements(bot, mcData)
  bot.pathfinder.setMovements(movements)

  bot.chat('🤖 Bot is online!')
})

bot.on('chat', (username, message) => {
  if (username === bot.username) return
  if (message === 'hi') bot.chat('Hello!')
})
