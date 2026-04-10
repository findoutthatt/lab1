import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 3, // Імітуємо 3 користувачів одночасно
  duration: '5s', // Тест триває 5 секунд
};

export default function () {
  // Робимо запит на твій готовий сайт
  const res = http.get('https://findoutthatt.github.io/lab1/');

  // Виконуємо 3 різні перевірки (тести)
  check(res, {
    'Test 1: HTTP status is 200 (Success)': (r) => r.status === 200,
    'Test 2: Page contains word "Студент"': (r) => r.body.includes('Студент'),
    'Test 3: Response time is < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}