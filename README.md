<p align="center">
  <a href="https://github.com/sxPanel/sxadmin"><img src="docs/readme/sxadmin.svg" width="100%" alt="sxAdmin — One menu, two views. F10 panel and F11 field controls"></a>
</p>

<p align="center">
  <a href="fxmanifest.lua"><img src="https://img.shields.io/badge/FiveM-Qbox-2563eb?style=flat-square" alt="FiveM with Qbox"></a>
  <a href="#permissions"><img src="https://img.shields.io/badge/Access-ACE%20%2B%20sxPanel-27864c?style=flat-square" alt="ACE and sxPanel permissions"></a>
  <a href="https://github.com/sxPanel/sxadmin/stargazers"><img src="https://img.shields.io/github/stars/sxPanel/sxadmin?style=flat-square&amp;cacheSeconds=3600" alt="GitHub stars"></a>
  <a href="https://discord.gg/hUM3pQeGFc"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=flat-square&amp;logo=discord&amp;logoColor=white" alt="Join the sxPanel Discord"></a>
  <a href="https://sxpanel.org"><img src="https://img.shields.io/badge/sxPanel-sxpanel.org-blue?style=flat-square" alt="Visit sxPanel"></a>
</p>

<p align="center">
  <strong>sxAdmin is an in-game admin menu for FiveM servers running Qbox.</strong><br>
  Target a player with F11, then press F10 to open their profile without searching again.
</p>

<p align="center">
  <a href="https://github.com/sxPanel/sxadmin/archive/refs/heads/main.zip"><img src="docs/readme/buttons/download.svg" alt="Download sxAdmin" height="42"></a>
  <a href="#install"><img src="docs/readme/buttons/quick-start.svg" alt="Quick start" height="42"></a>
  <a href="#using-the-menu"><img src="docs/readme/buttons/controls.svg" alt="Controls" height="42"></a>
  <a href="#configuration"><img src="docs/readme/buttons/config.svg" alt="Configuration" height="42"></a>
  <a href="#permissions"><img src="docs/readme/buttons/permissions.svg" alt="Permissions" height="42"></a>
</p>

[![F10 admin panel with a searchable roster, pinned tools and the selected player's actions](docs/readme/panel.webp)](docs/readme/panel.webp)

<details>
<summary><strong>Preview F11 field controls</strong></summary>

[![F11 field controls with player health, armor, target switching and numbered actions](docs/readme/field.webp)](docs/readme/field.webp)

</details>

## Highlights

<table>
<tr>
<td width="50%" valign="top">

### Player management

- Search by name, server ID, citizen ID or job.
- Review notes, warnings and character details.
- Heal, feed or revive several players at once.

</td>
<td width="50%" valign="top">

### Field controls

- Target the player in your sights.
- Switch players with `Q` and `E` while spectating.
- Use number keys to act without leaving the game view.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Vehicles and inventory

- Repair, refuel or customize a vehicle.
- Spawn a temporary car or give someone ownership.
- Inspect inventories, stashes and trunks.

</td>
<td width="50%" valign="top">

### Staff and moderation

- Toggle staff duty and manage staff tags.
- Warn, kick or ban with a recorded reason.
- Use [sxPanel](https://sxpanel.org) for moderation history or keep local records.

</td>
</tr>
</table>

## Install

1. [Download the main branch](https://github.com/sxPanel/sxadmin/archive/refs/heads/main.zip) and extract it into your server's `resources` directory. Rename the folder to `sxAdmin` so the manifest sits at `resources/sxAdmin/fxmanifest.lua`.
2. Open [config.lua](config.lua). Check the commands and keys in section 1, then match the resource names in section 2 to your server.
3. **Choose where moderation runs.** By default, sxAdmin sends warnings, kicks, bans and announcements to [sxPanel](https://github.com/sxPanel/sxpanel). Start its `monitor` resource first. If you run sxAdmin on its own, disable [sxPanel moderation](#sxpanel-moderation) in section 2.
4. Review [staff permissions](#permissions). Start your permission sync resources and any [integrations](#integrations) you use before sxAdmin. Keep this order in `server.cfg` and skip entries you already start earlier.

   ```cfg
   ensure ox_lib
   ensure qbx_core
   ensure sxAdmin
   ```

5. Join as an authorized staff member. Open the roster with `F10` or `/am`, then try `F11` near another player.

> **Upgrading?** Back up [stored data](#stored-data) and your configuration. Copy your moderation settings into `Config.Integrations.SxPanelModeration` in the new config. If you use external ACE mappings, update your panel aliases to the `sxpanel.*` prefix. This version bundles [shared/utils.lua](shared/utils.lua) and no longer requires `snipz_lib`.

## Using the menu

| Control | What it does |
| --- | --- |
| `F10` · `/am` · `/adminmenu` | Open the admin panel. It starts on your own character the first time and remembers the last page you visited. |
| `/` in Players | Focus the roster search. Use the arrow keys and `Enter` to select a match. Click a column heading to sort. |
| `Ctrl` + `K` | Search players, pages and actions. Press `Tab` for the first player match. Enter `heal 12` to heal ID 12 once while keeping your selection. |
| `F11` · `/sxadmin_wheel` | Open field controls. The menu tries the player in your sights, then the nearest player in range, then yourself. |
| `Q` · `E` · `Tab` in F11 | Cycle through players or search by name. You can also click the name marker. |
| Number keys in F11 | Trigger the action shown beside each number. With full access, Player actions has Inventory on `6`, More on `7`, Heal on `8` and Feed on `9`. |
| `F10` from F11 | Keep the current player selected as you switch to the full panel. |
| `Esc` | Back out of a search or confirmation, then close the menu. |

<details>
<summary><strong>Player profiles, quick tools and bulk actions</strong></summary>

- In **Players**, select a row for actions, **Items &amp; money**, **Warnings &amp; moderation** and **Notes &amp; history**. Open **Full profile** for more detail. Changing players clears unfinished forms.
- For moderation, select the action, enter a reason and duration where applicable, then verify the player before confirming. **Inventory** opens their inventory directly. **Quick tools → My inventory** opens yours.
- Click **Select** above the roster, check the players you want, then choose **Heal**, **Fill food &amp; water** or **Revive**. **Stop** cancels pending requests.
- Star up to eight **Quick tools** to pin them across F10 pages. Pins stay on your device. **Restore defaults** resets the bar. **Recent** keeps up to four tools that need no target.
- **Self** and personal vehicle tools act on you even when another player is selected. Use the header to toggle duty. **More** lists the other pages available to your rank.

</details>

<details>
<summary><strong>Field camera and limited roles</strong></summary>

With Spectate access, the camera follows the selected player in **Player actions** while your character stays in place. It follows players in your routing bucket. Selecting yourself, switching tabs, closing F11 or failing to load a distant target restores your view.

Staff without menu access can use only their permitted actions from `Config.Wheel.Segments` on the original target. They receive no roster or full panel data. Set targeting distances with `Config.Wheel.MaxDistance` and `Config.Wheel.NearbyRadius`.

</details>

<details>
<summary><strong>Vehicle ownership and quick commands</strong></summary>

- With `sxAdmin.vehicles` and `qbx_vehicles`, sit in any seat of an unowned vehicle. Use `/admincar`, **F10 → Vehicles → Own this vehicle** or **F11 → Vehicles → Own vehicle**. The menu saves the current plate and upgrades to your character, regardless of the selected player. It refuses already owned vehicles.
- In the spawner, choose **Me** or a recipient. **Spawn** creates a temporary vehicle. **Give ownership** adds one to the recipient's vehicle list. A blank plate generates a random one.
- `/heal [id]` and `/feed [id]` use the heal permission. Omit the ID to act on yourself. Use `/coordfinder`, `/vec3` or `/vec4` for coordinates with menu access.

</details>

To try the interface with sample data, open `web/index.html` locally in a browser. Append `?field=1` for F11, `?view=players&tab=moderation` for moderation or `?palette=1` for action search.

## Configuration

Work through [config.lua](config.lua) in order. Restart `sxAdmin` after editing it.

| Section | Settings to check |
| --- | --- |
| 1. Setup | `MenuTitle`, `Command`, `MenuAlias`, `Keybind`, `Wheel`, `QuickCommands` and `AdminCar`. Leave `AdminCar.Garage = nil` to save a vehicle as out. |
| 2. [Integrations](#integrations) | Resource names, exports and fallback events. Check the sxPanel resource name before the first start. |
| 3. [Discord](#discord) | Guild, role tags, admin chat and message templates. Keep credentials server-side. |
| 4. [Permissions](#permissions) | The ACE root, panel access and external aliases. |
| 5. Chat and console | `ChatSuggestions` and `Console.AllowedCommands`. Run `/adminsuggestions` to refresh chat autocomplete. |
| 6. Security, data and staff | Cooldowns, [data files](#stored-data), staff labels, the owned vehicle map and `AllowedEvents` for the Events tab. |
| 7. Content | Items, vehicles, peds, weapons, jobs, gangs, licenses, teleport spots and gym stats. |

## Permissions

[server/main.lua](server/main.lua) checks each action on the server. Access from any enabled source can grant a permission.

- **Panel access.** sxPanel and txAdmin both send `txAdmin:events:adminAuth`. By default, sxAdmin grants authenticated panel admins full access. For limited roles, set `Config.PermissionBridge.TxAdmin.GrantAll = false` and trim `GrantedPermissions` to the actions you want.
- **Resource ACEs** use the `sxAdmin` prefix. Grant `sxAdmin.menu` to open F10, then add the actions a role needs. Reserve `sxAdmin` or `sxAdmin.all` for full access.
- **External ACE aliases** are off by default. Review `Config.PermissionBridge.ExternalAce` before enabling mappings for Badger, DiscordAcePerms or another provider. Check `FullAccess`, `PermissionTemplates` and `PermissionMap` for inherited grants.

A moderator who needs the roster, spectating and healing can start with these lines in `server.cfg`.

```cfg
add_ace group.moderator sxAdmin.menu allow
add_ace group.moderator sxAdmin.players allow
add_ace group.moderator sxAdmin.spectate allow
add_ace group.moderator sxAdmin.heal allow
```

> Copy only the grants you need from [server.cfg.example](server.cfg.example). If you enable the external bridge, check whether your roles inherit broad `command.*` grants that also give them menu access.

<details>
<summary><strong>All sxAdmin ACE names</strong></summary>

| Area | ACE objects |
| --- | --- |
| Full access | `sxAdmin`, `sxAdmin.all` |
| Panel and players | `sxAdmin.menu`, `sxAdmin.players`, `sxAdmin.spectate`, `sxAdmin.teleport`, `sxAdmin.blips` |
| Health | `sxAdmin.revive`, `sxAdmin.heal`, `sxAdmin.kill` |
| Moderation | `sxAdmin.punish`, `sxAdmin.kick`, `sxAdmin.ban`, `sxAdmin.warn`, `sxAdmin.freeze` |
| Inventory and character | `sxAdmin.items`, `sxAdmin.inventory`, `sxAdmin.clothing`, `sxAdmin.ped`, `sxAdmin.accounts`, `sxAdmin.jobs` |
| World | `sxAdmin.vehicles`, `sxAdmin.bucket`, `sxAdmin.housing`, `sxAdmin.server` |
| Staff | `sxAdmin.staff`, `sxAdmin.manageAdmins`, `sxAdmin.destructive` |
| Console | `sxAdmin.console`, `sxAdmin.console.all` |

The console checks `Config.Console.AllowedCommands` unless the user has `sxAdmin.console.all`. Review inherited permissions before granting console access.

</details>

## Integrations

### sxPanel moderation

In section 2 of [config.lua](config.lua), open `Config.Integrations.SxPanelModeration`. Set `Resource` to your sxPanel resource name (default `monitor`).

- **With sxPanel**, leave `Enabled = true`. Staff must sign in to sxPanel and have permission for each action. If the resource is unavailable or a check fails, sxAdmin stops the action.
- **For local moderation**, set `Enabled = false`. Leaving `Resource` blank selects `monitor` again.

### Other resources

Match these settings to the resources you run. Most live under `Config.Integrations` in section 2.

| Feature | Default and setup |
| --- | --- |
| Inventory | `InventoryResource` defaults to `ox_inventory` for items, searches, stashes and trunks. |
| Appearance | `AppearanceResource` defaults to `qbx_appearance`. Adjust `ClothingEvent`, `ClothingFallbackEvents`, `BarberEvent` and `TattooEvent` as needed. |
| Vehicles | Ownership requires `qbx_vehicles`. `FuelResource` uses `lc_fuel`. `VehicleKeysResource` uses `Renewed-Vehiclekeys`. Check `VehicleKeysEvent` and `VehicleKeyItems` for your key system. |
| Customization | `MechanicResource` defaults to `jg-mechanic`. Match `MechanicCustomisationEvent`, `MechanicCustomisationId` and `MechanicCustomisationLabel` to your shop. |
| Medical | `MedicalResource` defaults to `qbx_medical` for the `Revive` export. Set `MedicalHealExport` if your resource needs a separate injury reset. `HealthResetEvent` and `ReviveEvent` provide client fallbacks. |
| Jail | Set `JailResource` and `JailExport` for an export accepting `(target, minutes)`. Zero minutes releases a player. Check the `JailEvent` and `UnjailEvent` fallbacks. |
| Weather and time | `Config.Weather` uses `Renewed-Weathersync` with a `qb-weathersync` fallback. |
| Live view | `Config.RemoteFeed` requests screenshots from a compatible resource such as `screenshot-basic` or `screencapture`. The defaults allow up to eight players and refresh every 3.5 seconds. |

### Discord

For role tags, set `Config.Discord.GuildId` and `RoleTags` and supply the bot token. For admin chat, supply the webhook URL. Put only the values you use in a private `secrets.cfg` outside the resource.

```cfg
set sol_sxadmin_discord_token "YOUR_BOT_TOKEN"
set sol_webhook_sxadmin "YOUR_ADMIN_CHAT_WEBHOOK_URL"
```

Load it with `exec secrets.cfg` before `ensure sxAdmin`. Use [server-only convars](https://docs.fivem.net/docs/scripting-reference/convars/#standard-convars) with `set`. Every client downloads `config.lua`, so keep credentials out of that file and leave the separate `Config.Security.Webhook` blank.

## Stored data

Back up these files in the resource folder before upgrading. Keep them out of Git, especially `identities.json`, which contains player identifiers.

| Files | Contents |
| --- | --- |
| `bans.json` | Local bans only. With [sxPanel moderation](#sxpanel-moderation) enabled, sxPanel stores new bans in its own history. |
| `warnings.json` | When staff issue a warning in sxAdmin, it stays visible on the player's profile. sxAdmin saves a local copy even when sxPanel handles the warning. |
| `notes.json`, `staff_tags.json` | Staff notes and saved tags. |
| `identities.json` | Player identity records. |

---

Built by [snipz](https://github.com/Snipzil) · [sxPanel](https://github.com/sxPanel/sxpanel) · [Discord](https://discord.gg/hUM3pQeGFc)

[![snipz.dev](docs/readme/signature.svg)](https://snipz.dev)
