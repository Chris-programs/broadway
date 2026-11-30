import { bot } from './utils/socketio.js';
import { getJSON, printQuestion } from './utils/data.js';

const url = `http://localhost:8080/`;

function printout(products, bot, fromId, resp) {
    products.forEach(async (item) => {
        resp += `產品編號: ${item.id}\n`;
        resp += `產品名稱: ${item.name}\n`;
        resp += `產品售價: ${item.price}\n`;
        resp += `產品描述: ${item.description}\n`;                        
        console.log(resp);
        bot.sendMessage(fromId, resp);
        resp = "";
    });
}

bot.onText(/^\/product\s+([\u4E00-\u9FFFa-zA-Z0-9]+)\/(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/i, async function(msg, match) {
    try {
        let chatId = msg.from.id;
        let resp = "";
        let keywords = match[1];
        let low = match[2];
        let high = match[3];
        // let keywords = "冷凍飲品";
        let result = await getJSON(`${url}product/${keywords}/${low}/${high}`);
        if (result.data.length) {
            printout(result.data, bot, chatId, resp);
        } else {
            bot.sendMessage(chatId, "沒有相關產品");
        }                    
    } catch (err) {
        console.log(err);
    }
});

bot.onText(/^\/product\s+([\u4E00-\u9FFFa-zA-Z0-9]+)$/i, async function(msg, match) {
    try {
        let chatId = msg.from.id;
        let resp = "";
        let keywords = match[1].replace(/\s+/, "").toLowerCase();
        // let keywords = "冷凍飲品";
        let result = await getJSON(`${url}product/${keywords}`);
        if (result.data.length) {
            printout(result.data, bot, chatId, resp);
        } else {
            bot.sendMessage(chatId, "沒有相關產品");
        }
    } catch (err) {
        console.log(err);
    }
});

// Search question by keyword
bot.onText(/\/question (.+)/, async function (msg, match) {
  const fromId = msg.from.id;

  try {
    let resp = '';
    let query = match[1].trim() || match[1].toLowerCase().trim();
    let response = await getJSON(`http://localhost:8080/question/${query}`);

    printQuestion(response.data, bot, fromId, resp);
  } catch (error) {
    if (error.response.status === 404) {
      bot.sendMessage(fromId, '找不到關鍵字⚠️\n\r Keyword not found.⚠️');
    } else {
      bot.sendMessage(
        fromId,
        '尋找時發生錯誤⚠️\n\r An error occurred while searching.⚠️',
      );
    }
  }
});
