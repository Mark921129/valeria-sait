# 3D-драконы для сайта

## Уже в репозитории (без регистрации)

| Файл | Источник | Лицензия | Риг | Реализм |
|------|----------|----------|-----|---------|
| `chinese-dragon-full.glb` (~29 MB) | [Grab3D Chinese Dragon](https://grab3d.com/models/creatures/chinese-dragon/) full | **CC0** | нет (статика) | максимальный среди бесплатных |
| `chinese-dragon.glb` (~12 MB) | Grab3D light | CC0 | нет | хороший, легче для телефона |
| `chinese-dragon-ai.glb` (~7.6 MB) | [3D Valley](https://3dvalley.com/tools/create/text-to-3d) TRELLIS.2, промпт по скрину TurboSquid | генерация на сайте (свой файл) | нет | детальный серый 中国龙, **приоритет на планшете/ПК** |

На **ПК и планшете** сначала грузится **chinese-dragon-ai.glb** (AI), иначе риг или Grab3D. На телефоне — риг → light. Статичные модели гнутся программно (сегменты + цепочка за курсором).

## На сайте сейчас (риг)

`chinese-dragon-rig.glb` — **Chinese Dragon with skeletal animation** by [haber_n](https://sketchfab.com/haber_n) (Sketchfab, **CC BY**). Сохранён в репозитории.

## Ручная загрузка (если нужно заменить)

Автоматически без входа на Sketchfab скачать нельзя — нужен **бесплатный аккаунт** (1–2 минуты).

1. Открой: [Chinese Dragon with skeletal animation — haber_n](https://sketchfab.com/3d-models/chinese-dragon-with-skeletal-animation-b77dd17c4cac45bf9e72e90806af4984)  
2. **Download 3D Model** → формат **glTF** (`.glb`).  
3. Сохрани файл как:  
   `assets/models/chinese-dragon-rig.glb`  
4. Залей на GitHub (или положи локально) — сайт сам подхватит риг вместо «нарезки».

Лицензия: **CC BY** (указать автора haber_n / Sketchfab).

Альтернатива без текстур (тоже rig): [вариант aa2b2d6](https://sketchfab.com/3d-models/chinese-dragon-with-skeletal-animation-aa2b2d6a023d4e9da2425e81844fe5c5).

## Что не подходит под «как TurboSquid»

- Платные TurboSquid / CGTrader — только после покупки лицензии.
- Grab3D — очень красиво, но **без скелета** в GLB.
- Quaternius / OpenGameArt — риг есть, но это **западный** дракон с крыльями, не 中国龙.

## Запасной rig (не китайский, в репо не кладём)

[OpenGameArt — Simple 3D Dragon](https://opengameart.org/content/simple-3d-dragon-model) (CC BY-SA) — для тестов анимации, не для финального вида портфолио.