import { bot } from './utils/socketio.js';
import { getJSON, printQuestion } from './utils/data.js';

const url = `http://localhost:8080/`;

bot.onText(/^\/product\s+([\u4E00-\u9FFFa-zA-Z0-9]+)\/(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/i, async function(msg, match) {
    try {
        let chatId = msg.from.id;
        let keywords = match[1];
        let low = match[2];
        let high = match[3];
        // let keywords = "冷凍飲品";
        let result = await getJSON(`${url}product/${keywords}/${low}/${high}`);
        // console.log(result.data);        
        if (result.data.length) {
            bot.sendMessage(chatId, result.data);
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
        let keywords = match[1].replace(/\s+/, "").toLowerCase();
        // let keywords = "冷凍飲品";
        let result = await getJSON(`${url}product/${keywords}`);
        // console.log(result.data);
        if (result.data.length) {
            bot.sendMessage(chatId, result.data);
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

function printoutShop(shops, bot, fromId, resp) {
    shops.forEach((shop) => {
        resp += `${shop.Name_cn} ${shop.Name_en}\n`;
        resp += `地區: ${shop.District_cn} ${shop.District_en}\n`;
        resp += `地址: ${shop.Address_cn}\n${shop.Address_en}\n`;
        resp += `營業時間: ${shop.Opening_hours_cn} ${shop.Opening_hours_en}\n`;
        resp += `電話: ${shop.Phone}\n`;
        resp += `座標: ${shop.Latitude}, ${shop.Longitude}`;
        console.log(resp);
        bot.sendMessage(fromId, resp);
        resp = "";
    });
}

bot.on('location', async (msg) => {
    try {
        let fromId = msg.from.id;
        let resp = "";
        const lat = msg.location.latitude;
        const lon = msg.location.longitude;
        let shopJSON = await getJSON(`http://localhost:8080/shop/${lat}/${lon}`);
        let result = shopJSON.data.data || shopJSON.data;
        if (result.length > 0) {
            printoutShop(result, bot, fromId, resp);
        } else {
            bot.sendMessage(fromId, "No nearby Broadway shops within 2km.");
        }
    } catch (err) {
        if (err.response && err.response.status === 404) {
            bot.sendMessage(msg.from.id, "No nearby Broadway shops within 2km.");
        } else {
            console.log(err);
        }
    }
});