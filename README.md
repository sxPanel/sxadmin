# sxAdmin

FiveM Qbox admin menu with ACE permissions, a dark NUI interface, player tools, vehicle tools, item/account tools, moderation, staff duty, blips, weather/time, console allowlisting, bans, warnings, and optional integrations.

## Install

1. Place this folder in your server resources as `sxAdmin`.
2. Add `ensure sxAdmin` after `qbx_core` and after your permission sync resources in `server.cfg`. If FxPanel moderation logging is enabled, also ensure `monitor` before this resource.
3. Open `config.lua` and work through its numbered sections. Section 1 (setup) and section 2 (integrations) are the ones most servers change. A standard Qbox server with the default scripts needs no other edits.
4. Put Discord secrets in `secrets.cfg`, never in `config.lua`, because every client downloads that file. Only needed for role tags or admin chat:

   ```
   set sol_sxadmin_discord_token "YOUR_BOT_TOKEN"
   set sol_webhook_sxadmin "https://discord.com/api/webhooks/..."
   ```
5. Use the permission bridge defaults or add the optional ACE permissions from `server.cfg.example`.
6. Use `/am`, `/adminmenu` or `F10` for the admin panel. Use `/sxadmin_wheel` or `F11` for field controls.
7. With vehicle permission, sit in an unowned vehicle and use `/admincar` to save it to your character.

## Using the menu

- **F10 panel** opens on Players with your own character selected the first time. It remembers the last page you used. Use the top tabs for Self, Vehicles, Server and Logs. More lists the dashboard, map, live view, staff, moderation, chat, spawner, housing and developer tools your rank can access.
- **Find a player** with `/` and a name, server ID, citizen ID or job. Select a row or use the arrow keys and Enter. Click a column heading to sort the roster. The footer shows the selected player and lets you clear the selection.
- **Player actions** appear on the right. Open Items & money, Warnings & moderation or Notes & history directly from the player summary. Full profile opens their details. All actions lets you search or filter by category. Changing players clears unfinished notes, moderation and inventory forms.
- **Search with `Ctrl K`.** Type a name, ID, action or page. Press `Tab` to select the first player match. If you search for an action like `revive` without a selection, choose a player when prompted. A command such as `heal 12` applies to that ID once and leaves your selection unchanged.
- **Moderate a player.** Open Moderation and choose a player, or use the Moderation tab on their profile. Select an action and supply the reason and any duration. Review the player and details before confirming a kick or ban. The local ban list excludes bans maintained by FxPanel.
- **Select multiple players.** In Players, click Select multiple and check the names on the right before choosing Heal, Fill food & water or Revive. Stop cancels any requests that have not yet been sent.
- **Own your current vehicle.** From any seat, use F10 → Vehicles → Own this vehicle or F11 → Vehicles → Own vehicle (`0`). This saves the vehicle you are in to your character with its current plate and upgrades. It ignores the selected player and spawner fields. Already owned vehicles cannot be claimed. You can also pin Own current vehicle in Quick tools.
- **Use the spawner.** Choose Me or a named recipient. You can change players without leaving the tab. Spawning a vehicle is temporary. Leave the plate blank for a random plate. Give ownership adds a new vehicle to the recipient’s vehicle list.
- **Quick tools** is available below the tabs on every F10 page. Star up to eight tools to keep them on the bar. Your pins are saved locally. Restore defaults resets the bar. Personal and vehicle tools act on you even when you have someone else selected. Recent lists up to four tools that do not need a player target.
- **Self** contains personal toggles and nearby tools. Duty is in the header. Dashboard quick tools include actions for your vehicle.
- **F11 field controls** start with the player in your sights, then the nearest player in range, then yourself. Use `Q` and `E` to cycle, `Tab` to search, or click the name marker. Click an action or press its displayed number. With full access, Inventory is `6`, More is `7`, Heal is `8` and Feed is `9`. My tools also includes Feed and Revive. Vehicles includes Customize, Wash and Max upgrades. Use `F10` to carry the selected player into the panel. Escape backs out of a search, menu or confirmation before closing the controls.
- **Camera** follows the selected player while Player actions is open if you have Spectate access. Selecting yourself, switching tabs or leaving F11 restores your view. Your character stays in place. The preview only follows players in your routing bucket. If a distant player cannot load, the camera returns to you.
- **Inventory** opens the selected player's inventory directly with the inventory permission. Select yourself or use Quick tools → My inventory to open your own inventory. For the admin inventory tools, click Items & money on the player summary.
- **Limited ranks** without menu access keep their permitted `Config.Wheel.Segments` on the original target. They receive no player list or full menu data. Existing `Config.Wheel.Command`, `Keybind`, `MaxDistance` and `NearbyRadius` settings still apply.
- Open `web/index.html` in a browser to preview the UI with fake data (`?field=1`, `?view=players&tab=moderation`, `?palette=1`).

The Discord bot token is read from the server-only convar `sol_sxadmin_discord_token` (set in `secrets.cfg`), because `config.lua` is downloaded by every client.

## Permissions

The menu checks permissions server-side through `Config.PermissionBridge`:

- Existing `sxAdmin.*` ACE permissions still work.
- txAdmin admins are accepted through the server-side `txAdmin:events:adminAuth` event. By default, authenticated txAdmin admins get full menu access.
- fxPanel, Badger, and DiscordAcePerms-style setups are supported through ACE aliases in `Config.PermissionBridge.ExternalAce`.

Most servers can use their existing admin ACE:

```cfg
add_ace group.admin command allow
```

Or use a resource-specific full-access ACE:

```cfg
add_ace group.admin sxAdmin allow
```

Scoped ACE access is still available if you want limited staff roles:

```text
sxAdmin
sxAdmin.all
sxAdmin.menu
sxAdmin.players
sxAdmin.spectate
sxAdmin.teleport
sxAdmin.revive
sxAdmin.heal
sxAdmin.punish
sxAdmin.kick
sxAdmin.ban
sxAdmin.warn
sxAdmin.freeze
sxAdmin.kill
sxAdmin.vehicles
sxAdmin.items
sxAdmin.inventory
sxAdmin.clothing
sxAdmin.ped
sxAdmin.accounts
sxAdmin.jobs
sxAdmin.bucket
sxAdmin.server
sxAdmin.console
sxAdmin.console.all
sxAdmin.staff
sxAdmin.blips
sxAdmin.destructive
```

To keep txAdmin admins limited instead of full access, set `Config.PermissionBridge.TxAdmin.GrantAll = false` and edit `Config.PermissionBridge.TxAdmin.GrantedPermissions`.

To hook an existing Badger/fxPanel ACE object into the menu, add it to `Config.PermissionBridge.ExternalAce.FullAccess` or `Config.PermissionBridge.ExternalAce.PermissionMap`.

If `command` is too broad for your server, remove it from `Config.PermissionBridge.ExternalAce.FullAccess` and use `sxAdmin` or a custom full-access ACE instead.

## Integrations

Everything server-specific lives in `config.lua`. It is split into numbered sections, in the order you should work through them:

1. **Setup:** chat command, menu keybind, title, wheel keybind, quick commands, admin car.
2. **Integrations:** the resource names for the other scripts on your server. A resource that is not started is skipped, and `''` turns an integration off.
3. **Discord:** role tags, admin chat and webhooks. Secrets go in `secrets.cfg`, never in `config.lua`.
4. **Permissions:** txAdmin, ACE and external permission bridges.
5. **Chat & console:** chat autocomplete and the console allowlist.
6. **Security, data & staff:** cooldowns, data files, staff labels, owned-vehicle map, custom events.
7. **Content:** items, vehicles, peds, weapons, jobs, gangs, licenses, teleport spots and gym stats.

Integrations in section 2:

- `InventoryResource`: defaults to `ox_inventory`. Used for item give, remove and search, stashes and trunks.
- `FxPanelModeration`: defaults to enabled and calls `exports['monitor']` for warn, kick, ban and announcements, so actions are recorded in FxPanel/txAdmin history. The admin must be authenticated in FxPanel and have the matching permission.
- `AppearanceResource`, `ClothingEvent`, `BarberEvent`, `TattooEvent`, `ClothingFallbackEvents`: clothing, barber and tattoo menus. Defaults to `qbx_appearance`.
- `FuelResource`: defaults to `lc_fuel`.
- `VehicleKeysResource`, `VehicleKeysEvent`, `VehicleKeyItems`: key handling. Defaults to `Renewed-Vehiclekeys` and `vehiclekeys:client:SetOwner`.
- `MechanicResource`, `MechanicCustomisationEvent`, `MechanicCustomisationId`, `MechanicCustomisationLabel`: mechanic customisation menu. Defaults to `jg-mechanic`.
- `MedicalResource` / `MedicalHealExport`: revive uses the `Revive` export on `MedicalResource` (defaults to `qbx_medical`). Set `MedicalHealExport` when your medical resource needs a server call to clear injuries after a revive or heal. For example, `solstice_medical` uses `'Heal'`.
- `HealthResetEvent` / `ReviveEvent`: client events used when no medical export handles the revive or heal.
- `JailResource` / `JailExport`: set `JailResource` to your jail script and `JailExport` to its function that takes `(target, minutes)`. Defaults to off (`''`). `JailEvent` / `UnjailEvent` are fallbacks.
- `Weather`: defaults to `Renewed-Weathersync` through its export, with `qb-weathersync` as the compatibility fallback.
- `RemoteFeed`: live-view screenshots. Defaults to `screenshot-basic`.
- `AdminCar.Command` / `AdminCar.Garage`: the admin car save command. Leave `Garage = nil` to save the vehicle as out, like ps-adminmenu.
- `ChatSuggestions`: slash-command autocomplete in the FiveM chat box. Suggestions are replayed when the chat resources start. Run `/adminsuggestions` in game to refresh them after a chat or resource restart.
- `Console.AllowedCommands`: only these console commands can run unless the admin has `sxAdmin.console.all`.
- `PermissionBridge`: maps txAdmin auth and external ACE objects into menu permissions.
- `AllowedEvents`: explicit server and client events for the Events tab.

Removed since the previous release: the `snipz_lib` dependency. Its three helpers (`round`, `clamp`, `trim`) now live in `shared/utils.lua`.

## Stored Data

The resource stores local JSON files:

- `bans.json`
- `warnings.json`

They are created automatically in the resource folder. When `FxPanelModeration.Enabled = true`, new bans are handled by FxPanel instead of `bans.json`; local warnings are still mirrored so the menu can show them in player profiles.

## Notes

All real admin actions go through `server/main.lua` and are checked with ACE before any client event fires. Client-side NUI buttons alone do not grant permissions.
