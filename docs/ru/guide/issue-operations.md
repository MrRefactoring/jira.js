# Работа с задачами в 6.6

Типы пользовательских полей, JQL и короткие методы изменения полей стабильны. Автоматический поиск полей, цепочки вызовов, привязка ресурсов по ID, последовательности, массовые операции и наблюдение за задачами экспериментальные. Для точного управления параметрами REST и формой ответа используйте сгенерированные методы API.

## Поиск

```typescript
import { createCloudClient, type CustomField } from 'jira.js';

type Fields = { storyPoints: CustomField<number | null, number> };
const jira = createCloudClient<Fields>({
  host,
  auth,
  customFields: { storyPoints: { autoDiscover: true, boardId: 7 } },
});

const minPoints = jira.jql.field('storyPoints').gte(3);
const issues = jira.search.where({ project: 'EX' }).and(minPoints)
  .orderBy('created', 'desc').select('summary', 'storyPoints').pageSize(25).limit(50);

for await (const issue of issues) {
  console.log(issue.key, issue.fields?.storyPoints);
}
```

Подставьте свой проект и номер доски. По умолчанию поиск в Cloud запрашивает summary, чтобы Jira вернула и ключ задачи. В Data Center набор полей определяет сервер. Вызывайте `select` до `pageSize` и `limit`. Передавайте готовый текст в `jira.search(text)`. Для добавления условий используйте объект или билдер. Подробнее о стоимости подсчёта и обхода результатов читайте в разделе [Пагинация](./pagination).

## Пользовательские поля

Клиенты Cloud, Data Center и Agile принимают ID поля вида `'customfield_10016'`, точное имя `{ name: 'Story Points' }` или настройку автоматического поиска. Для явного ID запрос метаданных не нужен. Выберите уникальное имя для каждого поля. Первый аргумент `CustomField` задаёт тип чтения, второй — записи. Значения проверяет Jira.

Автоматический поиск поддерживает `sprint`, `epicLink`, `epicName`, `epicStatus`, `epicColor`, `rank`, `storyPointEstimate`, `storyPoints` и `boardEstimate`. Укажите номер доски, чтобы различать одноимённые поля. Доска может использовать оценку в единицах времени. Уточните единицы перед записью в `boardEstimate`. В Cloud связь с эпиком задаёт `parent`.

Клиент объединяет параллельные запросы метаданных и хранит успешные ответы час. Укажите `customFieldCache: { ttl: 60000 }` для одной минуты или `customFieldCache: false` для отключения кеша. Вызов `jira.customFields.refresh()` очищает кеш. Проверьте соответствие через `await jira.customFields.resolve('storyPoints')`. При ошибке `CustomFieldResolutionError` проверьте `alias`, `reason` и `candidates`.

Псевдоним читает и меняет значение исходного поля. JSON сохраняет ID Jira. В одном обновлении указывайте только один из двух ключей. Для просмотра итогового JQL вызовите `await jira.jql.resolve(minPoints)`. Строки клиент передаёт без изменений.

## Чтение и запись

```typescript
const ref = jira.issue('EX-1');
const comment = await ref.comment('10001');
const edit = ref.setSummary('Review estimates').addLabels('review').setFields({ storyPoints: 5 });
const payload = edit.build();
const updated = await edit.select('summary', 'storyPoints');
```

Каждый вызов `await ref` или `ref.get()` запрашивает задачу заново. Вложенный ресурс получает ID родителя без отдельного запроса. Аналогично работают `jira.project('EX').versions()`, `agile.board(7).sprints()`, `desk.request('EX-1').comments()` и `assets.schema('9').types()` на соответствующих клиентах.

Совместимые изменения уходят одним запросом. Для одной правки используйте `jira.issue.setSummary('EX-1', 'Review')` или `jira.issue.setSummary({ issueIdOrKey: 'EX-1', summary: 'Review' })`. Для создания задачи используйте `jira.issues.create({ fields })`. Для назначения исполнителя передавайте account ID в Cloud и имя пользователя в Data Center. Для `assignToMe()` клиент запрашивает текущего пользователя.

Один экземпляр операции выполняет запись один раз. Вызов `clone()` создаёт новую операцию для повторной записи. По умолчанию после записи клиент запрашивает задачу. Метод `withoutResult()` пропускает чтение и возвращает ответ записи. При ошибке `IssueRefreshError` вызовите `refresh()` у ошибки, чтобы повторить только чтение.

```typescript
const steps = ref.sequence(ref.addLabels('triage'), ref.assignToMe());
const result = await steps.withOptions({ timeout: 15000 });
```

Последовательность выполняет шаги по порядку и запрашивает задачу один раз в конце. При сбое выполнение останавливается. В `SequenceError` доступны `index`, `operation`, `completed` и `cause`. Выполненные изменения сохраняются. Чтобы собрать результаты отдельных шагов, используйте `steps.settled({ signal })`. Отмена останавливает запуск новых шагов.

## Массовые операции Cloud

```typescript
const report = await jira.issues.getMany(['EX-2', 'EX-1', 'EX-2']).settled();
const task = await jira.bulk.watch({ selectedIssueIdsOrKeys: ['EX-1', 'EX-2'] });
const progress = await jira.bulk.task(task.taskId).wait({ interval: 2000, timeout: 60000 });
```

Пример подписывает вас на две задачи. Метод `getMany` отправляет до 100 уникальных ID или ключей за запрос и сохраняет порядок и повторы. Для перемещённых задач возможны дополнительные запросы. Частичный сбой вызывает `BulkOperationError`. Для результатов по каждой задаче используйте `settled()`.

Cloud также поддерживает массовое редактирование, перемещение, переходы, отписку и удаление. Сохраните ID операции, чтобы продолжить наблюдение позже. Для одного запроса используйте `getProgress()`, для последовательных обновлений — `for await`. Клиент учитывает `Retry-After`. При частичном сбое `wait()` выбрасывает ошибку, а `settled()` возвращает отчёт. Оба метода передают ошибки транспорта и таймауты. Сигнал отмены останавливает локальное ожидание. Отмена на сервере через `jira.task(id).cancel()` доступна только для обычных фоновых задач Cloud.
