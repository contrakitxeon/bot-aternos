const http = require('http');
const mineflayer = require('mineflayer');

// Servidor HTTP fake só pro Render liberar o plano Free
http.createServer((req, res) => {
  res.write("Bot AFK Minecraft está Online!");
  res.end();
}).listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'contraquemusaxeon.aternos.me', 
    port: 60270,                           
    username: 'BotAFK_247',
    version: '1.21.1'
  });

  bot.on('spawn', () => {
    console.log('🤖 Bot entrou no contraquemusaxeon com sucesso!');
    bot.chat('To na área mantendo o server aberto!');

    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('⚠️ Bot desconectado. Tentando reconectar em 15 segundos...');
    setTimeout(createBot, 15000);
  });

  bot.on('error', err => console.log('❌ Erro no bot:', err));
}

createBot();const http = require('http');
const mineflayer = require('mineflayer');

// Servidor HTTP fake só pro Render liberar o plano Free
http.createServer((req, res) => {
  res.write("Bot AFK Minecraft está Online!");
  res.end();
}).listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'contraquemusaxeon.aternos.me', 
    port: 60270,                           
    username: 'BotAFK_247',
    version: '1.21.1'
  });

  bot.on('spawn', () => {
    console.log('🤖 Bot entrou no contraquemusaxeon com sucesso!');
    bot.chat('To na área mantendo o server aberto!');

    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('⚠️ Bot desconectado. Tentando reconectar em 15 segundos...');
    setTimeout(createBot, 15000);
  });

  bot.on('error', err => console.log('❌ Erro no bot:', err));
}

createBot();
