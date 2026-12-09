import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const server = http.createServer((request, response) => {
  let file = path.join('dist', request.url.split('?')[0]);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  response.end(fs.readFileSync(file));
}).listen(4330, '127.0.0.1');

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const page = await browser.newPage();
let whatsappUrl = '';
await page.route('https://wa.me/**', route => {
  whatsappUrl = route.request().url();
  return route.abort();
});
await page.goto('http://127.0.0.1:4330/contato/');
await page.locator('[name="nome"]').fill('Cliente Teste');
await page.locator('[name="telefone"]').fill('(21) 90000-0000');
await page.locator('[name="origem"]').fill('Tijuca');
await page.locator('[name="destino"]').fill('Niterói');
await page.locator('[name="mensagem"]').fill('Sofá e caixas; acesso por elevador.');
await page.locator('.consent input').check();
await page.locator('[data-contact-form]').evaluate(form => form.requestSubmit());
await page.waitForTimeout(200);
console.log(JSON.stringify({
  correctNumber: whatsappUrl.startsWith('https://wa.me/5521976810442?text='),
  hasFormData: whatsappUrl.includes('Cliente%20Teste') && whatsappUrl.includes('Tijuca'),
  whatsappUrl,
}));
await browser.close();
server.close();
