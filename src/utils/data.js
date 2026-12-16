<<<<<<< HEAD
import { promises as fs } from 'fs';
import axios from 'axios';

const readJSONfile = async (dataPath) => {
  return await fs.readFile(dataPath, 'utf8');
};

const writeJSONfile = async (dataPath, data) => {
  return await fs.writeFile(dataPath, data);
};

const getJSON = async (url) => {
  return await axios.get(url);
};


export { readJSONfile, writeJSONfile, getJSON };
=======
import { promises as fs } from 'fs';
import axios from 'axios';

const readJSONfile = async (dataPath) => {
  return await fs.readFile(dataPath, 'utf8');
};

const writeJSONfile = async (dataPath, data) => {
  return await fs.writeFile(dataPath, data);
};

const getJSON = async (url) => {
  return await axios.get(url);
};


export { readJSONfile, writeJSONfile, getJSON };
>>>>>>> b5d7360 (ppt is updated for product)
