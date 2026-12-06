# Project Portfolio: CyberHygiene

## Команда

| Учасник | Роль |
|---|---|
| Khodos Sofiia | Розробниця навчального проєкту, авторка документації та тестів |

## Репозиторій і готовий застосунок

- **GitHub:** [sokhodosfitis24-ship-it/cyberhygiene](https://github.com/sokhodosfitis24-ship-it/cyberhygiene)
- **Вебзастосунок:** [CyberHygiene на GitHub Pages](https://sokhodosfitis24-ship-it.github.io/cyberhygiene/)
- **CI Status:** ![Run Jest Tests](https://github.com/sokhodosfitis24-ship-it/cyberhygiene/actions/workflows/tests.yml/badge.svg)
- **GitHub Actions:** [переглянути запуски](https://github.com/sokhodosfitis24-ship-it/cyberhygiene/actions)

## Артефакти за лабораторними роботами

| ЛР | Тема | Артефакти / місце в репозиторії |
|---|---|---|
| ЛР №1 | Ідея та середовище проєкту | Початкова концепція навчального проєкту CyberHygiene; матеріали документації — `docs/` |
| ЛР №2 | Аналіз вимог | Вимоги та User Stories; пов’язані матеріали — `docs/` та GitHub Issues |
| ЛР №3 | Планування проєкту | Планування завдань і етапів; GitHub Projects (за наявності дошки) |
| ЛР №4 | Моделювання бізнес-процесів (BPMN) | Діаграми та матеріали моделювання — `docs/` |
| ЛР №5 | Архітектура програмного забезпечення (UML) | Архітектурні діаграми та описи — `docs/` |
| ЛР №6 | Розробка та контроль версій (Git) | Історія комітів і об’єднані Pull Requests — [Pull Requests](https://github.com/sokhodosfitis24-ship-it/cyberhygiene/pulls) |
| ЛР №7 | Метрики якості та рефакторинг | Матеріали аналізу якості й покращення коду — `docs/`; зміни — історія комітів |
| ЛР №8 | Тестування програмного забезпечення | [Тест-план](test_plan.docx), [unit-тести](../tests/), конфігурація Jest та workflow `tests.yml` |
| ЛР №9 | CI/CD з GitHub Actions | [CI workflow](../.github/workflows/tests.yml), [workflow розгортання GitHub Pages](../.github/workflows/static.yml), цей Project Portfolio |

## Структура проєкту

- `app/` — файли вебзастосунку: HTML, CSS та JavaScript.
- `tests/` — unit-тести.
- `docs/` — документація проєкту та тест-план.
- `.github/workflows/tests.yml` — автоматичний запуск Jest-тестів.
- `.github/workflows/static.yml` — автоматичне розгортання сайту на GitHub Pages.

## Ключові технічні рішення

1. Інтерфейс реалізовано як вебзастосунок на HTML, CSS та JavaScript.
2. Для перевірки логіки використовується Jest.
3. Автоматичне тестування запускається через GitHub Actions під час `push` до `main` та `pull_request` до `main`.
4. Публікація вебзастосунку виконується через GitHub Pages.
5. У прототипі реєстрації використовується браузерне сховище Local Storage; це не є повноцінною серверною системою автентифікації.

## Використання ШІ у проєкті

- ChatGPT використовувався як допоміжний інструмент для пояснення технічних понять, підготовки тестових сценаріїв та створення додаткових unit-тестів.
- Запропоновані ШІ тести перевірялися на відповідність логіці проєкту й очікуваним результатам.
- Остаточні рішення щодо коду, тестів і документації приймалися після перевірки результатів.

## Висновок

У межах наскрізного навчального проєкту CyberHygiene створено прототип вебзастосунку, підготовлено документацію та unit-тести, налаштовано автоматичну перевірку тестів за допомогою GitHub Actions і публікацію застосунку через GitHub Pages. Project Portfolio об’єднує основні матеріали проєкту та надає навігацію до репозиторію, тестів, workflow і вебзастосунку.
