<h1 id="rudirect" align="center"><img src="site/public/assets/mark.svg" width="42" height="28" alt=""> rudirect</h1>

<p align="center">
  <strong>Списки IP-подсетей и доменов для раздельного туннелирования</strong><br>
  Выбранные российские сервисы работают напрямую, остальной трафик идёт через VPN
</p>

<p align="center">
  <strong>305</strong> сервисов в <strong>20</strong> категориях · <strong>38</strong> клиентов и платформ · <strong>27</strong> форматов
</p>

<p align="center">
  <strong><a href="https://kyoresuas.github.io/ru-direct/#services">Собрать свой список</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#setup">Выбрать готовый список</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#check">Проверить адрес</a></strong>
</p>

<p align="center"><a href="README_EN.md">English</a> · <a href="#где-используется-rudirect">Где используется</a> · <a href="#форматы">Форматы</a> · <a href="#проверка-совместимости">Совместимость</a> · <a href="CONTRIBUTING.md">Как помочь</a></p>

## Свой список

Отметьте в [каталоге](https://kyoresuas.github.io/ru-direct/#services) сервисы, которые должны работать напрямую. Выберите VPN-клиент, роутер или операционную систему и нажмите **Скачать список**.

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#services"><img src="site/assets/preview.png" width="900" alt="Вкладка «Свой список» с поиском по каталогу, выбранными сервисами и выбором VPN-клиента"></a>
</p>

Браузер соберёт файл с IP-подсетями выбранных сервисов. Доменные правила доступны только в [готовых списках](#готовый-список).

Нажмите **Поделиться списком**, чтобы сохранить сервисы и формат в ссылке. Для обновления откройте ссылку, скачайте свежий файл и повторите импорт.

<a name="скачать"></a>

## Готовый список

Нажмите на название уровня, чтобы открыть его на сайте. Выберите свой клиент или устройство и раскройте **Как подключить**.

| Уровень | Что пойдёт напрямую | Подсети IPv4 |
| --- | --- | --- |
| [**Lite**](https://kyoresuas.github.io/ru-direct/?tier=ru-lite#setup) | Банки, платёжные системы, госуслуги, соцсети и мессенджеры | До 500 |
| [**Standard**](https://kyoresuas.github.io/ru-direct/?tier=ru-standard#setup) | Все сервисы каталога, включая магазины, доставку, карты, транспорт и стриминги | До 2 000 |
| [**Full**](https://kyoresuas.github.io/ru-direct/?tier=ru-full#setup) | Всё из Standard плюс российские сети по данным RIPE с учётом [исключений](#как-собирается) | Тысячи |

Standard и Full отличаются только набором IP-подсетей. Для Full нужно устройство, которое поддерживает тысячи маршрутов.

<details>
<summary>Как выглядит выбор клиента и уровня</summary>

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#setup"><img src="site/assets/preset.png" width="900" alt="Вкладка «Готовый список» с выбором VPN-клиента, уровня и кнопкой скачивания"></a>
</p>

</details>

Для ручного импорта нажмите **Скачать список**. Если клиент обновляет правила по URL, используйте **Скопировать ссылку**. Кнопка **Поделиться настройками** создаёт ссылку на сайт с выбранным клиентом и уровнем.

## Проверить адрес

Введите IP-адрес, домен или ссылку в [поиск по спискам](https://kyoresuas.github.io/ru-direct/#check). Вы увидите, в какие уровни входит адрес. Проверка охватывает только IP-подсети готовых списков.

Браузер сверяет IP со списками локально. Для домена он запрашивает адреса у Cloudflare или Google и проверяет до шести из них, включая IPv4 и IPv6. Фактический маршрут зависит от DNS и настроек VPN на вашем устройстве.

## Где используется rudirect

- [Hiddify Geo](https://github.com/hiddify/hiddify-geo/blob/18aed3f01c5abe54ff0a038d1b60366a1bd291b5/scripts/build_ru.py#L2-L6) добавляет домены и подсети rudirect в правила для России с учётом собственных исключений.
- [Wayhop](https://github.com/awadak3davra/wayhop/blob/527c4fd0a42add55525e34367a4fe7d29e08ab8c/internal/model/catalog.go#L166-L171) позволяет настроить маршрутизацию по доменам Lite и Standard или по IPv4-подсетям Standard.
- [Yonik](https://github.com/MYRSGRAL/yonik/blob/572b0c3cf0bd17e197a85721870b3739ba1ce2be/crates/yonik-desktop/assets/ru-direct/README.md#L3-L11) включает в настольное приложение локальную копию Standard. Домены и подсети IPv4 и IPv6 доступны офлайн.

## Форматы

[Сайт](https://kyoresuas.github.io/ru-direct/#setup) подбирает формат под ваш клиент или устройство. В [последнем релизе](https://github.com/kyoresuas/ru-direct/releases/latest) можно скачать правила маршрутизации, скрипты и текстовые списки IPv4, IPv6 и доменов.

<details>
<summary>Все 27 форматов по клиентам и платформам</summary>

Вместо `<уровень>` подставьте `ru-lite`, `ru-standard` или `ru-full`.

| Клиент, роутер или ОС | Файлы |
| --- | --- |
| AmneziaVPN | `<уровень>.amnezia.json` (IPv4), `<уровень>.amnezia-domains.json` (IPv4 и домены) |
| AmneziaWG, WireGuard | `<уровень>.wireguard.txt`, `<уровень>.wireguard-inverted.txt` |
| sing-box, Hiddify, NekoBox, NekoRay, Exclave, Karing, Throne, Podkop | `<уровень>.singbox.srs`, `<уровень>.singbox.json` |
| Xray, v2rayN, v2rayNG, v2RayTun, V2Box, Happ, Streisand, Invisible Man XRay, v2rayA, XKeen | `geoip.dat`, `geosite.dat`, `<уровень>.v2rayn.json`, `<уровень>.happ.json` |
| Clash, Mihomo, Clash Verge Rev, Clash Mi, Clash Meta (CMFA), Clash Party, FlClash, Stash | `<уровень>.mihomo.mrs`, `<уровень>.mihomo.yaml`, `<уровень>.clash.yaml` |
| Shadowrocket, Surge, Loon, Egern | `<уровень>.surge.list` |
| Quantumult X | `<уровень>.quantumultx.list` |
| MikroTik | `<уровень>.mikrotik.rsc`, `<уровень>.mikrotik-ipv6.rsc` |
| Keenetic | `<уровень>.keenetic.bat`, `<уровень>.keenetic-cli.txt` |
| OpenWrt | `<уровень>.openwrt.nft`, `<уровень>.dnsmasq.conf` |
| Windows, Linux, macOS | `<уровень>.windows.bat`, `<уровень>.linux.sh`, `<уровень>.macos.sh` |
| Просто списки | `<уровень>.ipv4.txt`, `<уровень>.ipv6.txt`, `<уровень>.domains.txt` |

- **WireGuard и AmneziaWG.** Чтобы сервисы из списка шли напрямую, замените `AllowedIPs` в секции `[Peer]` на значение из `.wireguard-inverted.txt`. Файл `.wireguard.txt` отправляет в туннель только подсети списка.
- **Xray.** В общих файлах выберите нужный тег, например `geoip:ru-lite` или `geosite:ru-standard`. Для своего списка используйте `geoip:ru-custom`.
- **Свой список.** Для sing-box браузер создаёт исходный JSON вместо бинарного SRS. Для Clash и Mihomo он выдаёт YAML (`classical`) вместо MRS.
- **IPv6.** У WireGuard, sing-box, Clash и OpenWrt есть правила для обоих семейств адресов. Для MikroTik скачайте дополнительный файл `.mikrotik-ipv6.rsc`.

</details>

### Как часто обновляются списки?

[Сборка](https://github.com/kyoresuas/ru-direct/actions/workflows/update.yml) запускается ежедневно около 06:00 по Москве. Если подсети или домены изменились, бот публикует [новый набор файлов](https://github.com/kyoresuas/ru-direct/releases/latest) с описанием изменений.

Один и тот же файл можно скачать из релиза, через [jsDelivr](https://www.jsdelivr.com/package/gh/kyoresuas/ru-direct) или из ветки `release`. Например, для IPv4-подсетей Standard подставьте `ru-standard.ipv4.txt` вместо `<файл>`.

```text
https://github.com/kyoresuas/ru-direct/releases/latest/download/<файл>
https://cdn.jsdelivr.net/gh/kyoresuas/ru-direct@release/<файл>
https://raw.githubusercontent.com/kyoresuas/ru-direct/release/<файл>
```

Частоту автоматических обновлений задаёт клиент. Если вы скачали файл вручную, для обновления импортируйте свежую версию.

## Проверка совместимости

Проверяем выбор клиента и уровня, ссылки и экспорт файлов на сайте. Отчёты [#33](https://github.com/kyoresuas/ru-direct/issues/33), [#34](https://github.com/kyoresuas/ru-direct/issues/34) и [#35](https://github.com/kyoresuas/ru-direct/issues/35) описывают содержимое файлов конкретных сборок.

Если вы проверили импорт и маршрутизацию на своём устройстве, [поделитесь результатом](https://github.com/kyoresuas/ru-direct/issues/new?template=client_check.yml). Укажите ОС, версию клиента, дату и имя файла. Не публикуйте свой IP, адрес сервера и конфигурацию VPN.

## Вопросы

### Почему приложение всё ещё видит VPN?

При прямом подключении сервис видит адрес вашего провайдера. При этом приложение может обнаружить VPN [на самом устройстве](https://rks.global/ru/research/vpn-detection/). Если оно просит выключить VPN, попробуйте исключить приложение из туннеля на Android, использовать отдельный рабочий профиль или настроить VPN на роутере.

### Как отправить через VPN только заблокированные сайты?

В rudirect адреса из списка идут напрямую. Для обратной схемы, когда через VPN идут только выбранные сайты, посмотрите [itdoginfo/allow-domains](https://github.com/itdoginfo/allow-domains) и [runetfreedom/russia-v2ray-rules-dat](https://github.com/runetfreedom/russia-v2ray-rules-dat).

### Сайт по-прежнему открывается через VPN. Что проверить?

[Проверьте домен](https://kyoresuas.github.io/ru-direct/#check) и сравните результат с IP-адресом, который получает ваше устройство. Если адрес сервиса отсутствует в нужном уровне, [сообщите о пропуске](https://github.com/kyoresuas/ru-direct/issues/new?template=not_working.yml). Если сервиса ещё нет в каталоге, [предложите его](#добавить-сервис).

### Что проверить при подключении по IPv6?

Проверьте IPv6-адрес отдельно и убедитесь, что выбранный [формат](#форматы) поддерживает IPv6. Правила для IPv4 не распространяются на IPv6.

### Что делать, если VPN долго подключается?

Попробуйте [Lite](https://kyoresuas.github.io/ru-direct/?tier=ru-lite#setup) или [соберите свой список](#свой-список) из нужных сервисов. Это может ускорить подключение, если клиент добавляет маршруты по одному.

### Почему нельзя добавить всю сеть хостинга или CDN?

На одних адресах хостинга или CDN могут работать разные сайты. Если добавить всю сеть, часть постороннего трафика тоже пойдёт мимо VPN.

### Можно ли использовать списки в своём проекте?

Да, по [лицензии MIT](LICENSE). Для автоматических обновлений используйте постоянные ссылки на [файлы релиза](#как-часто-обновляются-списки).

## Как собирается

1. В [конфигурации сервисов](config/services) храним домены с сайтов и из приложений [RuStore](https://www.rustore.ru/), собственные ASN сервисов и обоснования для ручных подсетей. В `apps` указываем пакет, версию и дату разбора APK. Для части приложений в `notes` есть SHA-256 исходного APK.
2. Российские сети берём из [RIPEstat](https://stat.ripe.net/), при недоступности источника используем ipdeny. Проверяем владельцев ASN и страну анонсируемых подсетей.
3. Для доменов запрашиваем записи A и AAAA. За пределами собственных сетей сервиса добавляем только российские IP по одному (`/32` или `/128`) либо подсеть узла российского CDN.
4. Из всех уровней вычитаем служебные адреса, сети из [guard.json](config/guard.json) и [явные исключения](config/exclude.txt). Среди исключённых сетей есть Cloudflare, AWS, Fastly, Google и anycast. Доменные правила могут дать другой результат при повторном запросе DNS.
5. Объединяем подсети и проверяем лимиты IPv4. При превышении лимита Lite или Standard сборка останавливается.
6. Генератор на TypeScript создаёт файлы из общих данных. Утилиты для сборки бинарных файлов `.srs` и `.mrs` загружает команда `npm run tools`.

[Состав списков](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/services.json) · [Размеры и время сборки](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/manifest.json) · [SHA-256](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/SHA256SUMS) · [CI](https://github.com/kyoresuas/ru-direct/actions/workflows/ci.yml)

## Добавить сервис

[Предложите сервис](https://github.com/kyoresuas/ru-direct/issues/new?template=add_service.yml) через GitHub Issues или подготовьте pull request.

1. Выберите категорию в `config/services` и укажите имя, уровень `lite` или `standard` и домены из реального трафика.
2. Для собственных ASN сервиса укажите часть имени владельца из RIPE в `holder`. Для каждой ручной подсети заполните `reason`.
3. Выполните `npm run verify` и `npm run update`. Проверьте размеры уровней и откройте pull request по [инструкции](CONTRIBUTING.md).

## Разработка

Нужен Node.js 22 или новее. Запускайте команды из корня репозитория. [Карта проекта](AGENTS.md) описывает модули и правила сборки.

### Генератор

```bash
npm ci
npm run tools               # скачать компиляторы для .srs и .mrs
npm run update              # собрать списки в dist/
npm run generate            # пересобрать из кэша без сети
npm run verify              # проверить конфигурацию и владельцев ASN
npm run verify -- --offline # проверить конфигурацию без сети
npm run lint
npm test
```

### Проверка адреса из терминала

После `npm ci` команда `check` читает списки из `dist/`. Недостающие файлы она скачивает из ветки `release`.

```bash
npm run check -- ozon.ru
npm run check -- 185.73.193.68
```

### Сайт

```bash
npm ci --prefix site
npm run dev --prefix site
```

Откройте [localhost:3000/ru-direct/](http://localhost:3000/ru-direct/). Для проверки типов запустите `npm run typecheck --prefix site`. Команда `npm run build --prefix site` соберёт статический сайт на Next.js в `site/out/`.

## Поддержать проект

[Поставьте звезду](https://github.com/kyoresuas/ru-direct) или поделитесь списком с теми, кто настраивает VPN. Спасибо [всем, кто уже поддержал проект](https://github.com/kyoresuas/ru-direct/stargazers).

<details>
<summary>Поддержать разработку переводом</summary>

| Сеть | Адрес |
| --- | --- |
| TON | `kyoresuas.ton` или `UQATzyMcVoZudjaA5Rc9w5TV_lIqxh9DPk0gSnjkLVvwEVqz` |
| USDT в сети TRON (TRC-20) | `TJSLjDo4yRgHr9JqqEcrkbC51bP9DCiBC7` |

Перед переводом проверьте сеть.

</details>

## Связаться

[GitHub Issues](https://github.com/kyoresuas/ru-direct/issues) · [Telegram @stercuss](https://t.me/stercuss) · [hey@kyoresuas.com](mailto:hey@kyoresuas.com)

## Дисклеймер

Проект не связан с разработчиками перечисленных VPN-клиентов. Мы не получаем спонсорской поддержки от VPN-сервисов и не рекламируем их.

## Лицензия

[MIT](LICENSE)
