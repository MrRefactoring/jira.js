# Пагинация

Примените `await` к запросу коллекции, чтобы получить первую страницу. Используйте `for await` с тем же запросом, чтобы перебрать элементы.
Первый HTTP-ответ общий. При повторном обходе клиент заново запрашивает следующие страницы.

```typescript
import { createCloudClient } from 'jira.js';

const jira = createCloudClient({ host, auth });
const request = jira.issueSearch.searchIssues({ jql: { project: 'EX' }, fields: ['summary'], maxResults: 50 });
const page = await request;

for await (const issue of request) {
  console.log(issue.key);
  if (issue.key === 'EX-42') break;
}
```

`maxResults` задаёт размер страницы. Даже короткая страница может содержать токен продолжения.
При выходе из обычного цикла через `break` клиент не запрашивает следующую страницу.
Если метод возвращает массив без пагинации, цикл читает его один раз.

## Поиск задач (@experimental)

В Cloud и Data Center экспериментальный метод `jira.search()` принимает строку JQL, объект или выражение конструктора. Запрос отправляется при чтении результата.

```typescript
const search = jira.search({ project: 'EX' }).pageSize(25).limit(40);
const keys = await search.map(issue => issue.key);
```

Каждый вызов `pageSize()` или `limit()` возвращает новый поиск. В этом примере клиент запрашивает по 25 задач и останавливается после 40.
В Cloud `count()` читает страницы до заданного ограничения. Для приблизительного подсчёта используйте `estimatedCount()`. Оценка может не учитывать недавние изменения.
Data Center использует `total` первой страницы, если оно доступно. После локального фильтра `count()` перебирает подходящие элементы.
Между запросами задачи могут измениться.

## Выбор полей

В Cloud, Agile и Data Center TypeScript учитывает список `fields` при чтении задачи, страницы и отдельных элементов. Поля остаются необязательными. Динамический массив `string[]` сохраняет исходный тип.
Используйте обычный массив или `readonly` кортеж. В методах, принимающих строку, можно перечислить поля через запятую. Поддерживаются исключения, например `*all,-description`.

```typescript
const issues = jira.issueSearch.searchIssuesPost({
  jql: { project: 'EX' },
  fields: ['summary', 'status'],
});

for await (const issue of issues) {
  console.log(issue.fields?.summary, issue.fields?.status?.name);
}
```

При `expand: 'versionedRepresentations'` читайте значения из `versionedRepresentations`. В этом режиме Cloud опускает `fields`, а Data Center может вернуть `null`.

## Работа с элементами

```typescript
const labels = jira.labels.getAllLabels({ maxResults: 50 });
const names = await labels.filter(label => label.startsWith('team-')).take(10);
const first = await labels.first();
const lengths = await labels.map(label => label.length).toArray();
```

После преобразования `await` собирает весь результат. Для поэлементного чтения используйте `for await`.
`all()` и `toArray()` собирают массив. `count()` проходит по коллекции и считает элементы.
Для выборки используйте `take` (синоним `limit`), `skip` (синоним `drop`), `takeWhile`, `dropWhile` и `chunk`.
`first`, `find`, `some` и `every` завершают обход, как только известен ответ.

По умолчанию обработчики выполняются последовательно. Поставьте `concurrency(4)` перед `map`, `flatMap`, `filter` или `forEach`, чтобы выполнять до четырёх обработчиков одновременно.
Результаты сохраняют исходный порядок. При параллельной обработке клиент может начать читать следующие элементы до срабатывания ограничения.
`reduce` всегда выполняется последовательно и принимает начальное значение.

Для отмены передайте `{ signal: controller.signal }` вторым аргументом метода.
При повторе курсора клиент выбрасывает `PaginationError` с полями `method`, `page` и `reason`.
Ошибки запросов и причина отмены передаются без изменений.

## Как имитировать ответ

```typescript
import { paginatedResponse } from 'jira.js/tests';
import type { PageString } from 'jira.js/cloud/models';

const mock = paginatedResponse<PageString>({ values: ['a'] }, undefined, [{ values: ['b'] }]);
const labels = await mock.all();
```

Если на странице несколько массивов, передайте вторым аргументом функцию выбора, например `page => page.issues ?? []`.

## Переход с paginate

С версии 6.6.0 функция `paginate` помечена как устаревшая. Импорты из `jira.js` и `jira.js/core` продолжают работать.
Теперь метод можно вызвать прямо в цикле.

```typescript
for await (const label of jira.labels.getAllLabels({ maxResults: 50 })) {
  console.log(label);
}
```
