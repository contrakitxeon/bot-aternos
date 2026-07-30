const mineflayer = require('mineflayer');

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
