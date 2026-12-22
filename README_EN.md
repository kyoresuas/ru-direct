<h1 id="rudirect" align="center"><img src="site/public/assets/mark.svg" width="42" height="28" alt=""> rudirect</h1>

<p align="center">Connect directly to the Russian services you choose and keep everything else on your VPN</p>

<p align="center">
  <strong><a href="https://kyoresuas.github.io/ru-direct/#services">Build your own list</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#setup">Download a preset</a></strong> ·
  <strong><a href="https://kyoresuas.github.io/ru-direct/#check">Check an address</a></strong>
</p>

<p align="center"><a href="README.md">Русский</a> · <a href="#formats">Formats</a> · <a href="#compatibility-checks">Compatibility</a> · <a href="CONTRIBUTING.md">Contributing</a></p>

## Build your own list

Choose from 91 services in the [catalogue](https://kyoresuas.github.io/ru-direct/#services). For example, select Sberbank, T-Bank and Gosuslugi, pick your VPN client and click **Скачать список** (Download list). The site is in Russian.

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#services"><img src="site/assets/preview.png" width="900" alt="Custom list builder with service search, selected services and a VPN client picker"></a>
</p>

Your browser builds the file locally from the selected IP ranges. Custom lists contain no domain rules. Choose from 25 client and OS options or download a plain text file for IPv4 or IPv6.

Click **Поделиться списком** (Share list) to save the services and format in a link. To update the routes, open the link, download a fresh file and import it again.

## Download

Open [Готовый список](https://kyoresuas.github.io/ru-direct/#setup) (Presets), pick your client and choose a tier. Expand **Как подключить** (Setup instructions) for the steps to follow in your client.

<p align="center">
  <a href="https://kyoresuas.github.io/ru-direct/#setup"><img src="site/assets/preset.png" width="900" alt="Preset tab with a VPN client picker, tier selection and download button"></a>
</p>

### Which tier should I pick?

| Tier | What goes direct | AmneziaVPN |
| --- | --- | --- |
| **Lite** | Banks, Mir and SBP payments, Gosuslugi, the tax service, VK, OK, Mail.ru, MAX, Dzen and Rutube. Up to 500 IPv4 prefixes | [Download Lite](https://github.com/kyoresuas/ru-direct/releases/latest/download/ru-lite.amnezia.json) |
| **Standard** | Lite plus Yandex, Ozon, Wildberries, Avito, 2GIS, carriers, delivery and streaming. Up to 2,000 IPv4 prefixes | [Download Standard](https://github.com/kyoresuas/ru-direct/releases/latest/download/ru-standard.amnezia.json) |
| **Full** | Standard plus Russian networks from RIPE after exclusions. For routers and computers that can handle thousands of routes | [Download Full](https://github.com/kyoresuas/ru-direct/releases/latest/download/ru-full.amnezia.json) |

Use **Скопировать ссылку** (Copy link) for a client subscription. **Поделиться настройками** (Share settings) gives you a link to the site with the client and tier already selected.

## Importing into AmneziaVPN

1. Download the JSON file to your device. Back up any existing site rules before replacing them.
2. Open **Connection settings → Split Tunneling → Site-based split tunneling**.
3. Choose **Addresses from the list should not be accessed via VPN**.
4. Select **⋮ → Import → Replace site list** and open the file.
5. Enable split tunneling and reconnect to the VPN.

If your list includes Yandex, open [Yandex Internetometer](https://yandex.ru/internet). A direct connection should show your ISP's IP address. This check covers the route to Yandex only.

## Check an address

Enter an IP address, domain or URL in the [address checker](https://kyoresuas.github.io/ru-direct/#check). Your browser compares IPs against all three tiers locally. For a domain, it queries Cloudflare or Google and checks up to six IPv4 and IPv6 addresses in total. The actual route depends on the VPN and DNS settings on your device.

After `npm ci`, check addresses in the terminal. The command reads local lists from `dist/` and downloads any missing files from the latest release.

```bash
npm run check -- ozon.ru
npm run check -- 185.73.193.68
```

## Formats

The [latest release](https://github.com/kyoresuas/ru-direct/releases/latest) includes 27 formats. Replace `<tier>` with `ru-lite`, `ru-standard` or `ru-full`.

| Client | Files |
| --- | --- |
| AmneziaVPN | `<tier>.amnezia.json`, `<tier>.amnezia-domains.json` |
| AmneziaWG, WireGuard | `<tier>.wireguard.txt`, `<tier>.wireguard-inverted.txt` |
| sing-box, Hiddify, NekoBox, Karing, Throne, Podkop | `<tier>.singbox.srs`, `<tier>.singbox.json` |
| Xray, v2rayN, v2rayNG, Happ, Streisand | `geoip.dat`, `geosite.dat`, `<tier>.v2rayn.json`, `<tier>.happ.json` |
| Clash, Mihomo, Clash Verge Rev, FlClash | `<tier>.mihomo.mrs`, `<tier>.mihomo.yaml`, `<tier>.clash.yaml` |
| Shadowrocket, Surge, Loon | `<tier>.surge.list` |
| Quantumult X | `<tier>.quantumultx.list` |
| MikroTik | `<tier>.mikrotik.rsc`, `<tier>.mikrotik-ipv6.rsc` |
| Keenetic | `<tier>.keenetic.bat`, `<tier>.keenetic-cli.txt` |
| OpenWrt | `<tier>.openwrt.nft`, `<tier>.dnsmasq.conf` |
| Windows, Linux, macOS | `<tier>.windows.bat`, `<tier>.linux.sh`, `<tier>.macos.sh` |
| Plain lists | `<tier>.ipv4.txt`, `<tier>.ipv6.txt`, `<tier>.domains.txt` |

- **AmneziaVPN.** Use `.amnezia.json` for a regular import. The `.amnezia-domains.json` variant adds domains that the 5.x desktop client resolves again on each connection.
- **WireGuard and AmneziaWG.** To keep listed services outside the tunnel, replace `AllowedIPs` in `[Peer]` with the value from `.wireguard-inverted.txt`. The `.wireguard.txt` file sends only the listed ranges through the tunnel.
- **Xray.** Select a tag in the shared files, such as `geoip:ru-lite` or `geosite:ru-standard`. For a custom list, use `geoip:ru-custom`.
- **Custom lists.** The browser exports source JSON in place of binary SRS for sing-box and `classical` YAML in place of MRS for Clash and Mihomo.

### How often are the lists updated?

The [daily build](https://github.com/kyoresuas/ru-direct/actions/workflows/update.yml) starts around 06:00 Moscow time (03:00 UTC). See the [release notes](https://github.com/kyoresuas/ru-direct/releases/latest) for daily changes. Use the same filename for manual downloads, [jsDelivr](https://www.jsdelivr.com/package/gh/kyoresuas/ru-direct) subscriptions and raw files on the `release` branch.

```text
https://github.com/kyoresuas/ru-direct/releases/latest/download/<file>
https://cdn.jsdelivr.net/gh/kyoresuas/ru-direct@release/<file>
https://raw.githubusercontent.com/kyoresuas/ru-direct/release/<file>
```

Your client controls how often a subscription refreshes. If you imported a file manually, repeat the import to update it.

## Compatibility checks

On the website we check client and tier selection, download links and exports. The [AmneziaVPN](https://github.com/kyoresuas/ru-direct/issues/33), [Karing and Hiddify](https://github.com/kyoresuas/ru-direct/issues/34) and [Keenetic](https://github.com/kyoresuas/ru-direct/issues/35) reports cover the contents of specific builds.

Import and routing still need testing on a device. Share your OS, client version, date, filename and results in the [client check form](https://github.com/kyoresuas/ru-direct/issues/new?template=client_check.yml). Leave out your IP address, server address and VPN configuration.

## FAQ

### What the list fixes and what it cannot

A service you reach directly sees your ISP's IP address. An app may still [detect a VPN on the device](https://rks.global/ru/research/vpn-detection/). If it asks you to turn off your VPN, try excluding the app from the tunnel on Android, using a separate work profile or running the VPN on your router.

### How it differs from blocklists

| Routing rule | Listed services | Other services |
| --- | --- | --- |
| rudirect | Direct | VPN |
| Blocklist | VPN | Direct |

To route blocked sites through the VPN, see [itdoginfo/allow-domains](https://github.com/itdoginfo/allow-domains) and [runetfreedom/russia-v2ray-rules-dat](https://github.com/runetfreedom/russia-v2ray-rules-dat).

### A site still goes through the VPN

[Check the domain](https://kyoresuas.github.io/ru-direct/#check) and compare the results with the address your device resolves. If the IP is missing from your tier, [open an issue](https://github.com/kyoresuas/ru-direct/issues/new/choose) with the domain, IP and service name or [add the service](#add-a-service) yourself.

### I have IPv6

AmneziaVPN files contain IPv4 routes. Check IPv6 separately. WireGuard, sing-box, Clash and OpenWrt have rules for both address families. For MikroTik, also download `.mikrotik-ipv6.rsc` from the release.

### AmneziaVPN on Windows connects for minutes with a big list

Try Lite or build a custom list. Adding thousands of routes one at a time can take several minutes. See [issue #2248](https://github.com/amnezia-vpn/amnezia-client/issues/2248) and [PR #2516](https://github.com/amnezia-vpn/amnezia-client/pull/2516).

### Why are Cloudflare, AWS or hosting providers not included?

Unrelated websites can share the same hosting or CDN addresses. Adding an entire network would send some of that traffic outside the VPN.

### Can I use the lists in my own project?

Yes, under the [MIT license](LICENSE). Use the stable [release URLs](#how-often-are-the-lists-updated) for automatic updates.

## How it is built

1. We keep domains from websites and [RuStore](https://www.rustore.ru/) apps, service-owned ASNs and reasons for manual prefixes in the [service configs](config/services). The `apps` field records the package name, version and review date. Some entries also have the APK's SHA-256 in `notes`.
2. We get Russian prefixes from [RIPEstat](https://stat.ripe.net/), with ipdeny as a fallback. We verify ASN holders and check the country of each announced prefix.
3. We look up A and AAAA records. Outside a service's own networks, we include individual Russian IPs (`/32` or `/128`) or the prefix of a Russian CDN node.
4. We remove reserved addresses, networks in [guard.json](config/guard.json) and [explicit exclusions](config/exclude.txt) from every tier. These include Cloudflare, AWS, Fastly, Google and anycast networks. Domain rules may produce different results when a client resolves a name again.
5. We aggregate prefixes and check the IPv4 limits. The build stops if Lite or Standard exceeds its limit.
6. A TypeScript generator creates all files from the same data. We use sing-box and mihomo to compile the binary `.srs` and `.mrs` files.

[Service catalogue](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/services.json) · [File sizes and build time](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/manifest.json) · [SHA-256](https://raw.githubusercontent.com/kyoresuas/ru-direct/release/SHA256SUMS) · [CI](https://github.com/kyoresuas/ru-direct/actions/workflows/ci.yml)

## Add a service

1. Pick a category in `config/services`. Add the name, tier (`lite` or `standard`) and domains observed in real traffic.
2. For ASNs the service owns, set `holder` to part of the holder name in RIPE. Provide a `reason` for each manual prefix.
3. Run `npm run verify` and `npm run update`. Check the tier sizes and follow the [contribution guide](CONTRIBUTING.md) to open a pull request.

## Development

Use Node.js 22 or newer and run commands from the repository root. See the [project map](AGENTS.md) for modules and build rules.

### Generator

```bash
npm ci
npm run tools               # download sing-box and mihomo
npm run update              # build lists into dist/
npm run generate            # rebuild from the local cache without network access
npm run verify              # validate configs and ASN holders
npm run verify -- --offline # validate configs offline
npm run lint
npm test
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

This project is independent of Amnezia and the other clients mentioned here. We accept no sponsorship from VPN services and do not advertise them.

## License

[MIT](LICENSE)
