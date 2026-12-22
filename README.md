<h1 id="rudirect" align="center"><img src="site/public/assets/mark.svg" width="42" height="28" alt=""> rudirect</h1>

<p align="center">Российские сервисы из списка работают напрямую, остальной трафик идёт через VPN</p>

<p align="center">
  <strong><a href="https://kyoresuas.github.io/ru-direct/#services">Собрать свой список</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#setup">Скачать готовый список</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#check">Проверить адрес</a></strong>
</p>

<p align="center"><a href="README_EN.md">English</a> · <a href="#форматы">Форматы</a> · <a href="#проверка-совместимости">Совместимость</a> · <a href="CONTRIBUTING.md">Как помочь</a></p>

## Свой список

В [каталоге](https://kyoresuas.github.io/ru-direct/#services) 91 сервис. Отметьте нужные, например Сбербанк, Т-Банк и Госуслуги. Выберите VPN-клиент и нажмите **Скачать список**.

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#services"><img src="site/assets/preview.png" width="900" alt="Вкладка «Свой список» с поиском по каталогу, выбранными сервисами и выбором VPN-клиента"></a>
</p>

Браузер соберёт файл из IP-подсетей выбранных сервисов без доменных правил. В меню 25 вариантов для клиентов и ОС, а также отдельные TXT для IPv4 и IPv6.

Нажмите **Поделиться списком**, чтобы сохранить сервисы и формат в ссылке. Для обновления маршрутов откройте её, скачайте свежий файл и снова импортируйте его в клиент.

## Скачать

На вкладке [Готовый список](https://kyoresuas.github.io/ru-direct/#setup) выберите клиент и один из трёх уровней. Раскройте раздел **Как подключить**, чтобы посмотреть инструкцию.

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#setup"><img src="site/assets/preset.png" width="900" alt="Вкладка «Готовый список» с выбором VPN-клиента, уровня и кнопкой скачивания"></a>
</p>

### Какой уровень выбрать?

| Уровень | Что идёт напрямую | AmneziaVPN |
| --- | --- | --- |
| **Lite** | Банки, Мир и СБП, Госуслуги, ФНС, VK, ОК, Mail.ru, MAX, Дзен и Rutube. До 500 подсетей IPv4 | [Скачать Lite](https://github.com/kyoresuas/ru-direct/releases/latest/download/ru-lite.amnezia.json) |
| **Standard** | Всё из Lite плюс Яндекс, Ozon, Wildberries, Авито, 2ГИС, операторы, доставка и стриминги. До 2 000 подсетей IPv4 | [Скачать Standard](https://github.com/kyoresuas/ru-direct/releases/latest/download/ru-standard.amnezia.json) |
| **Full** | Всё из Standard плюс российские сети по данным RIPE с учётом исключений. Тысячи маршрутов для роутеров и компьютеров | [Скачать Full](https://github.com/kyoresuas/ru-direct/releases/latest/download/ru-full.amnezia.json) |

Для подписки в клиенте нажмите **Скопировать ссылку**. Чтобы отправить кому-то ссылку на сайт с выбранным клиентом и уровнем, нажмите **Поделиться настройками**.

## Импорт в AmneziaVPN

1. Скачайте JSON на устройство. Если у вас уже есть свои правила для сайтов, сохраните их перед заменой списка.
2. Откройте **Настройки подключения → Split Tunneling → Site-based split tunneling**.
3. Выберите **Адреса из списка не идут через VPN**.
4. Нажмите **⋮ → Import → Replace site list** и укажите файл.
5. Включите раздельное туннелирование и переподключитесь к VPN.

Если в набор входит Яндекс, откройте [Яндекс Интернетометр](https://yandex.ru/internet). При прямом подключении вы увидите IP своего провайдера. Эта проверка показывает только маршрут до Яндекса.

## Проверить адрес

Введите IP, домен или ссылку в [поиск по спискам](https://kyoresuas.github.io/ru-direct/#check). Браузер сверит IP с тремя уровнями локально. Для домена он запросит адреса у Cloudflare или Google и проверит до шести адресов IPv4 и IPv6. Фактический маршрут зависит от настроек VPN и DNS на устройстве.

В терминале после `npm ci` можно проверить локальные списки из `dist/`. Недостающие файлы команда загрузит из последнего релиза.

```bash
npm run check -- ozon.ru
npm run check -- 185.73.193.68
```

## Форматы

В [последнем релизе](https://github.com/kyoresuas/ru-direct/releases/latest) доступны 27 форматов. Вместо `<уровень>` подставьте `ru-lite`, `ru-standard` или `ru-full`.

| Клиент | Файлы |
| --- | --- |
| AmneziaVPN | `<уровень>.amnezia.json`, `<уровень>.amnezia-domains.json` |
| AmneziaWG, WireGuard | `<уровень>.wireguard.txt`, `<уровень>.wireguard-inverted.txt` |
| sing-box, Hiddify, NekoBox, Karing, Throne, Podkop | `<уровень>.singbox.srs`, `<уровень>.singbox.json` |
| Xray, v2rayN, v2rayNG, Happ, Streisand | `geoip.dat`, `geosite.dat`, `<уровень>.v2rayn.json`, `<уровень>.happ.json` |
| Clash, Mihomo, Clash Verge Rev, FlClash | `<уровень>.mihomo.mrs`, `<уровень>.mihomo.yaml`, `<уровень>.clash.yaml` |
| Shadowrocket, Surge, Loon | `<уровень>.surge.list` |
| Quantumult X | `<уровень>.quantumultx.list` |
| MikroTik | `<уровень>.mikrotik.rsc`, `<уровень>.mikrotik-ipv6.rsc` |
| Keenetic | `<уровень>.keenetic.bat`, `<уровень>.keenetic-cli.txt` |
| OpenWrt | `<уровень>.openwrt.nft`, `<уровень>.dnsmasq.conf` |
| Windows, Linux, macOS | `<уровень>.windows.bat`, `<уровень>.linux.sh`, `<уровень>.macos.sh` |
| Просто списки | `<уровень>.ipv4.txt`, `<уровень>.ipv6.txt`, `<уровень>.domains.txt` |

- **AmneziaVPN.** Для обычного импорта возьмите `.amnezia.json`. В `.amnezia-domains.json` есть ещё и домены, для которых настольный клиент 5.x заново запрашивает IP при подключении.
- **WireGuard и AmneziaWG.** Чтобы сервисы из списка шли напрямую, замените `AllowedIPs` в секции `[Peer]` на значение из `.wireguard-inverted.txt`. Файл `.wireguard.txt` отправляет в туннель только подсети списка.
- **Xray.** В общих файлах выберите нужный тег, например `geoip:ru-lite` или `geosite:ru-standard`. Для своего списка используйте `geoip:ru-custom`.
- **Свой список.** Для sing-box браузер создаёт исходный JSON вместо бинарного SRS. Для Clash и Mihomo он выдаёт YAML (`classical`) вместо MRS.

### Как часто обновляются списки?

[Сборка](https://github.com/kyoresuas/ru-direct/actions/workflows/update.yml) запускается ежедневно около 06:00 по Москве. Изменения за сутки смотрите в [описании релиза](https://github.com/kyoresuas/ru-direct/releases/latest). Для ручной загрузки, подписки через [jsDelivr](https://www.jsdelivr.com/package/gh/kyoresuas/ru-direct) и доступа к ветке `release` используйте одно и то же имя файла.

```text
https://github.com/kyoresuas/ru-direct/releases/latest/download/<файл>
https://cdn.jsdelivr.net/gh/kyoresuas/ru-direct@release/<файл>
https://raw.githubusercontent.com/kyoresuas/ru-direct/release/<файл>
```

При подписке частоту обновлений задаёт клиент. Если вы импортировали файл вручную, повторите импорт после обновления.

## Проверка совместимости

На сайте проверяем выбор клиента и уровня, ссылки и экспорт. Отчёты о содержимом файлов для [AmneziaVPN](https://github.com/kyoresuas/ru-direct/issues/33), [Karing и Hiddify](https://github.com/kyoresuas/ru-direct/issues/34) и [Keenetic](https://github.com/kyoresuas/ru-direct/issues/35) относятся к конкретным сборкам.

Импорт и маршрутизацию нужно проверять на устройстве. В [форме проверки клиента](https://github.com/kyoresuas/ru-direct/issues/new?template=client_check.yml) укажите ОС, версию клиента, дату, файл и результат. Не публикуйте свой IP, адрес сервера и конфигурацию VPN.

## Вопросы

### Что список закрывает, а что нет

При прямом подключении сервис видит адрес вашего провайдера. При этом приложение может обнаружить VPN [на самом устройстве](https://rks.global/ru/research/vpn-detection/). Если оно просит выключить VPN, попробуйте исключить приложение из туннеля на Android, использовать отдельный рабочий профиль или настроить VPN на роутере.

### Чем отличается от блок-листов

| Правило | Сервис есть в списке | Сервиса нет в списке |
| --- | --- | --- |
| rudirect | Напрямую | Через VPN |
| Блок-лист | Через VPN | Напрямую |

Для маршрутизации по заблокированным ресурсам посмотрите [itdoginfo/allow-domains](https://github.com/itdoginfo/allow-domains) и [runetfreedom/russia-v2ray-rules-dat](https://github.com/runetfreedom/russia-v2ray-rules-dat).

### Сайт не открывается напрямую. Как добавить?

[Проверьте домен](https://kyoresuas.github.io/ru-direct/#check) и сравните результат с адресом, который получает ваше устройство. Если подсети нет в нужном уровне, [создайте задачу](https://github.com/kyoresuas/ru-direct/issues/new/choose) с доменом и IP сервиса или [добавьте сервис](#добавить-сервис) сами.

### У меня IPv6, что делать?

Файлы для AmneziaVPN содержат маршруты IPv4. Проверьте IPv6 отдельно. Правила для обоих семейств есть у WireGuard, sing-box, Clash и OpenWrt. Для MikroTik в релизе скачайте ещё и `.mikrotik-ipv6.rsc`.

### AmneziaVPN на Windows долго подключается с большим списком

Попробуйте Lite или соберите свой список. При добавлении тысяч маршрутов по одному подключение может занять несколько минут. Подробности в [задаче #2248](https://github.com/amnezia-vpn/amnezia-client/issues/2248) и [PR #2516](https://github.com/amnezia-vpn/amnezia-client/pull/2516).

### Почему в списке нет Cloudflare, AWS или Selectel целиком?

На одних адресах хостинга или CDN могут работать разные сайты. Если добавить всю сеть, часть постороннего трафика тоже пойдёт мимо VPN.

### Можно ли использовать списки в своём проекте?

Да, по [лицензии MIT](LICENSE). Для автоматических обновлений используйте постоянные ссылки на [файлы релиза](#как-часто-обновляются-списки).

## Как собирается

1. В [конфигурации сервисов](config/services) храним домены с сайтов и из приложений [RuStore](https://www.rustore.ru/), собственные ASN сервисов и обоснования для ручных подсетей. В `apps` указываем пакет, версию и дату разбора APK. Для части приложений в `notes` есть SHA-256 исходного APK.
2. Российские сети берём из [RIPEstat](https://stat.ripe.net/), при недоступности источника используем ipdeny. Проверяем владельцев ASN и страну анонсируемых подсетей.
3. Для доменов запрашиваем записи A и AAAA. За пределами собственных сетей сервиса добавляем только российские IP по одному (`/32` или `/128`) либо подсеть узла российского CDN.
4. Из всех уровней вычитаем служебные адреса, сети из [guard.json](config/guard.json) и [явные исключения](config/exclude.txt). Среди исключённых сетей есть Cloudflare, AWS, Fastly, Google и anycast. Доменные правила могут дать другой результат при повторном запросе DNS.
5. Объединяем подсети и проверяем лимиты IPv4. При превышении лимита Lite или Standard сборка останавливается.
6. Генератор на TypeScript создаёт файлы из общих данных. Бинарные `.srs` и `.mrs` компилируем с помощью sing-box и mihomo.

[Состав списков](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/services.json) · [Размеры и время сборки](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/manifest.json) · [SHA-256](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/SHA256SUMS) · [CI](https://github.com/kyoresuas/ru-direct/actions/workflows/ci.yml)

## Добавить сервис

1. Выберите категорию в `config/services` и укажите имя, уровень `lite` или `standard` и домены из реального трафика.
2. Для собственных ASN сервиса укажите часть имени владельца из RIPE в `holder`. Для каждой ручной подсети заполните `reason`.
3. Выполните `npm run verify` и `npm run update`. Проверьте размеры уровней и откройте pull request по [инструкции](CONTRIBUTING.md).

## Разработка

Нужен Node.js 22 или новее. Запускайте команды из корня репозитория. [Карта проекта](AGENTS.md) описывает модули и правила сборки.

### Генератор

```bash
npm ci
npm run tools               # скачать sing-box и mihomo
npm run update              # собрать списки в dist/
npm run generate            # пересобрать из кэша без сети
npm run verify              # проверить конфигурацию и владельцев ASN
npm run verify -- --offline # проверить конфигурацию без сети
npm run lint
npm test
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

Проект независим от Amnezia и других упомянутых клиентов. Мы не получаем спонсорской поддержки от VPN-сервисов и не рекламируем их.

## Лицензия

[MIT](LICENSE)
