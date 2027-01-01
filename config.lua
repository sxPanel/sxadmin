Config = {}

-- =============================================================================
--  sxAdmin configuration
--
--  Work down this file in order:
--    1. SETUP          the commands, keys and branding every server changes
--    2. INTEGRATIONS   the names of the other scripts on your server
--    3. DISCORD        role tags, admin chat and webhook settings
--    4. PERMISSIONS    who can use what (txAdmin, ACE and external bridges)
--    5. CHAT & CONSOLE autocomplete and the console allowlist
--    6. SECURITY       cooldowns, data files and hardware-token handling
--    7. CONTENT        items, vehicles, jobs and other lists shown in the menu
--
--  Leave a value as it is if you use the default script. Set a resource name to
--  '' to turn that integration off. Restart the resource after editing.
--  Read README.md for what each section does and the server.cfg lines you need.
-- =============================================================================


-- =============================================================================
--  1. SETUP
-- =============================================================================

-- Chat command that opens the menu, and a second name for it.
Config.Command = 'am'
Config.MenuAlias = 'adminmenu'
Config.Keybind = 'F10'

-- Title shown at the top of the menu.
Config.MenuTitle = 'sxAdmin'

-- How often the menu refreshes its data, in milliseconds.
Config.RefreshInterval = 5000

-- Field controls (F11 wheel): target the player in sight, then the nearest, then yourself.
-- Segments are available under More and are the only tools for ranks without menu access.
Config.Wheel = {
    Command = 'sxadmin_wheel',
    Keybind = 'F11',
    MaxDistance = 40.0,   -- aim ray length in metres
    NearbyRadius = 5.0,   -- fallback: nearest player within this many metres
    Segments = {
        'player.heal',
        'player.feed',
        'player.revive',
        'player.goto',
        'player.bring',
        'player.spectate'
    }
}

-- Coordinate tools. Copy commands need the `menu` permission.
Config.CoordFinderCommand = 'coordfinder'
Config.CoordCopyCommands = {
    vector3 = 'vec3',
    vector4 = 'vec4'
}

-- Quick chat commands. The ID is optional: with no ID they act on you. Permission is `heal` (ACE or txAdmin bridge).
Config.QuickCommands = {
    Heal = 'heal', -- /heal [id]: full health (clears injuries through the medical resource when configured)
    Feed = 'feed'  -- /feed [id]: hunger and thirst to 100
}

-- The admin car command. Garage = nil saves the current vehicle as out (like ps-adminmenu).
Config.AdminCar = {
    Command = 'admincar',
    Garage = nil
}


-- =============================================================================
--  2. INTEGRATIONS: resource names for the other scripts on your server
--
--  Each value is the resource name (or event/export) that sxAdmin should use.
--  If the resource is not started, that feature is skipped. Set '' to disable.
-- =============================================================================

Config.Integrations = {
    -- Inventory used for giving, removing and searching items, stashes and trunks.
    InventoryResource = 'ox_inventory',

    -- Send warnings, kicks, bans and announcements through sxPanel. Set Enabled to false for local handling.
    SxPanelModeration = {
        Enabled = true,
        Resource = 'monitor',
        CheckPermissions = true
    },

    -- Clothing, barber and tattoo menus. The appearance resource's free editor export
    -- is used when it is started (its shop events charge the player). The events are fallbacks.
    AppearanceResource = 'qbx_appearance',
    ClothingEvent = 'qbx_appearance:client:openFull',
    ClothingFallbackEvents = {
        'illenium-appearance:client:openClothingShopMenu'
    },
    BarberEvent = 'qbx_appearance:client:openBarber',
    TattooEvent = 'qbx_appearance:client:openTattoo',

    -- Vehicles: fuel and keys.
    FuelResource = 'lc_fuel',
    VehicleKeysResource = 'Renewed-Vehiclekeys',
    VehicleKeysEvent = 'vehiclekeys:client:SetOwner',
    -- Item names that count as a vehicle key when a vehicle is given keys.
    VehicleKeyItems = {
        'vehiclekey',
        'vehiclekeys',
        'vehicle_key',
        'vehicle_keys',
        'car_key',
        'car_keys',
        'carkey',
        'carkeys',
        'keys'
    },

    -- Mechanic customisation menu.
    MechanicResource = 'jg-mechanic',
    MechanicCustomisationEvent = 'jg-mechanic:client:open-customisation-menu',
    MechanicCustomisationId = 'bennys',
    MechanicCustomisationLabel = 'Benny\'s',

    -- Medical system. Revive uses the export on MedicalResource when it is started.
    -- Set MedicalHealExport when your medical resource needs a server call to clear injuries
    -- after a revive or heal (for example solstice_medical uses 'Heal').
    MedicalResource = 'qbx_medical',
    MedicalHealExport = '',
    -- Client events used when no medical export handles the revive or heal.
    HealthResetEvent = '',
    ReviveEvent = '',

    -- Jail. Set JailResource to your jail script and JailExport to its function that
    -- takes (target, minutes). Releasing passes 0 minutes.
    JailResource = '',
    JailExport = 'SetJailTime',
    -- Fallback events used when the export is not available.
    JailEvent = 'police:server:JailPlayer',
    JailEventType = 'server',
    UnjailEvent = '',
    UnjailEventType = 'client'
}

-- Weather and time. Renewed-Weathersync is used through its export; qb-weathersync is the compatibility fallback.
Config.Weather = {
    Resource = 'Renewed-Weathersync',
    CompatExportResource = 'qb-weathersync',
    Presets = {
        'EXTRASUNNY',
        'CLEAR',
        'CLOUDS',
        'OVERCAST',
        'RAIN',
        'THUNDER',
        'FOGGY',
        'SMOG',
        'CLEARING',
        'SNOW',
        'BLIZZARD',
        'XMAS',
        'SNOWLIGHT'
    },
    ExecuteWeatherCommand = nil,
    ExecuteTimeCommand = nil
}

-- Live view screenshots. Needs a screenshot resource that exposes requestClientScreenshot.
Config.RemoteFeed = {
    Enabled = true,
    Resource = 'screenshot-basic',
    MaxPlayers = 8,
    RefreshInterval = 3500,
    Quality = 0.35,
    Encoding = 'jpg'
}


-- =============================================================================
--  3. DISCORD: role tags, admin chat and webhooks
--
--  Secrets are never kept in this file, because every client downloads it.
--  Set these convars in your server's secrets.cfg instead:
--    sol_sxadmin_discord_token   Discord bot token (role tags and avatars)
--    sol_webhook_sxadmin         Discord webhook URL for admin chat
-- =============================================================================

Config.Discord = {
    BotToken = '', -- read from the sol_sxadmin_discord_token convar; leave empty
    AvatarSize = 128,
    AvatarCacheSeconds = 3600,
    GuildId = '', -- your Discord server ID. Leave empty to turn role tags off.
    RoleTagCacheSeconds = 300,
    RoleTagDebug = false,
    RoleTags = {
        -- Profile shows all matching roles. The side player list uses the first/highest match.
        -- Example: { roleId = '000000000000000000', label = 'Staff', color = '#ad1457' },
    }
}

Config.AdminChat = {
    Webhook = GetConvar('sol_webhook_sxadmin', ''),
    Username = 'sxAdmin Chat',
    AvatarUrl = '', -- optional webhook avatar image URL
    MaxHistory = 50,
    Templates = {
        'Please keep chat respectful.',
        'Staff is reviewing this now.',
        'Move to support if you need more help.',
        'Reminder: follow server rules and roleplay standards.'
    }
}


-- =============================================================================
--  4. PERMISSIONS
--
--  sxAdmin checks these server-side. Its own ACE names are sxAdmin.<permission>.
--  The txAdmin bridge is the easiest setup: authenticated txAdmin admins get the
--  listed permissions. See README.md for the server.cfg lines.
-- =============================================================================

Config.Ace = {
    Root = 'sxAdmin',
    DenyMessage = 'You do not have access to the admin menu.'
}

Config.PermissionBridge = {
    Enabled = true,
    UseSnipzAce = true,
    TxAdmin = {
        Enabled = true,
        GrantAll = true,
        GrantedPermissions = {
            'menu',
            'players',
            'spectate',
            'teleport',
            'revive',
            'heal',
            'punish',
            'kick',
            'ban',
            'warn',
            'freeze',
            'vehicles',
            'items',
            'inventory',
            'clothing',
            'ped',
            'accounts',
            'jobs',
            'bucket',
            'server',
            'console',
            'staff',
            'manageAdmins',
            'blips',
            'housing'
        }
    },
    ExternalAce = {
        -- Disabled: this maps menu permissions onto generic `command.*` aces.
        -- Since `add_ace group.admin command allow` grants every `command.*` via
        -- inheritance, leaving this on hands full menu access to every admin and
        -- bypasses the granular sxAdmin.* ACE checks. Re-enable only if you
        -- use external aliases and have reviewed inherited command permissions.
        Enabled = false,
        FullAccess = {
            'sxpanel.admin',
            'sxpanel.owner',
            'badger.admin',
            'badger.owner',
            'BadgerTools.Admin',
            'BadgerStaffPanel.Admin',
            'BadgerStaffPanel.Owner'
        },
        PermissionTemplates = {
            'sxpanel.%s',
            'badger.%s',
            'BadgerStaffPanel.%s'
        },
        PermissionMap = {
            menu = {
                'sxpanel.menu',
                'sxpanel.staff',
                'badger.menu',
                'badger.staff',
                'BadgerStaffPanel.Access',
                'BadgerTools.Spectate',
                'command.adminmenu',
                'command.staff',
                'command.spectate',
                'command.kick',
                'command.ban'
            },
            players = {
                'sxpanel.players',
                'badger.players',
                'BadgerStaffPanel.Players',
                'command.spectate',
                'command.goto',
                'command.bring',
                'command.heal',
                'command.kick',
                'command.ban'
            },
            spectate = { 'BadgerTools.Spectate', 'command.spectate', 'command.spec' },
            teleport = { 'BadgerTools.Teleport', 'command.goto', 'command.bring', 'command.tpm', 'command.tp' },
            revive = { 'BadgerTools.Revive', 'command.revive', 'command.heal' },
            heal = { 'BadgerTools.Heal', 'command.heal', 'command.revive' },
            punish = { 'command.warn', 'command.kick', 'command.ban', 'command.freeze', 'command.jail', 'command.unjail' },
            kick = { 'BadgerTools.Kick', 'command.kick' },
            ban = { 'BadgerTools.Ban', 'command.ban' },
            warn = { 'BadgerTools.Warn', 'command.warn' },
            freeze = { 'BadgerTools.Freeze', 'command.freeze' },
            kill = { 'command.kill' },
            vehicles = { 'BadgerTools.Vehicle', 'command.car', 'command.admincar', 'command.dv', 'command.fix', 'command.repair' },
            items = { 'command.giveitem', 'command.removeitem' },
            inventory = { 'command.inventory', 'command.clearinventory' },
            clothing = { 'command.clothing', 'command.skin' },
            ped = { 'command.ped', 'command.setped' },
            accounts = { 'command.money', 'command.givemoney', 'command.removemoney' },
            jobs = { 'command.setjob' },
            bucket = { 'command.bucket', 'command.routingbucket' },
            server = { 'command.weather', 'command.time', 'command.blackout', 'command.reviveall' },
            console = { 'command.refresh', 'command.ensure', 'command.restart', 'command.start', 'command.stop', 'console.write' },
            ['console.all'] = { 'console.write', 'command.refresh', 'command.ensure', 'command.restart', 'command.start', 'command.stop' },
            staff = { 'command.staff', 'command.duty' },
            manageAdmins = { 'sxpanel.manageadmins', 'sxpanel.manage_admins', 'txadmin.manageadmins', 'txadmin.manage_admins', 'command.add_principal', 'command.remove_principal' },
            blips = { 'command.blips', 'command.names', 'command.ids' },
            destructive = { 'command.deletechar', 'command.wipe', 'command.clearinventory' }
        }
    }
}

-- Permission names used in the menu. Change a value only if you have renamed a permission.
Config.Permissions = {
    menu = 'menu',
    players = 'players',
    spectate = 'spectate',
    teleport = 'teleport',
    revive = 'revive',
    heal = 'heal',
    punish = 'punish',
    kick = 'kick',
    ban = 'ban',
    warn = 'warn',
    freeze = 'freeze',
    kill = 'kill',
    vehicles = 'vehicles',
    items = 'items',
    inventory = 'inventory',
    clothing = 'clothing',
    ped = 'ped',
    accounts = 'accounts',
    jobs = 'jobs',
    bucket = 'bucket',
    server = 'server',
    console = 'console',
    staff = 'staff',
    manageAdmins = 'manageAdmins',
    blips = 'blips',
    housing = 'housing',
    destructive = 'destructive'
}


-- =============================================================================
--  5. CHAT & CONSOLE
-- =============================================================================

-- Autocomplete for the FiveM chat box. Command execution still runs the server-side permission checks.
Config.ChatSuggestions = {
    Enabled = true,
    -- Set true to show all configured autocomplete entries even when permission state is unavailable.
    ShowWithoutPermission = false,
    RefreshCommand = 'adminsuggestions',
    ChatResources = { 'chat', 'qbx_chat_theme', 'qbx_chat' },
    Commands = {
        {
            command = Config.Command,
            help = 'Open the sxAdmin menu',
            permission = 'menu',
            showWithoutPermission = true
        },
        {
            command = Config.MenuAlias,
            help = 'Open the sxAdmin menu',
            permission = 'menu',
            showWithoutPermission = true
        },
        {
            command = Config.CoordFinderCommand,
            help = 'Open the coordinate finder',
            permission = 'menu',
            showWithoutPermission = true
        },
        {
            command = Config.CoordCopyCommands.vector3,
            help = 'Copy your position as a vector3',
            permission = 'menu'
        },
        {
            command = Config.CoordCopyCommands.vector4,
            help = 'Copy your position and heading as a vector4',
            permission = 'menu'
        },
        {
            command = Config.AdminCar.Command,
            help = 'Save your current vehicle as an admin vehicle',
            permission = 'vehicles',
            showWithoutPermission = true
        },
        {
            command = 'adminsuggestions',
            help = 'Refresh sxAdmin chat autocomplete',
            showWithoutPermission = true
        },
        {
            command = 'revive',
            help = 'Revive yourself, or a player by ID',
            permission = 'revive',
            params = {
                { name = 'id', help = 'Player server ID (optional, defaults to you)' }
            }
        },
        {
            command = Config.QuickCommands.Heal,
            help = 'Heal yourself, or a player by ID',
            permission = 'heal',
            params = {
                { name = 'id', help = 'Player server ID (optional, defaults to you)' }
            }
        },
        {
            command = Config.QuickCommands.Feed,
            help = 'Fill food and water for yourself, or a player by ID',
            permission = 'heal',
            params = {
                { name = 'id', help = 'Player server ID (optional, defaults to you)' }
            }
        },
        {
            command = 'dv',
            help = 'Delete a nearby vehicle',
            permission = 'vehicles',
            params = {
                { name = 'radius', help = 'Optional cleanup radius' }
            }
        },
        {
            command = 'fix',
            help = 'Repair your current vehicle',
            permission = 'vehicles'
        },
        {
            command = 'weather',
            help = 'Set server weather',
            permission = 'server',
            params = {
                { name = 'type', help = 'Weather type' }
            }
        },
        {
            command = 'time',
            help = 'Set server time',
            permission = 'server',
            params = {
                { name = 'hour', help = '0-23' },
                { name = 'minute', help = '0-59' }
            }
        }
    }
}

-- Console panel. Only AllowedCommands can run, unless the admin has the console.all permission.
Config.Console = {
    Enabled = true,
    AllowAllPermission = 'console.all',
    MaxConsoleHistory = 120,
    AllowedCommands = {
        'say',
        'status',
        'refresh',
        'ensure',
        'restart',
        'start',
        'stop',
        'weather',
        'time'
    },
    CommandSuggestions = {
        { command = 'say', label = 'Say', template = 'say ' },
        { command = 'status', label = 'Status', template = 'status' },
        { command = 'refresh', label = 'Refresh', template = 'refresh' },
        { command = 'ensure', label = 'Ensure Resource', template = 'ensure ' },
        { command = 'restart', label = 'Restart Resource', template = 'restart ' },
        { command = 'start', label = 'Start Resource', template = 'start ' },
        { command = 'stop', label = 'Stop Resource', template = 'stop ' },
        { command = 'weather', label = 'Weather', template = 'weather CLEAR' },
        { command = 'time', label = 'Time', template = 'time 12 00' }
    }
}


-- =============================================================================
--  6. SECURITY, DATA & STAFF
-- =============================================================================

Config.Security = {
    ActionCooldown = 650,
    BanFile = 'bans.json',
    WarningsFile = 'warnings.json',
    NotesFile = 'notes.json',
    StaffTagsFile = 'staff_tags.json',
    IdentitiesFile = 'identities.json',   -- personal data: keep out of git
    TrackHardwareTokens = true,           -- FiveM hardware tokens link accounts that share a PC
    BanHardwareTokens = false,            -- true = refuse connections whose hardware token matches a ban
    AlertBanMatches = true,               -- warn online staff when a joining player shares a token with a ban
    LogToConsole = true,
    Webhook = ''                          -- Discord action-log webhook URL. Leave empty to turn it off.
}

-- Labels staff can pick for themselves in the menu.
Config.StaffTags = {
    DefaultLabel = 'Staff',
    DefaultColor = '#ad1457',
    Allowed = {
        { label = 'Staff', color = '#ad1457' },
        { label = 'Trial Staff', color = '#ffc107' },
        { label = 'Developer', color = '#1976d2' },
        { label = 'Admin', color = '#ff9800' },
        { label = 'Senior Admin', color = '#f44336' },
        { label = 'Management', color = '#9c27b0' },
        { label = 'Owner', color = '#f44336' }
    }
}

-- Shows which vehicles belong to which player in the menu. Uses qbx_vehicles when it is started.
Config.OwnedVehicleMap = {
    Enabled = true,
    CacheSeconds = 10,
    MaxVehicles = 80,
    IncludeLastKnownCoords = true
}

-- Extra server or client events for the Events tab. Example:
-- {
--     name = 'my_resource:server:event',
--     label = 'My Event',
--     description = 'Runs a configured server event.',
--     type = 'server',
--     payload = { reason = 'Admin event' }
-- }
Config.AllowedEvents = {}


-- =============================================================================
--  7. CONTENT
--
--  These lists fill the spawner, give-item and job pickers. Edit them to match
--  your server. Names must match your framework's items, models and jobs.
-- =============================================================================

Config.Items = {
    { name = 'water', label = 'Water' },
    { name = 'sandwich', label = 'Sandwich' },
    { name = 'phone', label = 'Phone' },
    { name = 'radio', label = 'Radio' },
    { name = 'lockpick', label = 'Lockpick' },
    { name = 'repair_kit', label = 'Repair Kit' },
    { name = 'armor', label = 'Armor' },
    { name = 'bandage', label = 'Bandage' }
}

Config.Vehicles = {
    { model = 'adder', label = 'Adder' },
    { model = 'sultanrs', label = 'Sultan RS' },
    { model = 'elegy', label = 'Elegy RH8' },
    { model = 'police3', label = 'Police Cruiser' },
    { model = 'ambulance', label = 'Ambulance' },
    { model = 'guardian', label = 'Guardian' },
    { model = 'frogger', label = 'Frogger' },
    { model = 'dinghy', label = 'Dinghy' }
}

Config.Peds = {
    { model = 'mp_m_freemode_01', label = 'Male Freemode' },
    { model = 'mp_f_freemode_01', label = 'Female Freemode' },
    { model = 's_m_y_cop_01', label = 'Police Officer' },
    { model = 's_m_m_paramedic_01', label = 'Paramedic' },
    { model = 'a_m_m_business_01', label = 'Business Male' },
    { model = 'a_f_y_business_01', label = 'Business Female' }
}

Config.Weapons = {
    { name = 'WEAPON_PISTOL', label = 'Pistol' },
    { name = 'WEAPON_COMBATPISTOL', label = 'Combat Pistol' },
    { name = 'WEAPON_STUNGUN', label = 'Stun Gun' },
    { name = 'WEAPON_NIGHTSTICK', label = 'Nightstick' },
    { name = 'WEAPON_CARBINERIFLE', label = 'Carbine Rifle' }
}

Config.Jobs = {
    { name = 'unemployed', label = 'Unemployed', grades = { 0 } },
    { name = 'police', label = 'Police', grades = { 0, 1, 2, 3, 4 } },
    { name = 'ambulance', label = 'EMS', grades = { 0, 1, 2, 3, 4 } },
    { name = 'mechanic', label = 'Mechanic', grades = { 0, 1, 2, 3, 4 } },
    { name = 'realestate', label = 'Real Estate', grades = { 0, 1, 2, 3, 4 } }
}

Config.Gangs = {
    { name = 'none', label = 'None', grades = { 0 } },
    { name = 'ballas', label = 'Ballas', grades = { 0, 1, 2, 3, 4 } },
    { name = 'families', label = 'Families', grades = { 0, 1, 2, 3, 4 } },
    { name = 'vagos', label = 'Vagos', grades = { 0, 1, 2, 3, 4 } }
}

Config.Licenses = {
    { name = 'driver', label = 'Driver' },
    { name = 'weapon', label = 'Weapon' },
    { name = 'business', label = 'Business' }
}

-- Teleport destinations. Coordinates are examples; replace them with your own places.
Config.TeleportPresets = {
    { name = 'staff_room', label = 'Staff Room', coords = { x = -269.4, y = -955.3, z = 31.2, h = 205.0 } },
    { name = 'pillbox', label = 'Pillbox', coords = { x = 298.3, y = -584.6, z = 43.3, h = 70.0 } },
    { name = 'legion', label = 'Legion Square', coords = { x = 215.8, y = -810.1, z = 30.7, h = 160.0 } },
    { name = 'jail', label = 'Bolingbroke', coords = { x = 1845.9, y = 2585.8, z = 45.7, h = 270.0 } }
}

-- Gym stat ranges. Must match the stats in your gym or training resource.
Config.GymStats = {
    Min = 0,
    Max = 100,
    Stats = {
        { name = 'strength', label = 'Strength' },
        { name = 'stamina', label = 'Stamina' },
        { name = 'speed', label = 'Speed' },
        { name = 'combat', label = 'Combat' }
    }
}
