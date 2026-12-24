<h1 id="rudirect" align="center"><img src="site/public/assets/mark.svg" width="42" height="28" alt=""> rudirect</h1>

<p align="center">
  <strong>IP ranges and domain lists for VPN split tunneling</strong><br>
  Connect directly to selected Russian services and keep other traffic on your VPN
</p>

<p align="center">
  <strong>305</strong> services in <strong>20</strong> categories · <strong>38</strong> clients and platforms · <strong>27</strong> formats
</p>

<p align="center">
  <strong><a href="https://kyoresuas.github.io/ru-direct/#services">Build your own list</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#setup">Choose a preset</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#check">Check an address</a></strong>
</p>

<p align="center"><a href="README.md">Русский</a> · <a href="#where-rudirect-is-used">Used by</a> · <a href="#formats">Formats</a> · <a href="#compatibility-checks">Compatibility</a> · <a href="CONTRIBUTING.md">Contributing</a></p>

## Build your own list

Select the services you want to reach directly in the [catalogue](https://kyoresuas.github.io/ru-direct/#services). Choose your VPN client, router or operating system and click **Скачать список** (Download list). The site is in Russian.

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#services"><img src="site/assets/preview.png" width="900" alt="Custom list builder with service search, selected services and a VPN client picker"></a>
</p>

Your browser builds the file locally from the IP ranges of the services you select. Only [presets](#presets) include domain rules.

Click **Поделиться списком** (Share list) to save the services and format in a link. To update the routes, open the link, download a fresh file and import it again.

<a name="download"></a>

## Presets

Click a tier name to open it on the site. Select your client or device and expand **Как подключить** (Setup instructions).

| Tier | What goes direct | IPv4 prefixes |
| --- | --- | --- |
| [**Lite**](https://kyoresuas.github.io/ru-direct/?tier=ru-lite#setup) | Banks, payment systems, government services, social networks and messaging apps | Up to 500 |
| [**Standard**](https://kyoresuas.github.io/ru-direct/?tier=ru-standard#setup) | All services in the catalogue, including shopping, delivery, maps, transport and streaming | Up to 2,000 |
| [**Full**](https://kyoresuas.github.io/ru-direct/?tier=ru-full#setup) | Everything in Standard plus Russian networks from RIPE after [exclusions](#how-it-is-built) | Thousands |

Standard and Full share the same domain list. Use the Full IP list on a router or computer that can handle thousands of routes.

<details>
<summary>Preview the client and tier picker</summary>

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#setup"><img src="site/assets/preset.png" width="900" alt="Preset tab with a VPN client picker, tier selection and download button"></a>
</p>

</details>

For manual import, click **Скачать список** (Download list). If your client can refresh remote rule sets, use **Скопировать ссылку** (Copy link). **Поделиться настройками** (Share settings) gives you a link to the site with your client and tier selected.

## Check an address

Enter an IP address, domain or URL in the [address checker](https://kyoresuas.github.io/ru-direct/#check) to see which presets include the IP address. The checker skips domain rules and custom lists.

Your browser checks IP addresses locally. For a domain, it queries Cloudflare or Google and checks up to six IPv4 and IPv6 addresses in total. Your device may resolve the domain to a different address, and the actual route depends on your VPN settings.

## Where rudirect is used

- [Hiddify Geo](https://github.com/hiddify/hiddify-geo/blob/18aed3f01c5abe54ff0a038d1b60366a1bd291b5/scripts/build_ru.py#L2-L6) adds rudirect domains and IP ranges to its routing rules for Russia and applies its own exclusions.
- [Wayhop](https://github.com/awadak3davra/wayhop/blob/527c4fd0a42add55525e34367a4fe7d29e08ab8c/internal/model/catalog.go#L166-L171) lets you route traffic using the Lite and Standard domain lists or the Standard IPv4 ranges.
- [Yonik](https://github.com/MYRSGRAL/yonik/blob/572b0c3cf0bd17e197a85721870b3739ba1ce2be/crates/yonik-desktop/assets/ru-direct/README.md#L3-L11) bundles the Standard domain, IPv4 and IPv6 lists with its desktop app for offline use.

## Formats

[Select your client or device](https://kyoresuas.github.io/ru-direct/#setup) to get the right format. For manual setup, the [latest release](https://github.com/kyoresuas/ru-direct/releases/latest) includes routing rules, scripts and plain text lists of IPv4 ranges, IPv6 ranges and domains.

<details>
<summary>All 27 formats by client and platform</summary>

Replace `<tier>` with `ru-lite`, `ru-standard` or `ru-full`.

| Client, router or OS | Files |
| --- | --- |
| AmneziaVPN | `<tier>.amnezia.json` (IPv4), `<tier>.amnezia-domains.json` (IPv4 and domains) |
| AmneziaWG, WireGuard | `<tier>.wireguard.txt`, `<tier>.wireguard-inverted.txt` |
| sing-box, Hiddify, NekoBox, NekoRay, Exclave, Karing, Throne, Podkop | `<tier>.singbox.srs`, `<tier>.singbox.json` |
| Xray, v2rayN, v2rayNG, v2RayTun, V2Box, Happ, Streisand, Invisible Man XRay, v2rayA, XKeen | `geoip.dat`, `geosite.dat`, `<tier>.v2rayn.json`, `<tier>.happ.json` |
| Clash, Mihomo, Clash Verge Rev, Clash Mi, Clash Meta (CMFA), Clash Party, FlClash, Stash | `<tier>.mihomo.mrs`, `<tier>.mihomo.yaml`, `<tier>.clash.yaml` |
| Shadowrocket, Surge, Loon, Egern | `<tier>.surge.list` |
| Quantumult X | `<tier>.quantumultx.list` |
| MikroTik | `<tier>.mikrotik.rsc`, `<tier>.mikrotik-ipv6.rsc` |
| Keenetic | `<tier>.keenetic.bat`, `<tier>.keenetic-cli.txt` |
| OpenWrt | `<tier>.openwrt.nft`, `<tier>.dnsmasq.conf` |
| Windows, Linux, macOS | `<tier>.windows.bat`, `<tier>.linux.sh`, `<tier>.macos.sh` |
| Plain lists | `<tier>.ipv4.txt`, `<tier>.ipv6.txt`, `<tier>.domains.txt` |

- **WireGuard and AmneziaWG.** To keep listed services outside the tunnel, replace `AllowedIPs` in `[Peer]` with the value from `.wireguard-inverted.txt`. The `.wireguard.txt` file sends only the listed ranges through the tunnel.
- **Xray.** Select a tag in the shared files, such as `geoip:ru-lite` or `geosite:ru-standard`. For a custom list, use `geoip:ru-custom`.
- **Custom lists.** The browser exports source JSON in place of binary SRS for sing-box and `classical` YAML in place of MRS for Clash and Mihomo.
- **IPv6.** WireGuard, sing-box, Clash and OpenWrt have rules for both address families. For MikroTik, also download `.mikrotik-ipv6.rsc`.

</details>

### How often are the lists updated?

The [daily build](https://github.com/kyoresuas/ru-direct/actions/workflows/update.yml) runs around 03:00 UTC. When the IP ranges or domains change, the bot publishes [updated files and release notes](https://github.com/kyoresuas/ru-direct/releases/latest).

Use the same filename for GitHub releases, [jsDelivr](https://www.jsdelivr.com/package/gh/kyoresuas/ru-direct) and the `release` branch. For example, replace `<file>` with `ru-standard.ipv4.txt` for the Standard IPv4 list.

```text
https://github.com/kyoresuas/ru-direct/releases/latest/download/<file>
https://cdn.jsdelivr.net/gh/kyoresuas/ru-direct@release/<file>
https://raw.githubusercontent.com/kyoresuas/ru-direct/release/<file>
```

Your client controls how often a subscription refreshes. If you imported a file manually, repeat the import to update it.

## Compatibility checks

We check client and tier selection, download links and file exports on the site. Reports [#33](https://github.com/kyoresuas/ru-direct/issues/33), [#34](https://github.com/kyoresuas/ru-direct/issues/34) and [#35](https://github.com/kyoresuas/ru-direct/issues/35) cover the contents of specific builds.

If you tested import and routing on your device, [share your results](https://github.com/kyoresuas/ru-direct/issues/new?template=client_check.yml). Include your OS, client version, date and filename. Leave out your IP address, server address and VPN configuration.

## FAQ

### Why can an app still detect my VPN?

A service you reach directly sees your ISP's IP address. An app may still [detect a VPN on the device](https://rks.global/ru/research/vpn-detection/). If it asks you to turn off your VPN, try excluding the app from the tunnel on Android, using a separate work profile or running the VPN on your router.

### How do I route only blocked sites through my VPN?

With rudirect, listed destinations bypass the VPN. To send only selected sites through the VPN, see [itdoginfo/allow-domains](https://github.com/itdoginfo/allow-domains) and [runetfreedom/russia-v2ray-rules-dat](https://github.com/runetfreedom/russia-v2ray-rules-dat).

### A site still goes through my VPN. What should I check?

[Check the domain](https://kyoresuas.github.io/ru-direct/#check) and compare the results with the IP address your device resolves. If the service’s IP address is missing from your tier, [report a missing address](https://github.com/kyoresuas/ru-direct/issues/new?template=not_working.yml). If the service is missing from the catalogue, [suggest it](#add-a-service).

### What should I check if I use IPv6?

Check the IPv6 address separately and make sure your chosen [format](#formats) supports IPv6. IPv4 rules do not cover IPv6 traffic.

### What if my VPN takes a long time to connect?

Try [Lite](https://kyoresuas.github.io/ru-direct/?tier=ru-lite#setup) or [build a custom list](#build-your-own-list) with just the services you need. A smaller list can speed up connection setup when the client adds routes one at a time.

### Why leave out shared hosting and CDN ranges?

Unrelated websites can share the same hosting or CDN addresses. Adding an entire network would send some of that traffic outside the VPN.

### Can I use the lists in my own project?

Yes, under the [MIT license](LICENSE). Use the stable [release URLs](#how-often-are-the-lists-updated) for automatic updates.

## How it is built

1. We keep domains from websites and [RuStore](https://www.rustore.ru/) apps, service-owned ASNs and reasons for manual prefixes in the [service configs](config/services). The `apps` field records the package name, version and review date. Some entries also have the APK's SHA-256 in `notes`.
2. We get Russian prefixes from [RIPEstat](https://stat.ripe.net/), with ipdeny as a fallback. We verify ASN holders and check the country of each announced prefix.
3. We look up A and AAAA records. Outside a service's own networks, we include individual Russian IPs (`/32` or `/128`) or the prefix of a Russian CDN node.
4. We remove reserved addresses, networks in [guard.json](config/guard.json) and [explicit exclusions](config/exclude.txt) from every tier. These include Cloudflare, AWS, Fastly, Google and anycast networks. Domain rules may produce different results when a client resolves a name again.
5. We aggregate prefixes and check the IPv4 limits. The build stops if Lite or Standard exceeds its limit.
6. A TypeScript generator creates all files from the same data. The tools installed by `npm run tools` compile binary `.srs` and `.mrs` files.

[Service catalogue](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/services.json) · [File sizes and build time](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/manifest.json) · [SHA-256](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/SHA256SUMS) · [CI](https://github.com/kyoresuas/ru-direct/actions/workflows/ci.yml)

## Add a service

[Suggest a service](https://github.com/kyoresuas/ru-direct/issues/new?template=add_service.yml) in GitHub Issues or submit a pull request.

1. Pick a category in `config/services`. Add the name, tier (`lite` or `standard`) and domains observed in real traffic.
2. For ASNs the service owns, set `holder` to part of the holder name in RIPE. Provide a `reason` for each manual prefix.
3. Run `npm run verify` and `npm run update`. Check the tier sizes and follow the [contribution guide](CONTRIBUTING.md) to open a pull request.

## Development

Use Node.js 22 or newer and run commands from the repository root. See the [project map](AGENTS.md) for modules and build rules.

### Generator

```bash
npm ci
npm run tools               # download the tools for .srs and .mrs
npm run update              # build lists into dist/
npm run generate            # rebuild from the local cache without network access
npm run verify              # validate configs and ASN holders
npm run verify -- --offline # validate configs offline
npm run lint
npm test
```

### Check an address from the terminal

After `npm ci`, the `check` command reads lists from `dist/` and downloads any missing files from the `release` branch.

```bash
npm run check -- ozon.ru
npm run check -- 185.73.193.68
```

### Website

```bash
npm ci --prefix site
npm run dev --prefix site
```

Open [localhost:3000/ru-direct/](http://localhost:3000/ru-direct/). Run `npm run typecheck --prefix site` to check types. Run `npm run build --prefix site` to export the static Next.js site to `site/out/`.

## Support the project

[Star the repository](https://github.com/kyoresuas/ru-direct) or share a list with someone setting up a VPN. Thanks to [everyone who has starred the project](https://github.com/kyoresuas/ru-direct/stargazers).

<details>
<summary>Support development with a donation</summary>

| Network | Address |
| --- | --- |
| TON | `kyoresuas.ton` or `UQATzyMcVoZudjaA5Rc9w5TV_lIqxh9DPk0gSnjkLVvwEVqz` |
| USDT on TRON (TRC-20) | `TJSLjDo4yRgHr9JqqEcrkbC51bP9DCiBC7` |

Check the network before sending funds.

</details>

## Contact

[GitHub Issues](https://github.com/kyoresuas/ru-direct/issues) · [Telegram @stercuss](https://t.me/stercuss) · [hey@kyoresuas.com](mailto:hey@kyoresuas.com)

## Disclaimer

This project is independent of the VPN client developers listed here. We accept no sponsorship from VPN services and do not advertise them.

## License

[MIT](LICENSE)
