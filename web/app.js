/* sxAdmin NUI.
 * Every admin action is described once in ACTIONS (label, icon, permission, fields, payload).
 * Pages, the player profile and the command palette all render buttons from that registry,
 * so an action the admin lacks permission for is hidden everywhere, and toggles show their live state.
 */

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

const iconPaths = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    house: '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M10 21v-5h4v5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 22a8 8 0 0 1 16 0"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    gavel: '<path d="m14 13-7 7"/><path d="m8 6 10 10"/><path d="m10 4 10 10"/><path d="m3 21 5-5"/>',
    chat: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
    box: '<path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    car: '<path d="M5 17h14l-1.5-6h-11L5 17Z"/><path d="M7 17v2"/><path d="M17 17v2"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>',
    terminal: '<path d="m4 17 5-5-5-5"/><path d="M12 19h8"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-3-3 2.4-2.4Z"/>',
    pin: '<path d="M12 21s7-5.2 7-11a7 7 0 0 0-14 0c0 5.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 21v-5h5"/><path d="M3 12A9 9 0 0 1 18.4 5.6L21 8"/><path d="M21 3v5h-5"/>',
    megaphone: '<path d="m3 11 18-6v14L3 13v-2Z"/><path d="M7 14v5a2 2 0 0 0 2 2h1"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9"/><path d="M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
    plusHeart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/><path d="M12 9v6"/><path d="M9 12h6"/>',
    skull: '<path d="M12 2a8 8 0 0 0-8 8c0 3 1.7 5.6 4.2 7v3h7.6v-3A8 8 0 0 0 12 2Z"/><path d="M9 11h.01"/><path d="M15 11h.01"/><path d="M10 16h4"/>',
    snow: '<path d="M12 2v20"/><path d="m4.9 4.9 14.2 14.2"/><path d="M2 12h20"/><path d="m19.1 4.9-14.2 14.2"/>',
    flame: '<path d="M12 22c4 0 7-2.7 7-6.7 0-2.5-1.4-4.9-3.8-6.7.2 2.3-1.2 3.6-2.7 3.9.2-3.2-1.4-6.2-4-8.5.2 4-3.5 6-3.5 10.8C5 19.1 8.1 22 12 22Z"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    zap: '<path d="m13 2-9 13h7l-1 7 9-13h-7l1-7Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
    goto: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    bring: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    shirt: '<path d="M8 3 5 5 2 8l4 4v9h12v-9l4-4-3-3-3-2a4 4 0 0 1-8 0Z"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9"/><path d="M14.5 14.5 20 20"/><path d="M8.1 8.1 12 12"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-3-3 2.4-2.4Z"/>',
    key: '<circle cx="7.5" cy="14.5" r="4.5"/><path d="M12 14h9"/><path d="M17 14v3"/><path d="M20 14v2"/>',
    dollar: '<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6"/>',
    cloud: '<path d="M17.5 19H7a5 5 0 1 1 1.2-9.8A7 7 0 0 1 21 13a4 4 0 0 1-3.5 6Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    gamepad: '<path d="M6 12h4"/><path d="M8 10v4"/><path d="M15 13h.01"/><path d="M18 11h.01"/><rect x="2" y="6" width="20" height="12" rx="4"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 16h10l1-16"/>',
    food: '<path d="M4 3v8a4 4 0 0 0 4 4v6"/><path d="M4 7h8"/><path d="M12 3v18"/><path d="M18 3v18"/><path d="M18 3c2.5 2 3 5.5 0 8"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4L2.4 16a2 2 0 0 1 2.8-2.9L7 15"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5"/>',
    micOff: '<path d="M3 3l18 18"/><path d="M9 9v1a3 3 0 0 0 5.1 2.1"/><path d="M15 9.3V5a3 3 0 0 0-5.7-1.3"/><path d="M19 10a7 7 0 0 1-1.1 3.8"/><path d="M5 10a7 7 0 0 0 11.2 5.6"/><path d="M12 17v5"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z"/>',
    fuel: '<path d="M3 22V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17"/><path d="M3 22h12"/><path d="M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M6 8h6"/>',
    sparkle: '<path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6 6 2 2"/><path d="m16 16 2 2"/><path d="m6 18 2-2"/><path d="m16 8 2-2"/>',
    flip: '<path d="M12 3v18"/><path d="m16 7 4 5-4 5"/><path d="m8 7-4 5 4 5"/>',
    weapon: '<path d="M2 9h15l3-3h2v4l-3 2v3h-5l-1 4H7l1-4H4l-2-2Z"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    ghost: '<path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 3 2.5-3 2.5 3 2.5-3 3 3V10a8 8 0 0 0-8-8Z"/>',
    move: '<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',
    exit: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'
};

function icon(name) {
    const paths = iconPaths[name] || '<circle cx="12" cy="12" r="8"/>';
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

const PAGES = [
    { id: 'self', label: 'Self', icon: 'user', group: 'Tools', perm: 'menu', hint: 'My modes, personal actions and nearby tools' },
    { id: 'logs', label: 'Logs', icon: 'history', group: 'Manage', perm: 'menu', hint: 'Search staff actions' },
    { id: 'dashboard', label: 'Dashboard', icon: 'home', group: 'Overview', perm: 'menu', hint: 'Server at a glance and players who need attention' },
    { id: 'players', label: 'Players', icon: 'users', group: 'Overview', perm: 'menu', hint: 'Pick a player on the left, then act on them' },
    { id: 'live', label: 'Live view', icon: 'monitor', group: 'Overview', perm: 'spectate', hint: 'Screen thumbnails of online players' },
    { id: 'map', label: 'Map', icon: 'map', group: 'Overview', perm: 'menu', hint: 'Find players and owned vehicles' },
    { id: 'moderation', label: 'Moderation', icon: 'gavel', group: 'Manage', perm: ['warn', 'kick', 'ban', 'punish'], hint: 'Moderate a player, review bans and warnings' },
    { id: 'comms', label: 'Chat', icon: 'chat', group: 'Manage', perm: 'menu', hint: 'Staff chat, server chat logs and announcements' },
    { id: 'staff', label: 'Staff', icon: 'shield', group: 'Manage', perm: 'menu', hint: 'Staff roster, permissions and tags' },
    { id: 'spawner', label: 'Spawner', icon: 'box', group: 'Tools', perm: ['items', 'vehicles', 'staff', 'inventory'], hint: 'Items, weapons, vehicles, ped models and storage' },
    { id: 'housing', label: 'Housing', icon: 'house', group: 'Tools', perm: 'housing', hint: 'SD Housing' },
    { id: 'world', label: 'World', icon: 'globe', group: 'Tools', perm: 'server', hint: 'Weather, time, blackout and events' },
    { id: 'tools', label: 'Dev tools', icon: 'terminal', group: 'Tools', perm: 'menu', hint: 'Coordinate finder and server console' }
];

// Old view names (server initialView, bookmarks) still land on the right page.
const LEGACY_VIEWS = {
    home: 'dashboard',
    monitoring: 'live',
    blips: 'map',
    chats: 'comms',
    items: 'spawner',
    vehicles: 'spawner',
    coords: 'tools',
    console: 'tools',
    events: 'world',
    settings: 'world'
};

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

const state = {
    open: false,
    field: false,
    view: 'players',
    snapshot: null,
    selectedId: null,
    profileTab: 'quick',
    playerSearch: '',
    playerFilter: 'all',
    actionSearch: '',
    actionGroup: 'all',
    quickGroup: 'nearby',
    toolPins: [],
    spawnerTab: 'items',
    catalog: {},
    toolsTab: 'coords',
    mapList: 'players',
    form: {},
    notifications: [],
    unread: 0,
    notificationOpen: false,
    consoleHistoryIndex: -1,
    spectate: { active: false, target: null },
    mode: { noclip: false, godmode: false, invisible: false, control: false, controlTarget: null, controlledBy: null },
    coordTool: { laser: false, player: null, camera: null, target: null },
    coordOverlay: false,
    remoteFeeds: {},
    coordFavorites: [],
    recentActions: [],
    pulse: [],
    account: {},
    bulk: { on: false, ids: [] },
    blipMap: { zoom: 1, x: 0, y: 0, dragging: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 }
};

const els = {};
let activeDialog = null;
let activePicker = null;
let palette = null;
let notificationAudio = null;
let announcementTimer = null;
let remoteFeedTimer = null;
let lastRemoteFeedRequestAt = 0;
let snapshotTimer = null;
let lastSnapshotSig = '';
let renderedView = null;
let firstPanelOpen = true;

const MAP_BOUNDS = { west: -4096, east: 4096, south: -4096, north: 8192 };
const MAP_COORD_CALIBRATION = { x: -725, y: -170 };
const MAP_MIN_ZOOM = 1;
const MAP_MAX_ZOOM = 5;
const TRACKER_SNAPSHOT_INTERVAL = 2000;
const MAP_ASSETS = ['map.jpg', 'map.png', 'assets/map.jpg', 'assets/map.png'];
const STORAGE_FAVORITES = 'snipz_adminmenu_coord_favorites';
const STORAGE_RECENT = 'snipz_adminmenu_recent_actions';
const STORAGE_PINS = 'snipz_adminmenu_quick_tools';
const STORAGE_VIEW = 'snipz_adminmenu_panel_last_view';

const ACCOUNTS = [
    { value: 'cash', label: 'Cash' },
    { value: 'bank', label: 'Bank' },
    { value: 'crypto', label: 'Crypto' },
    { value: 'black_money', label: 'Black money' }
];

const BAN_DURATIONS = [
    { value: 60, label: '1 hour' },
    { value: 360, label: '6 hours' },
    { value: 1440, label: '1 day' },
    { value: 4320, label: '3 days' },
    { value: 10080, label: '7 days' },
    { value: 20160, label: '14 days' },
    { value: 43200, label: '30 days' },
    { value: 0, label: 'Permanent' }
];

const REASON_PRESETS = ['RDM', 'VDM', 'FailRP', 'Metagaming', 'Powergaming', 'Exploiting', 'Toxicity', 'Combat logging', 'NLR', 'Cop baiting'];

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[char]);
}

function formatMoney(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value) || 0);
}

function formatTime(timestamp) {
    if (!timestamp) return '--';
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function timeAgo(timestamp) {
    if (!timestamp) return '';
    const seconds = Math.max(0, Math.floor(Date.now() / 1000 - timestamp));
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

function initials(name) {
    return String(name || 'Admin').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'A';
}

function playerName(player) {
    return player ? (player.displayName || player.name || `ID ${player.id}`) : '';
}

function playerAvatar(player, className = '') {
    const label = initials(playerName(player));
    if (player?.discordAvatar) {
        return `<span class="avatar ${className}"><img src="${escapeHtml(player.discordAvatar)}" alt="" draggable="false" data-initials="${escapeHtml(label)}" onerror="this.parentElement.textContent=this.dataset.initials"></span>`;
    }
    return `<span class="avatar ${className}">${escapeHtml(label)}</span>`;
}

function tagColorRgb(color) {
    const match = String(color || '').trim().match(/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i);
    if (!match) return '';
    const hex = match[1].length === 3 ? match[1].split('').map((c) => c + c).join('') : match[1];
    const value = Number.parseInt(hex, 16);
    return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
}

function staffTagMarkup(tag) {
    if (!tag?.label) return '';
    const rgb = tagColorRgb(tag.color) || '255, 138, 31';
    return `<span class="staff-tag" style="--tag-rgb:${rgb}">${escapeHtml(tag.label)}</span>`;
}

function playerTags(player) {
    if (Array.isArray(player?.staffTags) && player.staffTags.length > 0) return player.staffTags;
    return player?.staffTag ? [player.staffTag] : [];
}

function chip(text, tone = '') {
    return `<span class="chip ${tone}">${escapeHtml(text)}</span>`;
}

function empty(text, iconName = 'dots') {
    return `<div class="empty">${icon(iconName)}<span>${escapeHtml(text)}</span></div>`;
}

function resourceName() {
    return typeof GetParentResourceName === 'function' ? GetParentResourceName() : null;
}

function loadStored(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
        return fallback;
    }
}

function store(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
        // Storage can be unavailable in NUI; these are conveniences only.
    }
}

async function nui(callback, payload = {}) {
    const resource = resourceName();
    if (!resource) return demoCallback(callback, payload);

    try {
        const response = await fetch(`https://${resource}/${callback}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify(payload)
        });
        return await response.json();
    } catch (error) {
        console.error(`NUI callback failed: ${callback}`, error);
        if (callback !== 'close') toast('Menu callback failed. Try reopening the menu.', 'error');
        return { ok: false, error: String(error) };
    }
}

function can(permission) {
    const perms = state.snapshot?.self?.permissions || {};
    if (perms.all === true) return true;
    if (Array.isArray(permission)) return permission.some((p) => perms[p] === true);
    return perms[permission] === true;
}

function config() {
    return { ...state.snapshot?.config, ...state.catalog };
}

function players() {
    return state.snapshot?.players || [];
}

function ownedVehicles() {
    return state.snapshot?.ownedVehicles || [];
}

function selfId() {
    const id = Number(state.snapshot?.self?.id);
    return Number.isFinite(id) ? id : null;
}

function selectedPlayer() {
    return players().find((player) => Number(player.id) === Number(state.selectedId)) || null;
}

function playerById(id) {
    return players().find((player) => Number(player.id) === Number(id)) || null;
}

function isDown(player) {
    return player?.metadata?.isdead === true || player?.metadata?.inlaststand === true;
}

function isStaff(player) {
    return player?.duty === true || playerTags(player).length > 0;
}

function fval(key, fallback = '') {
    return state.form[key] ?? fallback;
}

function configOptions(list = [], valueKey, labelKey) {
    return (list || []).map((item) => ({
        value: item?.[valueKey],
        label: item?.[labelKey] || item?.[valueKey]
    })).filter((item) => item.value != null);
}

function optionMarkup(options = [], selected = null) {
    return options.map((option) => {
        const value = typeof option === 'object' ? option.value : option;
        const label = typeof option === 'object' ? option.label : option;
        return `<option value="${escapeHtml(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${escapeHtml(label ?? value)}</option>`;
    }).join('');
}

function gradeOptions(list, groupName) {
    const group = (list || []).find((item) => item.name === groupName);
    const grades = Array.isArray(group?.grades) && group.grades.length > 0 ? group.grades : [0, 1, 2, 3, 4];
    return grades.map((grade) => (typeof grade === 'object'
        ? { value: grade.grade ?? grade.value ?? 0, label: grade.label || grade.name || String(grade.grade ?? 0) }
        : { value: grade, label: `Grade ${grade}` }));
}

function gymStatOptions() {
    const gym = config().gymStats || {};
    return (gym.stats || gym.Stats || []).map((item) => (typeof item === 'string'
        ? { value: item, label: item }
        : { value: item?.name ?? item?.key, label: item?.label || item?.name })).filter((item) => item.value);
}

// ---------------------------------------------------------------------------
// Coordinates and the map
// ---------------------------------------------------------------------------

function coordNumber(value) {
    const number = Number(value || 0);
    return Number.isFinite(number) ? number.toFixed(2) : '0.00';
}

function coordFormat(coords = {}, format = 'vector4') {
    const x = coordNumber(coords.x);
    const y = coordNumber(coords.y);
    const z = coordNumber(coords.z);
    const h = coordNumber(coords.h);
    if (format === 'vector3') return `vector3(${x}, ${y}, ${z})`;
    if (format === 'vector4') return `vector4(${x}, ${y}, ${z}, ${h})`;
    if (format === 'table') return `{ x = ${x}, y = ${y}, z = ${z}, h = ${h} }`;
    if (format === 'heading') return h;
    return `${x}, ${y}, ${z}, ${h}`;
}

function coordsString(coords = {}) {
    return `${Number(coords.x || 0)}, ${Number(coords.y || 0)}, ${Number(coords.z || 0)}, ${Number(coords.h || 0)}`;
}

function coordsFromString(raw = '') {
    const parts = String(raw).replace(/vector[34]?\(|\)|[{}]|[xyzh]\s*=/gi, ' ').split(/[,\s]+/).filter(Boolean).map(Number);
    return {
        x: Number.isFinite(parts[0]) ? parts[0] : 0,
        y: Number.isFinite(parts[1]) ? parts[1] : 0,
        z: Number.isFinite(parts[2]) ? parts[2] : 0,
        h: Number.isFinite(parts[3]) ? parts[3] : 0
    };
}

function distanceBetween(a, b) {
    if (!a || !b) return null;
    const dx = Number(a.x || 0) - Number(b.x || 0);
    const dy = Number(a.y || 0) - Number(b.y || 0);
    const dz = Number(a.z || 0) - Number(b.z || 0);
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function formatDistance(distance) {
    if (!Number.isFinite(distance)) return '-';
    return distance >= 1000 ? `${(distance / 1000).toFixed(1)}km` : `${Math.round(distance)}m`;
}

function mapAssetCandidates() {
    const resource = resourceName();
    if (!resource) return MAP_ASSETS;
    return [
        ...MAP_ASSETS,
        ...MAP_ASSETS.map((asset) => `https://cfx-nui-${resource}/web/${asset}`),
        ...MAP_ASSETS.map((asset) => `nui://${resource}/web/${asset}`)
    ];
}

function useNextMapAsset(image) {
    const candidates = mapAssetCandidates();
    const next = Number(image.dataset.mapIndex || 0) + 1;
    if (next >= candidates.length) {
        image.hidden = true;
        return;
    }
    image.dataset.mapIndex = String(next);
    image.src = candidates[next];
}

function mapPosition(coords = {}, edge = 0.5) {
    const x = Number(coords?.x) + MAP_COORD_CALIBRATION.x;
    const y = Number(coords?.y) + MAP_COORD_CALIBRATION.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    const clamp = (v) => Math.max(edge, Math.min(100 - edge, Number(v) || 0));
    return {
        left: clamp(((x - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * 100),
        top: clamp((1 - ((y - MAP_BOUNDS.south) / (MAP_BOUNDS.north - MAP_BOUNDS.south))) * 100)
    };
}

function mapViewport() {
    return document.querySelector('[data-map-viewport]');
}

function constrainMap(viewport = mapViewport()) {
    const map = state.blipMap;
    map.zoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, Number(map.zoom) || 1));
    if (!viewport) return;
    if (map.zoom <= 1) {
        map.x = 0;
        map.y = 0;
        return;
    }
    const rect = viewport.getBoundingClientRect();
    const side = viewport.querySelector('.map-layer')?.offsetWidth || rect.height;
    const maxX = Math.max(0, (side * map.zoom - rect.width) / 2);
    const maxY = Math.max(0, (side * map.zoom - rect.height) / 2);
    map.x = Math.max(-maxX, Math.min(maxX, Number(map.x) || 0));
    map.y = Math.max(-maxY, Math.min(maxY, Number(map.y) || 0));
}

function mapLayerStyle() {
    constrainMap();
    const map = state.blipMap;
    return `transform:translate(${map.x}px, ${map.y}px) scale(${map.zoom});--marker-scale:${1 / map.zoom}`;
}

function applyMapTransform() {
    const layer = mapViewport()?.querySelector('.map-layer');
    if (layer) layer.setAttribute('style', mapLayerStyle());
}

function setMapZoom(nextZoom, clientX = null, clientY = null) {
    const viewport = mapViewport();
    const map = state.blipMap;
    const previous = map.zoom;
    const zoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, nextZoom));
    if (zoom === previous) return;
    if (viewport && clientX != null) {
        const rect = viewport.getBoundingClientRect();
        const x = clientX - rect.left - rect.width / 2;
        const y = clientY - rect.top - rect.height / 2;
        map.x = x - ((x - map.x) / previous) * zoom;
        map.y = y - ((y - map.y) / previous) * zoom;
    }
    map.zoom = zoom;
    constrainMap(viewport);
    applyMapTransform();
}

function centerMapOn(coords) {
    const viewport = mapViewport();
    const pos = mapPosition(coords, 0);
    if (!viewport || !pos) return;
    const side = viewport.querySelector('.map-layer')?.offsetWidth || 0;
    const map = state.blipMap;
    map.zoom = Math.max(map.zoom, 2.5);
    map.x = -(((pos.left - 50) / 100) * side * map.zoom);
    map.y = -(((pos.top - 50) / 100) * side * map.zoom);
    constrainMap(viewport);
    applyMapTransform();
}

// Only the markers are rebuilt on live refreshes. The map image stays mounted, so it does not flash.
function mapMarkersMarkup() {
    const selected = selectedPlayer();
    const vehicleMarkers = ownedVehicles().map((vehicle) => {
        const pos = mapPosition(vehicle.coords);
        if (!pos) return '';
        const title = `${vehicle.plate || 'NO PLATE'} - ${vehicle.model || 'Vehicle'} - ${vehicle.ownerName || vehicle.citizenid || 'Unknown'}${vehicle.stale ? ' (last known)' : ''}`;
        return `<span class="marker vehicle ${vehicle.stale ? 'stale' : ''}" style="left:${pos.left}%;top:${pos.top}%" title="${escapeHtml(title)}"></span>`;
    }).join('');
    const playerMarkers = players().map((player) => {
        const pos = mapPosition(player.coords);
        if (!pos) return '';
        const classes = ['marker', 'player'];
        if (Number(player.id) === Number(state.selectedId)) classes.push('selected');
        if (isStaff(player)) classes.push('staff');
        if (isDown(player)) classes.push('down');
        return `<button class="${classes.join(' ')}" style="left:${pos.left}%;top:${pos.top}%" data-select="${player.id}" title="#${player.id} ${escapeHtml(playerName(player))}"><span>${player.id}</span></button>`;
    }).join('');
    const pos = selected ? mapPosition(selected.coords, 6) : null;
    const pop = pos ? `
        <div class="map-pop ${pos.top < 22 ? 'below' : ''}" style="left:clamp(90px, ${pos.left}%, calc(100% - 90px));top:${pos.top}%">
            <button class="link" data-profile="${selected.id}" title="Open player profile"><strong>#${selected.id} ${escapeHtml(playerName(selected))}</strong>${icon('chevron')}</button>
            <div class="row">${actionButton('player.goto', { size: 'xs' })}${actionButton('player.bring', { size: 'xs' })}${actionButton('player.spectate', { size: 'xs' })}</div>
        </div>` : '';

    return `${vehicleMarkers}${playerMarkers}${pop}`;
}

function mapMarkup(className = '') {
    return `
        <div class="map-panel ${className}" data-map-viewport>
            <div class="map-layer" style="${mapLayerStyle()}">
                <img class="map-image" src="${escapeHtml(mapAssetCandidates()[0])}" data-map-index="0" alt="" draggable="false">
                <div class="map-markers">${mapMarkersMarkup()}</div>
            </div>
            <div class="map-controls">
                <button class="icon-btn" data-map-zoom="in" title="Zoom in">${icon('plus')}</button>
                <button class="icon-btn" data-map-zoom="out" title="Zoom out">${icon('minus')}</button>
                <button class="icon-btn" data-map-center title="Center on target">${icon('pin')}</button>
                <button class="icon-btn" data-map-zoom="reset" title="Reset view">${icon('refresh')}</button>
            </div>
            <div class="map-legend">
                <span><i class="dot player"></i>Player</span>
                <span><i class="dot staff"></i>Staff</span>
                <span><i class="dot down"></i>Down</span>
                <span><i class="dot selected"></i>Target</span>
                <span><i class="dot vehicle"></i>Owned vehicle</span>
            </div>
        </div>
    `;
}

// ---------------------------------------------------------------------------
// Action registry
// ---------------------------------------------------------------------------
// perm: server permission key. target: needs a selected player. noSelf: blocked on yourself.
// fields: dialog inputs. payload(values, player): body sent to the server.
// isOn(player): toggle state; label/onLabel and offSend switch the button between its two states.
// danger: red button and a confirmation step. confirm: confirmation text without being red.

const reasonField = (value = '') => ({ id: 'reason', label: 'Reason', type: 'textarea', value, presets: REASON_PRESETS, required: true });

const ACTIONS = {
    // Watch
    'player.spectate': {
        label: 'Spectate', onLabel: 'Stop spectating', icon: 'eye', onIcon: 'eyeOff', perm: 'spectate', cat: 'watch', target: true, noSelf: true,
        isOn: (p) => state.spectate.active && Number(state.spectate.target) === Number(p?.id),
        offSend: 'player.spectateStop', keywords: 'watch view'
    },
    'player.control': {
        label: 'Take control', onLabel: 'Release control', icon: 'gamepad', perm: 'spectate', cat: 'watch', target: true, noSelf: true,
        isOn: (p) => state.mode.control && Number(state.mode.controlTarget) === Number(p?.id),
        offSend: 'player.controlStop', confirm: 'Take remote control of this player? They lose control until you press Escape.'
    },
    'player.screenshot': { label: 'Screenshot', icon: 'camera', perm: 'spectate', cat: 'watch', target: true, local: true },

    // Teleport
    'player.goto': { label: 'Go to', icon: 'goto', perm: 'teleport', cat: 'teleport', target: true, keywords: 'tp teleport' },
    'player.bring': { label: 'Bring', icon: 'bring', perm: 'teleport', cat: 'teleport', target: true, keywords: 'tp teleport summon' },
    'player.return': { label: 'Send back', icon: 'undo', perm: 'teleport', cat: 'teleport', target: true, keywords: 'return previous position' },
    'player.teleportPreset': {
        label: 'Send to location', icon: 'pin', perm: 'teleport', cat: 'teleport', target: true,
        fields: () => [{ id: 'preset', label: 'Location', type: 'select', options: configOptions(config().teleportPresets, 'name', 'label') }],
        payload: (v) => ({ preset: v.preset })
    },
    'player.teleportCoords': {
        label: 'Teleport to coords', icon: 'move', perm: 'teleport', cat: 'teleport',
        fields: () => [{ id: 'coords', label: 'Coordinates', type: 'text', value: '', placeholder: 'x, y, z, heading  or  vector3(...)', required: true }],
        payload: (v) => coordsFromString(v.coords), keywords: 'tp coordinates vector'
    },
    'copy.coords': { label: 'Copy coords', icon: 'copy', cat: 'teleport', target: true, local: true },
    'player.saveLocation': { label: 'Save location', icon: 'star', cat: 'teleport', target: true, local: true },

    // Health
    'player.revive': { label: 'Revive', icon: 'plusHeart', perm: 'revive', cat: 'health', target: true },
    'player.heal': { label: 'Heal', icon: 'heart', perm: 'heal', cat: 'health', target: true },
    'player.feed': { label: 'Fill food & water', icon: 'food', perm: 'heal', cat: 'health', target: true, keywords: 'feed hunger thirst' },
    'player.resetStatus': { label: 'Reset status', icon: 'refresh', perm: 'heal', cat: 'health', target: true, keywords: 'stress' },
    'player.setArmor': {
        label: 'Set armor', icon: 'shield', perm: 'heal', cat: 'health', target: true,
        fields: () => [{ id: 'amount', label: 'Armor (0-100)', type: 'number', value: 100, min: 0, max: 100 }],
        payload: (v) => ({ amount: Number(v.amount) })
    },
    'player.kill': { label: 'Kill', icon: 'skull', perm: 'kill', cat: 'health', target: true, danger: true },

    // Control
    'player.freeze': {
        label: 'Freeze', onLabel: 'Unfreeze', icon: 'snow', perm: 'freeze', cat: 'control', target: true,
        isOn: (p) => p?.frozen === true, payload: (v, p) => ({ state: p?.frozen !== true }),
        noSelf: (p) => p?.frozen !== true
    },
    'player.cuff': { label: 'Cuff', icon: 'lock', perm: 'punish', cat: 'control', target: true, noSelf: true },
    'player.uncuff': { label: 'Uncuff', icon: 'key', perm: 'punish', cat: 'control', target: true },
    'player.handsUp': { label: 'Hands up', icon: 'hand', perm: 'punish', cat: 'control', target: true },
    'player.escort': { label: 'Escort', icon: 'users', perm: 'punish', cat: 'control', target: true, keywords: 'drag' },
    'player.seatVehicle': { label: 'Seat in vehicle', icon: 'car', perm: 'punish', cat: 'control', target: true },
    'player.ragdoll': { label: 'Ragdoll', icon: 'user', perm: 'punish', cat: 'control', target: true },
    'player.launch': { label: 'Launch', icon: 'zap', perm: 'punish', cat: 'control', target: true, keywords: 'troll yeet fling' },
    'player.drunk': { label: 'Make drunk', icon: 'sparkle', perm: 'punish', cat: 'control', target: true, keywords: 'troll' },
    'player.dance': { label: 'Force dance', icon: 'user', perm: 'punish', cat: 'control', target: true, keywords: 'troll' },
    'player.flashbang': { label: 'Flashbang', icon: 'eye', perm: 'punish', cat: 'control', target: true, keywords: 'troll flash' },
    'player.popTires': { label: 'Pop tires', icon: 'car', perm: 'punish', cat: 'control', target: true, keywords: 'troll tyres' },
    'player.killEngine': { label: 'Kill engine', icon: 'wrench', perm: 'punish', cat: 'control', target: true, keywords: 'troll stall' },
    'player.slap': { label: 'Slap', icon: 'zap', perm: 'punish', cat: 'control', target: true },
    'player.burn': { label: 'Set on fire', icon: 'flame', perm: 'punish', cat: 'control', target: true, danger: true, keywords: 'burn' },
    'player.explode': { label: 'Explode', icon: 'alert', perm: 'punish', cat: 'control', target: true, danger: true },

    // Moderation
    'player.message': {
        label: 'Message', icon: 'send', perm: 'players', cat: 'moderation', target: true, keywords: 'dm pm staff message',
        fields: () => [{ id: 'message', label: 'Message', type: 'textarea', value: '', placeholder: 'Shows on their screen as a staff message', required: true }],
        payload: (v) => ({ message: v.message })
    },
    'player.warn': {
        label: 'Warn', icon: 'alert', perm: 'warn', cat: 'moderation', target: true, tone: 'amber',
        fields: () => [reasonField()], payload: (v) => ({ reason: v.reason })
    },
    'player.jail': {
        label: 'Jail', onLabel: 'Unjail', icon: 'lock', perm: 'punish', cat: 'moderation', target: true, noSelf: (p) => !(Number(p?.metadata?.jail) > 0),
        isOn: (p) => Number(p?.metadata?.jail) > 0, offSend: 'player.unjail',
        fields: () => [reasonField(), { id: 'minutes', label: 'Minutes', type: 'number', value: 15, min: 1, max: 10080, presets: [5, 15, 30, 60] }],
        payload: (v) => ({ reason: v.reason, minutes: Number(v.minutes) })
    },
    'player.kick': {
        label: 'Kick', icon: 'exit', perm: 'kick', cat: 'moderation', target: true, noSelf: true, danger: true,
        fields: () => [reasonField()], payload: (v) => ({ reason: v.reason })
    },
    'player.ban': {
        label: 'Ban', icon: 'ban', perm: 'ban', cat: 'moderation', target: true, noSelf: true, danger: true,
        fields: () => [reasonField(), { id: 'duration', label: 'Length', type: 'segmented', options: BAN_DURATIONS, value: 1440 }],
        payload: (v) => ({ reason: v.reason, duration: Number(v.duration) })
    },
    'player.voiceMute': {
        label: 'Mute voice', onLabel: 'Unmute voice', icon: 'micOff', onIcon: 'mic', perm: 'punish', cat: 'moderation', target: true,
        isOn: (p) => p?.voiceMuted === true, payload: (v, p) => ({ state: p?.voiceMuted !== true })
    },
    'player.chatMute': {
        label: 'Mute chat', onLabel: 'Unmute chat', icon: 'chat', perm: 'punish', cat: 'moderation', target: true,
        isOn: (p) => p?.chatMuted === true, payload: (v, p) => ({ state: p?.chatMuted !== true })
    },

    // Appearance
    'player.clothing': { label: 'Clothing menu', icon: 'shirt', perm: 'clothing', cat: 'appearance', target: true, closes: true },
    'player.barber': { label: 'Barber menu', icon: 'scissors', perm: 'clothing', cat: 'appearance', target: true, closes: true },
    'player.tattoo': { label: 'Tattoo menu', icon: 'sparkle', perm: 'clothing', cat: 'appearance', target: true, closes: true },
    'player.resetAppearance': { label: 'Reload appearance', icon: 'refresh', perm: 'clothing', cat: 'appearance', target: true },
    'player.setPed': {
        label: 'Change ped', icon: 'user', perm: 'staff', cat: 'appearance', target: true,
        fields: () => [{ id: 'model', label: 'Ped model', type: 'text', value: '', list: configOptions(config().peds, 'model', 'label'), placeholder: 'mp_m_freemode_01', required: true }],
        payload: (v) => ({ model: v.model })
    },

    // Character
    'player.setJob': {
        label: 'Set job', icon: 'briefcase', perm: 'jobs', cat: 'character', target: true,
        fields: (p) => [
            { id: 'job', label: 'Job', type: 'select', options: configOptions(config().jobs, 'name', 'label'), value: p?.job?.name, grades: 'jobs' },
            { id: 'grade', label: 'Grade', type: 'select', options: gradeOptions(config().jobs, p?.job?.name), value: p?.job?.grade ?? 0 }
        ],
        payload: (v) => ({ job: v.job, grade: Number(v.grade) })
    },
    'player.setGang': {
        label: 'Set gang', icon: 'users', perm: 'jobs', cat: 'character', target: true,
        fields: (p) => [
            { id: 'gang', label: 'Gang', type: 'select', options: configOptions(config().gangs, 'name', 'label'), value: p?.gang?.name, grades: 'gangs' },
            { id: 'grade', label: 'Grade', type: 'select', options: gradeOptions(config().gangs, p?.gang?.name), value: p?.gang?.grade ?? 0 }
        ],
        payload: (v) => ({ gang: v.gang, grade: Number(v.grade) })
    },
    'player.editIdentity': {
        label: 'Edit identity', icon: 'user', perm: 'staff', cat: 'character', target: true, keywords: 'name change rename dob birthdate nationality gender',
        fields: (p) => [
            { id: 'firstname', label: 'First name', type: 'text', value: p?.charinfo?.firstname || '', maxlength: 40, required: true },
            { id: 'lastname', label: 'Last name', type: 'text', value: p?.charinfo?.lastname || '', maxlength: 40, required: true },
            { id: 'birthdate', label: 'Birthdate (YYYY-MM-DD)', type: 'text', value: p?.charinfo?.birthdate || '', maxlength: 10 },
            { id: 'nationality', label: 'Nationality', type: 'text', value: p?.charinfo?.nationality || '', maxlength: 40 },
            { id: 'gender', label: 'Gender', type: 'segmented', options: [{ value: '0', label: 'Male' }, { value: '1', label: 'Female' }], value: String(p?.charinfo?.gender ?? 0) }
        ],
        payload: (v) => ({ firstname: v.firstname, lastname: v.lastname, birthdate: v.birthdate, nationality: v.nationality, gender: Number(v.gender) })
    },
    'player.setNeeds': {
        label: 'Hunger / thirst / stress', icon: 'food', perm: 'heal', cat: 'character', target: true, keywords: 'needs food water stress',
        fields: (p) => [
            { id: 'hunger', label: 'Hunger', type: 'number', value: Math.round(p?.metadata?.hunger ?? 100), min: 0, max: 100, presets: [0, 50, 100] },
            { id: 'thirst', label: 'Thirst', type: 'number', value: Math.round(p?.metadata?.thirst ?? 100), min: 0, max: 100, presets: [0, 50, 100] },
            { id: 'stress', label: 'Stress', type: 'number', value: Math.round(p?.metadata?.stress ?? 0), min: 0, max: 100, presets: [0, 50, 100] }
        ],
        payload: (v) => ({ hunger: Number(v.hunger), thirst: Number(v.thirst), stress: Number(v.stress) })
    },
    'player.logout': { label: 'Send to character select', icon: 'exit', perm: 'kick', cat: 'character', target: true, keywords: 'logout relog switch character', confirm: 'Log this player out to character select?' },
    'player.setDuty': {
        label: 'Job duty', icon: 'briefcase', perm: 'jobs', cat: 'character', target: true,
        fields: () => [{ id: 'state', label: 'Duty', type: 'segmented', options: [{ value: 'true', label: 'On duty' }, { value: 'false', label: 'Off duty' }], value: 'true' }],
        payload: (v) => ({ state: String(v.state) === 'true' })
    },
    'player.setLicense': {
        label: 'Licenses', icon: 'note', perm: 'jobs', cat: 'character', target: true,
        fields: () => [
            { id: 'license', label: 'License', type: 'select', options: configOptions(config().licenses, 'name', 'label') },
            { id: 'state', label: 'Action', type: 'segmented', options: [{ value: 'true', label: 'Give' }, { value: 'false', label: 'Remove' }], value: 'true' }
        ],
        payload: (v) => ({ license: v.license, state: String(v.state) === 'true' })
    },
    'player.setGymStats': {
        label: 'Gym stats', icon: 'zap', perm: 'staff', cat: 'character', target: true,
        fields: () => {
            const gym = config().gymStats || {};
            const min = Number(gym.min ?? gym.Min ?? 0);
            const max = Number(gym.max ?? gym.Max ?? 100);
            return [
                { id: 'stat', label: 'Stat', type: 'select', options: gymStatOptions() },
                { id: 'value', label: `Value (${min}-${max})`, type: 'number', value: max, min, max }
            ];
        },
        payload: (v) => ({ stat: v.stat, value: Number(v.value) })
    },
    'player.setBucket': {
        label: 'Routing bucket', icon: 'layers', perm: 'bucket', cat: 'character', target: true, keywords: 'dimension instance',
        fields: (p) => [{ id: 'bucket', label: 'Bucket (0 = main world)', type: 'number', value: Number(p?.bucket) || 0, min: 0 }],
        payload: (v) => ({ bucket: Number(v.bucket) })
    },
    'copy.identifiers': { label: 'Copy identifiers', icon: 'copy', cat: 'character', target: true, local: true },

    // Inventory & money
    'player.openInventory': { label: 'Open inventory', icon: 'box', perm: 'inventory', cat: 'inventory', target: true, closes: true },
    'item.give': {
        label: 'Give item', icon: 'plus', perm: 'items', cat: 'inventory', target: true,
        fields: () => [
            { id: 'item', label: 'Item', type: 'text', list: configOptions(config().items, 'name', 'label'), required: true },
            { id: 'amount', label: 'Amount', type: 'number', value: 1, min: 1 }
        ],
        payload: (v) => ({ item: v.item, amount: Number(v.amount) })
    },
    'item.remove': {
        label: 'Remove item', icon: 'minus', perm: 'items', cat: 'inventory', target: true,
        fields: () => [
            { id: 'item', label: 'Item', type: 'text', list: configOptions(config().items, 'name', 'label'), required: true },
            { id: 'amount', label: 'Amount', type: 'number', value: 1, min: 1 }
        ],
        payload: (v) => ({ item: v.item, amount: Number(v.amount) })
    },
    'player.giveWeapon': {
        label: 'Give weapon', icon: 'weapon', perm: 'items', cat: 'inventory', target: true,
        fields: () => [
            { id: 'weapon', label: 'Weapon', type: 'text', list: configOptions(config().weapons, 'name', 'label'), required: true },
            { id: 'ammo', label: 'Ammo', type: 'number', value: 120, min: 1 }
        ],
        payload: (v) => ({ weapon: v.weapon, ammo: Number(v.ammo) })
    },
    'player.clearWeapons': { label: 'Clear weapons', icon: 'trash', perm: 'items', cat: 'inventory', target: true, danger: true },
    'player.clearInventory': { label: 'Clear inventory', icon: 'trash', perm: 'inventory', cat: 'inventory', target: true, danger: true },
    'player.clearVehicleKeys': { label: 'Clear vehicle keys', icon: 'key', perm: 'inventory', cat: 'inventory', target: true, danger: true },
    'money.add': {
        label: 'Add money', icon: 'plus', perm: 'accounts', cat: 'money', target: true,
        fields: () => [{ id: 'account', label: 'Account', type: 'segmented', options: ACCOUNTS, value: 'cash' }, { id: 'amount', label: 'Amount', type: 'number', value: 1000, min: 0 }],
        payload: (v) => ({ account: v.account, amount: Number(v.amount) })
    },
    'money.remove': {
        label: 'Remove money', icon: 'minus', perm: 'accounts', cat: 'money', target: true,
        fields: () => [{ id: 'account', label: 'Account', type: 'segmented', options: ACCOUNTS, value: 'cash' }, { id: 'amount', label: 'Amount', type: 'number', value: 1000, min: 0 }],
        payload: (v) => ({ account: v.account, amount: Number(v.amount) })
    },
    'money.set': {
        label: 'Set money', icon: 'dollar', perm: 'accounts', cat: 'money', target: true,
        fields: () => [{ id: 'account', label: 'Account', type: 'segmented', options: ACCOUNTS, value: 'cash' }, { id: 'amount', label: 'Amount', type: 'number', value: 0, min: 0 }],
        payload: (v) => ({ account: v.account, amount: Number(v.amount) })
    },

    // Vehicle (the target player's current or nearby vehicle)
    'vehicle.repair': { label: 'Repair vehicle', icon: 'wrench', perm: 'vehicles', cat: 'vehicle', target: true, keywords: 'fix' },
    'vehicle.refuel': { label: 'Refuel', icon: 'fuel', perm: 'vehicles', cat: 'vehicle', target: true },
    'vehicle.clean': { label: 'Wash', icon: 'sparkle', perm: 'vehicles', cat: 'vehicle', target: true, keywords: 'clean' },
    'vehicle.flip': { label: 'Flip upright', icon: 'flip', perm: 'vehicles', cat: 'vehicle', target: true },
    'vehicle.maxMods': { label: 'Max upgrades', icon: 'zap', perm: 'vehicles', cat: 'vehicle', target: true, keywords: 'mods tune' },
    'vehicle.customize': { label: 'Customize', icon: 'settings', perm: 'vehicles', cat: 'vehicle', target: true, keywords: 'bennys mechanic' },
    'vehicle.keys': { label: 'Give keys', icon: 'key', perm: 'vehicles', cat: 'vehicle', target: true },
    'vehicle.spawnForPlayer': {
        label: 'Spawn vehicle for them', icon: 'car', perm: 'vehicles', cat: 'vehicle', target: true,
        fields: () => [{ id: 'model', label: 'Model', type: 'text', list: configOptions(config().vehicles, 'model', 'label'), required: true }, { id: 'plate', label: 'Plate', type: 'text', placeholder: 'Random if blank', maxlength: 8 }],
        payload: (v) => ({ model: v.model, plate: v.plate })
    },
    'vehicle.giveOwned': {
        label: 'Give owned vehicle', icon: 'key', perm: 'vehicles', cat: 'vehicle', target: true,
        fields: () => [
            { id: 'model', label: 'Model', type: 'text', list: configOptions(config().vehicles, 'model', 'label'), required: true },
            { id: 'plate', label: 'Plate', type: 'text', value: '', placeholder: 'Blank = random', maxlength: 8 },
            { id: 'garage', label: 'Garage', type: 'text', value: '', placeholder: 'Blank = out on the street' }
        ],
        payload: (v) => ({ model: v.model, plate: v.plate, garage: v.garage })
    },
    'vehicle.impound': { label: 'Impound vehicle', icon: 'lock', perm: 'vehicles', cat: 'vehicle', target: true, danger: true },
    'vehicle.delete': { label: 'Delete vehicle', icon: 'trash', perm: 'vehicles', cat: 'vehicle', target: true, danger: true, keywords: 'dv' },

    // Staff
    'staff.tagSet': {
        label: 'Set staff tag', icon: 'tag', perm: 'manageAdmins', cat: 'staff', target: true,
        fields: () => [{ id: 'tag', label: 'Tag', type: 'select', options: (config().staffTags || []).map((t) => (typeof t === 'string' ? t : t?.label)).filter(Boolean) }],
        payload: (v) => ({ tag: v.tag })
    },
    'staff.tagClear': { label: 'Clear staff tag', icon: 'trash', perm: 'manageAdmins', cat: 'staff', target: true, danger: true },
    'player.deleteCharacter': {
        label: 'Delete character', icon: 'trash', perm: 'destructive', cat: 'danger', target: true, noSelf: true, danger: true,
        confirm: 'Permanently delete this character? This cannot be undone.', typeToConfirm: 'DELETE'
    },

    // No target
    'vehicle.spawn': {
        label: 'Spawn vehicle', icon: 'car', perm: 'vehicles', cat: 'self', keywords: 'car',
        fields: () => [{ id: 'model', label: 'Model', type: 'text', list: configOptions(config().vehicles, 'model', 'label'), required: true }, { id: 'plate', label: 'Plate', type: 'text', placeholder: 'Random if blank', maxlength: 8 }],
        payload: (v) => ({ model: v.model, plate: v.plate })
    },
    'vehicle.admincar': { label: 'Own current vehicle', icon: 'star', perm: 'vehicles', cat: 'self', keywords: 'admincar own claim save current car register vehicle' },
    'inventory.openStash': {
        label: 'Open stash', icon: 'box', perm: 'inventory', cat: 'self', closes: true,
        fields: () => [{ id: 'stash', label: 'Stash ID', type: 'text', value: '', placeholder: 'policestash', required: true }],
        payload: (v) => ({ stash: v.stash })
    },
    'inventory.openTrunk': {
        label: 'Open trunk', icon: 'car', perm: 'inventory', cat: 'self', closes: true,
        fields: () => [{ id: 'plate', label: 'Plate', type: 'text', value: '', required: true, maxlength: 12 }],
        payload: (v) => ({ plate: v.plate })
    },
    'player.reviveRadius': {
        label: 'Revive around me', icon: 'plusHeart', perm: 'revive', cat: 'self',
        fields: () => [{ id: 'radius', label: 'Radius (m)', type: 'number', value: 20, min: 1, max: 100, presets: [10, 25, 50, 100] }],
        payload: (v) => ({ radius: Number(v.radius) })
    },
    'server.bringAll': { label: 'Bring everyone', icon: 'bring', perm: 'teleport', cat: 'server', confirm: 'Teleport every online player to you?' },
    'self.clearArea': {
        label: 'Clear area', icon: 'trash', perm: 'vehicles', cat: 'self', danger: true, keywords: 'cleanup dv npc wipe',
        fields: () => [{ id: 'radius', label: 'Radius (m)', type: 'number', value: 30, min: 5, max: 150, presets: [15, 30, 75, 150] }],
        payload: (v) => ({ radius: Number(v.radius) })
    },
    'server.reviveAll': { label: 'Revive everyone', icon: 'plusHeart', perm: 'revive', cat: 'server', confirm: 'Revive every online player?' },
    'self.noclip': { label: 'Noclip', icon: 'ghost', perm: 'players', cat: 'self', isOn: () => state.mode.noclip },
    'self.godmode': { label: 'Godmode', icon: 'shield', perm: 'players', cat: 'self', isOn: () => state.mode.godmode },
    'self.invisible': { label: 'Invisible', icon: 'eyeOff', perm: 'players', cat: 'self', isOn: () => state.mode.invisible },
    'self.lockpick': { label: 'Admin lockpick', icon: 'key', perm: 'vehicles', cat: 'self', keywords: 'unlock car keys hotwire' },
    'self.door': { label: 'Toggle nearest door', icon: 'lock', perm: 'players', cat: 'self', keywords: 'doorlock unlock door' },
    'self.waypoint': { label: 'Go to waypoint', icon: 'pin', perm: 'teleport', cat: 'self', keywords: 'teleport marker tpm' },
    'self.deleteGun': { label: 'Delete gun', icon: 'trash', perm: 'vehicles', cat: 'self', keywords: 'remove entity prop', isOn: () => state.mode.deleteGun },
    'self.superJump': { label: 'Super jump', icon: 'zap', perm: 'players', cat: 'self', isOn: () => state.mode.superJump },
    'self.fastRun': { label: 'Fast run', icon: 'move', perm: 'players', cat: 'self', keywords: 'speed sprint', isOn: () => state.mode.fastRun },
    'self.blips': { label: 'Player blips', icon: 'pin', perm: 'blips', cat: 'self', keywords: 'names ids' },
    'self.pedBlips': { label: 'Script ped blips', icon: 'pin', perm: 'blips', cat: 'self', keywords: 'npc peds spawned script map' },
    'duty.toggle': { label: 'Staff duty', icon: 'shield', perm: 'staff', cat: 'self', isOn: () => state.snapshot?.self?.duty === true },
    'announce': {
        label: 'Announcement', icon: 'megaphone', perm: 'server', cat: 'server',
        fields: () => [{ id: 'message', label: 'Message', type: 'textarea', value: '', placeholder: 'Shown to every player', required: true }],
        payload: (v) => ({ message: v.message })
    }
};

Object.entries(ACTIONS).forEach(([id, def]) => { def.id = id; });

const CATEGORIES = [
    ['watch', 'Watch', 'eye'],
    ['teleport', 'Teleport', 'move'],
    ['health', 'Health', 'heart'],
    ['control', 'Control', 'hand'],
    ['moderation', 'Moderation', 'gavel'],
    ['appearance', 'Appearance', 'shirt'],
    ['character', 'Character', 'user'],
    ['inventory', 'Inventory', 'box'],
    ['money', 'Money', 'dollar'],
    ['vehicle', 'Their vehicle', 'car'],
    ['staff', 'Staff tag', 'tag'],
    ['danger', 'Danger zone', 'alert']
];

const QUICK_ACTIONS = ['player.goto', 'player.bring', 'player.spectate', 'player.revive', 'player.heal', 'player.feed', 'player.freeze', 'player.message'];

const TOOL_GROUPS = [
    ['Modes & blips', ['self.noclip', 'self.godmode', 'self.invisible', 'self.superJump', 'self.fastRun',
        'self.deleteGun', 'self.blips', 'self.pedBlips']],
    ['Teleport & nearby', ['self.waypoint', 'player.teleportCoords', 'copy.coords', 'player.saveLocation',
        'player.reviveRadius', 'self.door', 'self.lockpick', 'self.clearArea']],
    ['My vehicle', ['vehicle.spawn', 'vehicle.repair', 'vehicle.refuel', 'vehicle.flip', 'vehicle.keys',
        'vehicle.customize', 'vehicle.clean', 'vehicle.maxMods', 'vehicle.admincar', 'vehicle.delete']],
    ['Self & server', ['player.heal', 'player.feed', 'player.revive', 'player.clothing', 'player.openInventory',
        'inventory.openStash', 'inventory.openTrunk', 'announce', 'server.bringAll', 'server.reviveAll']]
];
const TOOL_IDS = new Set(TOOL_GROUPS.flatMap(([, ids]) => ids));
const PIN_LIMIT = 8;
const DEFAULT_PINS = ['self.noclip', 'self.godmode', 'self.invisible', 'self.waypoint', 'vehicle.repair', 'vehicle.spawn', 'self.blips'];
const TOOL_LABELS = {
    'copy.coords': 'Copy my coords', 'player.saveLocation': 'Save my location',
    'player.heal': 'Heal me', 'player.feed': 'Feed me', 'player.revive': 'Revive me',
    'player.clothing': 'My clothing', 'player.openInventory': 'My inventory'
};
const PIN_LABELS = {
    'self.waypoint': 'Waypoint', 'player.teleportCoords': 'TP to coords', 'player.reviveRadius': 'Revive area',
    'self.door': 'Door', 'self.lockpick': 'Lockpick', 'self.pedBlips': 'Ped blips', 'announce': 'Announce',
    'copy.coords': 'Copy coords', 'player.saveLocation': 'Save coords',
    'vehicle.spawn': 'Spawn car', 'vehicle.repair': 'Fix my car', 'vehicle.refuel': 'Fuel my car',
    'vehicle.flip': 'Flip my car', 'vehicle.keys': 'My keys', 'vehicle.customize': 'Mod my car',
    'vehicle.clean': 'Wash my car', 'vehicle.maxMods': 'Max my car', 'vehicle.admincar': 'Own vehicle',
    'vehicle.delete': 'Delete my car', 'server.bringAll': 'Bring all', 'server.reviveAll': 'Revive all'
};

function actionAllowed(def) {
    return !def.perm || can(def.perm);
}

function actionTargetPlayer(def, targetId) {
    if (!def.target) return null;
    return targetId != null ? playerById(targetId) : selectedPlayer();
}

function actionIsOn(def, player) {
    return typeof def.isOn === 'function' ? def.isOn(player) === true : false;
}

function selfBlocked(def, player) {
    if (!def.noSelf || !player || Number(player.id) !== selfId()) return false;
    return typeof def.noSelf === 'function' ? def.noSelf(player) : true;
}

// Returns a button for an action, or '' when the admin lacks the permission.
function actionButton(id, options = {}) {
    const def = ACTIONS[id];
    if (!def || !actionAllowed(def)) return '';

    const player = actionTargetPlayer(def, options.targetId);
    const on = actionIsOn(def, player);
    const label = options.label || (on && def.onLabel ? def.onLabel : def.label);
    const iconName = on && def.onIcon ? def.onIcon : def.icon;
    const disabledReason = def.target && !player
        ? 'Pick a player first'
        : selfBlocked(def, player) ? 'Not allowed on yourself' : '';
    const tone = options.tone || (def.danger ? 'danger' : def.tone || '');
    const classes = ['btn', options.variant || 'action', tone, options.size || '', on ? 'on' : ''].filter(Boolean).join(' ');
    const targetAttr = options.targetId != null ? ` data-target="${escapeHtml(options.targetId)}"` : '';
    const pressed = def.isOn ? ` aria-pressed="${on}"` : '';
    const title = disabledReason || (def.target && player ? `${label} - #${player.id} ${playerName(player)}` : label);

    return `<button class="${classes}" data-run="${escapeHtml(id)}"${targetAttr}${pressed} ${disabledReason ? 'disabled' : ''} title="${escapeHtml(title)}">${icon(iconName)}<span>${escapeHtml(label)}</span></button>`;
}

function actionButtons(ids, options = {}) {
    return ids.map((id) => actionButton(id, options)).join('');
}

// ---------------------------------------------------------------------------
// Running actions
// ---------------------------------------------------------------------------

const TARGETED_PREFIXES = ['player.', 'staff.'];
const TARGETED_EXTRA = new Set(['item.give', 'item.remove', 'money.add', 'money.remove', 'money.set', 'vehicle.repair', 'vehicle.flip', 'vehicle.delete', 'vehicle.keys', 'vehicle.refuel', 'vehicle.clean', 'vehicle.impound', 'vehicle.maxMods', 'vehicle.spawnForPlayer', 'vehicle.giveOwned', 'vehicle.customize']);
const UNTARGETED = new Set(['player.teleportCoords', 'player.reviveRadius']);

async function action(actionName, payload = {}) {
    const needsTarget = (TARGETED_PREFIXES.some((prefix) => actionName.startsWith(prefix)) || TARGETED_EXTRA.has(actionName)) && !UNTARGETED.has(actionName);
    if (needsTarget && payload.target == null && state.selectedId != null) {
        payload = { ...payload, target: Number(state.selectedId) };
    }
    return nui('action', { action: actionName, ...payload });
}

function rememberRecent(id) {
    state.recentActions = [id, ...state.recentActions.filter((item) => item !== id)].slice(0, 8);
    store(STORAGE_RECENT, state.recentActions);
}

// opts.values skips the dialog (inline forms). opts.targetId overrides the selected player.
async function runAction(id, opts = {}) {
    const def = ACTIONS[id];
    if (!def) return;
    if (!actionAllowed(def)) {
        toast('You do not have permission for that.', 'warning');
        return;
    }

    const player = actionTargetPlayer(def, opts.targetId);
    if (def.target && !player) {
        toast('Pick a player first.', 'warning');
        return;
    }
    if (selfBlocked(def, player)) {
        toast(`You cannot use "${def.label}" on yourself.`, 'warning');
        return;
    }

    const on = actionIsOn(def, player);

    // Turning a toggle off never needs a form.
    let values = opts.values || {};
    const needsDialog = !opts.values && !(on && def.offSend) && (def.fields || def.danger || def.confirm);
    if (needsDialog) {
        values = await actionDialog(def, player);
        if (values === null) return;
    }
    if (player && !stillOnline(player)) {
        toast('That player is no longer online.', 'warning');
        return;
    }

    if (def.local) {
        runLocalAction(id, player);
        rememberRecent(id);
        return;
    }

    const sendId = on && def.offSend ? def.offSend : id;
    const payload = on && def.offSend ? {} : (def.payload ? def.payload(values, player) : {});
    if (player) payload.target = player.id;

    const result = await action(sendId, payload);
    rememberRecent(id);
    if (result?.ok !== false && def.closes) await nui('close');
    return result;
}

function runLocalAction(id, player) {
    if (id === 'copy.coords' && player?.coords) copyText(coordFormat(player.coords, 'vector4'), 'Coords copied.');
    if (id === 'copy.identifiers' && player) copyText(identifierText(player), 'Identifiers copied.');
    if (id === 'player.saveLocation' && player?.coords) {
        addFavorite(`${playerName(player)} #${player.id}`, player.coords);
        toast('Location saved to Dev Tools > Favorites.', 'success');
    }
    if (id === 'player.screenshot' && player) {
        state.remoteFeeds[player.id] = { ...(state.remoteFeeds[player.id] || {}), loading: true, error: null };
        nui('remoteFeed', { targets: [player.id] });
        setView('live');
    }
}

function identifierText(player) {
    return [
        ['Server ID', player.id], ['Name', player.name], ['Character', player.displayName], ['Citizen ID', player.citizenid],
        ['License', player.license], ['Discord', player.discord], ['Steam', player.steam], ['FiveM', player.fivem]
    ].filter(([, v]) => v != null && String(v) !== '').map(([k, v]) => `${k}: ${v}`).join('\n');
}

// ---------------------------------------------------------------------------
// Dialogs
// ---------------------------------------------------------------------------

function closeActiveDialog(value = null) {
    if (!activeDialog) return false;
    const dialog = activeDialog;
    activeDialog = null;
    window.removeEventListener('keydown', dialog.onKeyDown, true);
    closeSelectPicker();
    els.shell.inert = false;
    els.wheel.inert = false;
    dialog.backdrop.remove();
    if ((state.open || state.field) && dialog.trigger?.isConnected) dialog.trigger.focus({ preventScroll: true });
    dialog.resolve(value);
    return true;
}

function fieldMarkup(field) {
    const id = escapeHtml(field.id);
    const value = field.value ?? '';
    let input;

    if (field.type === 'textarea') {
        input = `<textarea data-field="${id}" rows="3" placeholder="${escapeHtml(field.placeholder || '')}">${escapeHtml(value)}</textarea>`;
    } else if (field.type === 'select') {
        input = `<select data-field="${id}" data-picker ${field.grades ? `data-grades="${escapeHtml(field.grades)}"` : ''}>${optionMarkup(field.options || [], value)}</select>`;
    } else if (field.type === 'segmented') {
        input = `<div class="segmented ${(field.options || []).length > 4 ? 'grid' : ''}" data-segmented="${id}">${(field.options || []).map((option) => `
            <button type="button" class="${String(option.value) === String(value) ? 'active' : ''}" data-seg-value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</button>
        `).join('')}</div><input type="hidden" data-field="${id}" value="${escapeHtml(value)}">`;
    } else {
        const listId = field.list ? `list-${id}-${Math.random().toString(36).slice(2, 7)}` : '';
        input = `<input data-field="${id}" type="${escapeHtml(field.type || 'text')}" value="${escapeHtml(value)}" placeholder="${escapeHtml(field.placeholder || '')}"
            ${field.min != null ? `min="${field.min}"` : ''} ${field.max != null ? `max="${field.max}"` : ''} ${field.maxlength ? `maxlength="${field.maxlength}"` : ''}
            ${listId ? `list="${listId}"` : ''} autocomplete="off" spellcheck="false">
            ${listId ? `<datalist id="${listId}">${field.list.map((o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('')}</datalist>` : ''}`;
    }

    const presets = field.presets ? `<div class="preset-row">${field.presets.map((preset) => `<button type="button" class="chip-btn" data-preset-for="${id}" data-preset="${escapeHtml(preset)}">${escapeHtml(preset)}</button>`).join('')}</div>` : '';
    return `<label class="field"><span>${escapeHtml(field.label)}${field.required ? ' <b>*</b>' : ''}</span>${input}${presets}</label>`;
}

// Shows the action's fields and/or confirmation in one step. Resolves to the values, or null if cancelled.
function actionDialog(def, player) {
    const fields = typeof def.fields === 'function' ? def.fields(player) : (def.fields || []);
    const confirmText = def.confirm || (def.danger && fields.length === 0 ? `${def.label}?` : '');
    return showForm({
        title: def.label,
        iconName: def.icon,
        player,
        message: confirmText,
        fields,
        danger: def.danger === true,
        submitText: def.label,
        typeToConfirm: def.typeToConfirm
    });
}

function showForm({ title, iconName = null, player = null, message = '', fields = [], danger = false, submitText = 'Confirm', typeToConfirm = '' }) {
    closeActiveDialog(null);

    return new Promise((resolve) => {
        const backdrop = document.createElement('div');
        backdrop.className = 'dialog-backdrop';
        backdrop.innerHTML = `
            <form class="dialog ${danger ? 'danger' : ''}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}" novalidate>
                <header>
                    ${iconName ? `<span class="dialog-icon">${icon(iconName)}</span>` : ''}
                    <div>
                        <h3>${escapeHtml(title)}</h3>
                        ${player ? `<p class="dialog-target">${playerAvatar(player, 'xs')}<span>#${player.id} ${escapeHtml(playerName(player))}</span></p>` : ''}
                    </div>
                </header>
                ${message ? `<p class="dialog-message">${escapeHtml(message)}</p>` : ''}
                ${fields.length ? `<div class="dialog-fields">${fields.map(fieldMarkup).join('')}</div>` : ''}
                ${typeToConfirm ? `<label class="field"><span>Type <b>${escapeHtml(typeToConfirm)}</b> to confirm</span><input data-confirm-word autocomplete="off"></label>` : ''}
                <p class="dialog-error" hidden></p>
                <footer>
                    <span class="muted">${fields.some((field) => field.type === 'textarea') ? 'Ctrl + Enter to submit · ' : ''}Esc to cancel</span>
                    <button type="button" class="btn ghost" data-dialog-cancel>Cancel</button>
                    <button type="submit" class="btn ${danger ? 'danger solid' : 'primary'}">${escapeHtml(submitText)}</button>
                </footer>
            </form>
        `;

        const form = backdrop.querySelector('form');
        const errorEl = backdrop.querySelector('.dialog-error');
        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return;
            if (activePicker) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            closeActiveDialog(null);
        };

        activeDialog = { backdrop, onKeyDown, resolve, player, trigger: document.activeElement };
        els.shell.inert = true;
        els.wheel.inert = true;
        backdrop.addEventListener('mousedown', (event) => {
            if (event.target === backdrop) closeActiveDialog(null);
        });
        backdrop.querySelector('[data-dialog-cancel]').addEventListener('click', () => closeActiveDialog(null));

        backdrop.addEventListener('click', (event) => {
            const seg = event.target.closest('[data-seg-value]');
            if (seg) {
                const group = seg.closest('[data-segmented]');
                group.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === seg));
                form.querySelector(`[data-field="${group.dataset.segmented}"]`).value = seg.dataset.segValue;
                return;
            }
            const preset = event.target.closest('[data-preset-for]');
            if (preset) {
                const input = form.querySelector(`[data-field="${preset.dataset.presetFor}"]`);
                if (!input) return;
                if (input.tagName === 'TEXTAREA' && input.value.trim() && !/^\d+$/.test(preset.dataset.preset)) {
                    input.value = `${input.value.trim()} - ${preset.dataset.preset}`;
                } else {
                    input.value = preset.dataset.preset;
                }
                input.focus();
            }
        });

        // Job/gang grade list follows the chosen job.
        form.addEventListener('change', (event) => {
            const select = event.target.closest('[data-grades]');
            if (!select) return;
            const gradeSelect = form.querySelector('[data-field="grade"]');
            if (gradeSelect) gradeSelect.innerHTML = optionMarkup(gradeOptions(config()[select.dataset.grades], select.value), 0);
        });

        form.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' && event.target.tagName === 'TEXTAREA' && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                form.requestSubmit();
            }
        });

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const values = {};
            let missing = null;
            form.querySelectorAll('[data-field]').forEach((input) => {
                const field = fields.find((f) => f.id === input.dataset.field);
                const raw = input.value;
                values[input.dataset.field] = field?.type === 'number' ? Number(raw) : String(raw).trim();
                if ((field?.required || field?.type === 'number') && String(raw).trim() === '' && !missing) missing = field;
            });
            if (missing) {
                errorEl.hidden = false;
                errorEl.textContent = `${missing.label} is required.`;
                form.querySelector(`[data-field="${missing.id}"]`)?.focus();
                return;
            }
            if (!form.reportValidity()) return;
            if (typeToConfirm) {
                const word = form.querySelector('[data-confirm-word]')?.value.trim();
                if (word !== typeToConfirm) {
                    errorEl.hidden = false;
                    errorEl.textContent = `Type ${typeToConfirm} to confirm.`;
                    return;
                }
            }
            closeActiveDialog(values);
        });

        window.addEventListener('keydown', onKeyDown, true);
        document.body.appendChild(backdrop);
        setTimeout(() => {
            const first = form.querySelector('textarea, input:not([type=hidden]), select');
            (first || form.querySelector(danger ? '[data-dialog-cancel]' : '[type=submit]')).focus();
        }, 0);
    });
}

async function confirmDialog(message, options = {}) {
    const result = await showForm({ title: options.title || 'Are you sure?', message, danger: options.danger === true, submitText: options.confirmText || 'Confirm' });
    return result !== null;
}

async function promptDialog(options = {}) {
    const result = await showForm({
        title: options.title || 'Input',
        message: options.message || '',
        fields: [{ id: 'value', label: options.label || 'Text', type: 'textarea', value: options.defaultValue || '', placeholder: options.placeholder || '', required: true }],
        submitText: options.confirmText || 'Save'
    });
    return result ? result.value : null;
}

// Searchable dropdown for long <select> lists.
function closeSelectPicker() {
    if (!activePicker) return false;
    document.removeEventListener('pointerdown', activePicker.onPointerDown, true);
    activePicker.overlay.remove();
    activePicker = null;
    return true;
}

function openSelectPicker(select) {
    if (!select || select.disabled) return;
    closeSelectPicker();

    const options = Array.from(select.options);
    const overlay = document.createElement('div');
    overlay.className = 'select-picker';
    overlay.innerHTML = `<div class="search-box">${icon('search')}<input type="search" placeholder="Search"></div><div class="picker-list"></div>`;
    const search = overlay.querySelector('input');
    const list = overlay.querySelector('.picker-list');
    let cursor = 0;
    let visible = options;

    const choose = (value) => {
        select.value = value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        closeSelectPicker();
        select.focus();
    };
    const draw = () => {
        const query = search.value.trim().toLowerCase();
        visible = options.filter((o) => !query || o.textContent.toLowerCase().includes(query) || o.value.toLowerCase().includes(query));
        cursor = Math.min(cursor, Math.max(0, visible.length - 1));
        list.innerHTML = visible.map((o, i) => `
            <button type="button" class="${o.value === select.value ? 'current' : ''} ${i === cursor ? 'cursor' : ''}" data-picker-value="${escapeHtml(o.value)}">
                <span>${escapeHtml(o.textContent)}</span><small>${escapeHtml(o.value)}</small>
            </button>`).join('') || '<div class="empty small">No matches</div>';
        list.querySelector('.cursor')?.scrollIntoView({ block: 'nearest' });
    };

    overlay.addEventListener('click', (event) => {
        const option = event.target.closest('[data-picker-value]');
        if (option) choose(option.dataset.pickerValue);
    });
    search.addEventListener('input', () => { cursor = 0; draw(); });
    search.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeSelectPicker();
            select.focus();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            cursor = Math.max(0, Math.min(visible.length - 1, cursor + (event.key === 'ArrowDown' ? 1 : -1)));
            draw();
        } else if (event.key === 'Enter') {
            event.preventDefault();
            if (visible[cursor]) choose(visible[cursor].value);
        }
    });

    document.body.appendChild(overlay);
    const rect = select.getBoundingClientRect();
    const width = Math.max(rect.width, 240);
    const below = window.innerHeight - rect.bottom - 12;
    const openUp = below < 240 && rect.top > below;
    const height = Math.max(150, Math.min(300, (openUp ? rect.top : below) - 60));
    overlay.style.left = `${Math.max(10, Math.min(rect.left, window.innerWidth - width - 10))}px`;
    overlay.style.top = `${openUp ? Math.max(10, rect.top - height - 58) : rect.bottom + 4}px`;
    overlay.style.width = `${width}px`;
    list.style.maxHeight = `${height}px`;
    cursor = Math.max(0, options.findIndex((o) => o.value === select.value));
    draw();

    const picker = {
        overlay,
        onPointerDown: (event) => {
            if (!overlay.contains(event.target) && event.target !== select) closeSelectPicker();
        }
    };
    activePicker = picker;
    setTimeout(() => {
        if (activePicker !== picker) return;
        document.addEventListener('pointerdown', picker.onPointerDown, true);
        search.focus();
    }, 0);
}

// ---------------------------------------------------------------------------
// Command palette (Ctrl+K)
// ---------------------------------------------------------------------------

function matchingPlayers(query) {
    const text = query.trim().toLowerCase();
    if (!text) return players();
    if (/^#?\d+$/.test(text)) {
        const id = text.replace('#', '');
        const exact = playerById(id);
        if (exact || text.startsWith('#')) return exact ? [exact] : [];
        if (id.length < 6) return players().filter((player) => String(player.id).startsWith(id));
    }
    const words = text.split(/\s+/);
    return players().filter((player) => {
        const info = [`#${player.id}`, player.name, player.displayName, player.citizenid, player.license, player.discord, player.job?.label, player.gang?.label].join(' ').toLowerCase();
        return words.every((word) => info.includes(word));
    });
}

function playerEntries(query, pick) {
    return matchingPlayers(query).filter((player) => !pick?.action || !selfBlocked(pick.action, player)).map((player) => ({
        kind: 'player', key: `p${player.id}`, player,
        label: `#${player.id} ${playerName(player)}${Number(player.id) === selfId() ? ' (you)' : ''}`,
        hint: [player.name !== player.displayName ? player.name : '', player.job?.label, isDown(player) ? 'Down' : ''].filter(Boolean).join(' · '),
        iconHtml: playerAvatar(player, 'xs'),
        run: () => pick ? pick.onSelect(player) : openProfile(player.id)
    }));
}

function pickPlayer(purpose) {
    const choices = {
        profile: { title: 'Open a player profile', onSelect: (player) => openProfile(player.id) },
        moderation: { title: 'Choose a player to moderate', onSelect: (player) => openProfile(player.id, 'moderation') },
        staff: { title: 'Choose a player for staff tags', onSelect: (player) => selectPlayer(player.id) },
        recipient: {
            title: 'Choose a recipient',
            onSelect: (player) => {
                state.form.recipient = Number(player.id) === selfId() ? 'self' : 'target';
                selectPlayer(player.id);
            }
        }
    };
    openPalette('', choices[purpose]);
}

function pickForAction(def) {
    openPalette('', {
        action: def,
        title: `${def.label} · Choose a player`,
        onSelect: (player) => runAction(def.id, { targetId: player.id })
    });
}

function paletteEntries(query, explicitId) {
    const explicit = explicitId != null ? playerById(explicitId) : null;
    if (explicitId != null && !explicit) return [];
    const q = (explicit ? query.replace(/\s+#?\d+$/, '') : query).trim().toLowerCase();
    const target = explicit || (state.bulk.on ? null : selectedPlayer());
    const entries = explicit ? [] : playerEntries(q);
    const words = q.split(/\s+/);
    const matches = (text) => words.every((word) => text.toLowerCase().includes(word));

    PAGES.filter((page) => !explicit && can(page.perm)).forEach((page) => {
        if (matches(`${page.label} page ${page.hint}`)) {
            entries.push({ kind: 'page', key: `v${page.id}`, label: `Go to ${page.label}`, hint: page.hint, iconHtml: icon(page.icon), run: () => setView(page.id) });
        }
    });

    Object.values(ACTIONS).filter(actionAllowed).forEach((def) => {
        const player = def.target ? target : null;
        if (explicit && !def.target) return;
        if (selfBlocked(def, player)) return;
        const on = actionIsOn(def, player);
        const label = on && def.onLabel ? def.onLabel : def.label;
        if (!matches(`${label} ${def.label} ${def.keywords || ''} ${def.cat}`)) return;
        const lower = label.toLowerCase();
        entries.push({
            kind: 'action', key: `a${def.id}`, label, danger: def.danger,
            score: !q || lower === q ? 0 : lower.startsWith(q) ? 1 : lower.split(/\s+/).some((w) => w.startsWith(q)) ? 2 : 3,
            hint: def.target ? (player ? `#${player.id} ${playerName(player)}` : 'Choose player…') :
                (def.isOn ? (on ? 'Currently on' : 'Currently off') : def.cat === 'server' ? 'Entire server' :
                    ['player.reviveRadius', 'self.clearArea', 'self.door', 'self.lockpick'].includes(def.id) ? 'Nearby' : 'For me'),
            player,
            iconHtml: icon(on && def.onIcon ? def.onIcon : def.icon),
            run: () => def.target && !player ? pickForAction(def) : runAction(def.id, { targetId: player?.id })
        });
    });

    // With no query: recent actions first, then pages, then players.
    if (!q) {
        const recent = state.recentActions.map((id) => entries.find((e) => e.key === `a${id}`)).filter(Boolean).map((e) => ({ ...e, recent: true }));
        const pages = entries.filter((e) => e.kind === 'page');
        const people = entries.filter((e) => e.kind === 'player').slice(0, 6);
        return [...recent, ...pages, ...people];
    }

    const exactPage = PAGES.find((page) => page.label.toLowerCase() === q && can(page.perm));
    const rank = { player: /^#?\d+$/.test(q) ? 0 : 2, action: 1, page: 3 };
    const priority = (entry) => exactPage && entry.key === `v${exactPage.id}` ? 0 : rank[entry.kind];
    return entries.sort((a, b) => priority(a) - priority(b) || (a.score ?? 0) - (b.score ?? 0)).slice(0, 40);
}

function openPalette(initial = '', pick = null) {
    setQuickMenu(false);
    if (palette || activeDialog) return;
    const overlay = document.createElement('div');
    const prompt = pick ? 'Search by name, ID, citizen ID or job' : 'Search players, actions or pages';
    overlay.className = 'palette-backdrop';
    overlay.innerHTML = `
        <div class="palette" role="dialog" aria-modal="true" aria-label="${escapeHtml(pick?.title || prompt)}">
            <div class="palette-search">${icon('search')}<input type="text" aria-label="${prompt}" placeholder="${prompt}" autocomplete="off" spellcheck="false"><button class="btn ghost xs" title="Close search" data-palette-close>Esc</button></div>
            <div class="palette-target"></div>
            <div class="palette-list"></div>
            <footer><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> select</span>${pick || state.bulk.on ? '' : '<span><kbd>Tab</kbd> select first player</span>'}</footer>
        </div>`;
    const input = overlay.querySelector('input');
    const list = overlay.querySelector('.palette-list');
    const targetLine = overlay.querySelector('.palette-target');
    overlay.querySelector('[data-palette-close]').addEventListener('click', closePalette);
    palette = { overlay, input, cursor: 0, entries: [], trigger: document.activeElement };
    els.shell.inert = true;

    const draw = () => {
        const query = input.value.trim();
        const explicitId = pick ? null : query.match(/\S\s+#?(\d+)$/)?.[1];
        const target = explicitId != null ? playerById(explicitId) : (state.bulk.on ? null : selectedPlayer());
        targetLine.innerHTML = pick ? `<b>${escapeHtml(pick.title)}</b>`
            : target ? `${explicitId != null ? 'One-time action for' : 'Selected player'} <b>#${target.id} ${escapeHtml(playerName(target))}</b>`
            : explicitId != null ? `Player #${explicitId} is offline.`
            : state.bulk.on ? 'Search actions apply to one player at a time. Your group is unchanged.'
            : 'Search for an action first, then choose a player. You can also type “heal 12”.';
        palette.entries = pick ? playerEntries(query, pick) : paletteEntries(query, explicitId);
        palette.cursor = Math.min(palette.cursor, Math.max(0, palette.entries.length - 1));
        let lastGroup = '';
        list.innerHTML = palette.entries.map((entry, index) => {
            const group = entry.recent ? 'Recent' : { player: 'Players', action: 'Actions', page: 'Pages' }[entry.kind];
            const heading = group !== lastGroup ? `<h4>${group}</h4>` : '';
            lastGroup = group;
            return `${heading}<button class="palette-item ${index === palette.cursor ? 'cursor' : ''} ${entry.danger ? 'danger' : ''}" data-palette-index="${index}">
                <span class="palette-icon">${entry.iconHtml}</span><span class="palette-label">${escapeHtml(entry.label)}</span><small>${escapeHtml(entry.hint || '')}</small>
            </button>`;
        }).join('') || empty(pick ? 'No matching players. Try a name or server ID.' : 'No matches. Try a player ID, “revive” or “weather”.', 'search');
        list.querySelector('.cursor')?.scrollIntoView({ block: 'nearest' });
    };

    const runEntry = (entry) => {
        if (!entry) return;
        if (entry.player && !stillOnline(entry.player)) {
            draw();
            return toast('That player is no longer online.', 'warning');
        }
        closePalette();
        entry.run();
    };

    input.addEventListener('input', () => { palette.cursor = 0; draw(); });
    input.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            palette.cursor = Math.max(0, Math.min(palette.entries.length - 1, palette.cursor + (event.key === 'ArrowDown' ? 1 : -1)));
            draw();
        } else if (event.key === 'Enter') {
            event.preventDefault();
            runEntry(palette.entries[palette.cursor]);
        } else if (event.key === 'Tab') {
            event.preventDefault();
            const first = palette.entries.find((e) => e.kind === 'player');
            if (!pick && !state.bulk.on && first && stillOnline(first.player)) {
                selectPlayer(first.player.id);
                input.value = '';
                palette.cursor = 0;
                draw();
            }
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closePalette();
        }
    });
    list.addEventListener('mousemove', (event) => {
        const item = event.target.closest('[data-palette-index]');
        if (item && Number(item.dataset.paletteIndex) !== palette.cursor) {
            palette.cursor = Number(item.dataset.paletteIndex);
            list.querySelectorAll('.palette-item').forEach((el) => el.classList.toggle('cursor', Number(el.dataset.paletteIndex) === palette.cursor));
        }
    });
    list.addEventListener('click', (event) => {
        const item = event.target.closest('[data-palette-index]');
        if (item) runEntry(palette.entries[Number(item.dataset.paletteIndex)]);
    });
    overlay.addEventListener('mousedown', (event) => {
        if (event.target === overlay) closePalette();
    });

    els.app.appendChild(overlay);
    input.value = initial;
    draw();
    input.focus();
}

function closePalette() {
    if (!palette) return false;
    const trigger = palette.trigger;
    palette.overlay.remove();
    palette = null;
    els.shell.inert = false;
    if (state.open && trigger?.isConnected) trigger.focus({ preventScroll: true });
    return true;
}

// ---------------------------------------------------------------------------
// Toasts, notifications, announcements
// ---------------------------------------------------------------------------

function playNotificationSound() {
    try {
        if (!notificationAudio) {
            notificationAudio = new Audio('assets/notification.mp3');
            notificationAudio.volume = 0.5;
        }
        notificationAudio.currentTime = 0;
        notificationAudio.play().catch(() => {});
    } catch (_) {
        // Sound is optional.
    }
}

function toast(message, type = 'inform', title = null, options = {}) {
    const safeType = ['success', 'error', 'warning', 'inform'].includes(type) ? type : 'inform';
    const entry = {
        title: title || { success: 'Done', error: 'Failed', warning: 'Heads up', inform: 'Notice' }[safeType],
        message: String(message || 'Action complete.'),
        type: safeType,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    state.notifications.unshift(entry);
    state.notifications = state.notifications.slice(0, 40);
    if (!state.notificationOpen) state.unread += 1;
    renderNotificationCenter();
    if (options.sound !== false && safeType !== 'success') playNotificationSound();

    const el = document.createElement('div');
    el.className = `toast ${safeType}`;
    el.innerHTML = `<i></i><div><strong>${escapeHtml(entry.title)}</strong><span>${escapeHtml(entry.message)}</span></div>`;
    if (state.open) els.toasts.replaceChildren(el);
    else els.toasts.appendChild(el);
    setTimeout(() => el.classList.add('leaving'), safeType === 'error' || safeType === 'warning' ? 6000 : 3600);
    setTimeout(() => el.remove(), safeType === 'error' || safeType === 'warning' ? 6400 : 4000);
}

function renderNotificationCenter() {
    if (!els.notificationCenter) return;
    els.notificationCenter.hidden = !state.notificationOpen;
    els.notificationBtn?.setAttribute('aria-expanded', state.notificationOpen ? 'true' : 'false');
    if (els.notificationCount) {
        els.notificationCount.hidden = state.unread === 0;
        els.notificationCount.textContent = String(Math.min(99, state.unread));
    }
    if (!state.notificationOpen) return;
    els.notificationCenter.innerHTML = `
        <header><strong>Notifications</strong><button class="btn ghost xs" data-clear-notifications>Clear</button></header>
        <div class="notification-list">
            ${state.notifications.map((item) => `
                <article class="notification ${escapeHtml(item.type)}">
                    <div><strong>${escapeHtml(item.title)}</strong><time>${escapeHtml(item.time)}</time></div>
                    <p>${escapeHtml(item.message)}</p>
                </article>`).join('') || empty('Nothing yet', 'bell')}
        </div>`;
}

function showAnnouncement(payload = {}) {
    const message = String(payload.message || '').trim();
    if (!message || !els.announcementHost) return;
    playNotificationSound();
    clearTimeout(announcementTimer);
    els.announcementHost.innerHTML = `
        <section class="announcement ${escapeHtml(payload.tone || '')}">
            <small>${escapeHtml(payload.label || 'Server Announcement')}</small>
            ${payload.actor ? `<strong>${escapeHtml(payload.actor)}</strong>` : ''}
            <p>${escapeHtml(message)}</p>
        </section>`;
    announcementTimer = setTimeout(() => { els.announcementHost.innerHTML = ''; }, 8500);
}

function copyText(value, message = 'Copied.') {
    const text = String(value || '');
    const fallback = () => {
        const input = document.createElement('textarea');
        input.value = text;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        toast(message, 'success');
    };
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(() => toast(message, 'success')).catch(fallback);
        return;
    }
    fallback();
}

// ---------------------------------------------------------------------------
// Coordinate favorites
// ---------------------------------------------------------------------------

function addFavorite(name, coords) {
    state.coordFavorites.unshift({
        name: String(name || `Location ${state.coordFavorites.length + 1}`).slice(0, 48),
        coords: { x: Number(coords.x) || 0, y: Number(coords.y) || 0, z: Number(coords.z) || 0, h: Number(coords.h) || 0 },
        savedAt: Date.now()
    });
    state.coordFavorites = state.coordFavorites.slice(0, 40);
    store(STORAGE_FAVORITES, state.coordFavorites);
}

// ---------------------------------------------------------------------------
// Navigation and selection
// ---------------------------------------------------------------------------

function setView(view) {
    setMorePages(false);
    setQuickMenu(false);
    const resolved = LEGACY_VIEWS[view] || view;
    const page = PAGES.find((p) => p.id === resolved);
    if (!page || !can(page.perm)) return;
    if (view === 'vehicles') state.spawnerTab = 'vehicles';
    if (view === 'console') state.toolsTab = 'console';
    if (view === 'coords') state.toolsTab = 'coords';
    if (resolved !== 'players' && state.bulk.on) state.bulk = { on: false, ids: [] };
    state.view = resolved;
    store(STORAGE_VIEW, resolved);
    render();
    els.content.scrollTop = 0;
}

function stillOnline(player) {
    const current = playerById(player.id);
    if (player.license && current?.license !== player.license) return false;
    return !!current && (player.citizenid ? player.citizenid === current.citizenid : player.name === current.name);
}

function selectPlayer(id, rerender = true) {
    const changed = Number(id) !== Number(state.selectedId);
    state.selectedId = id == null ? null : Number(id);
    if (changed) {
        state.profileTab = 'quick';
        state.actionSearch = '';
        state.actionGroup = 'all';
        for (const key of ['noteText', 'modReason', 'modAction', 'banDuration', 'jailMinutes', 'moneyAccount', 'moneyAmount', 'profileItem', 'profileAmount', 'profileWeapon', 'profileAmmo']) {
            delete state.form[key];
        }
    }
    if (rerender) render({ preserveScroll: true, resetProfile: changed });
}

function openProfile(id, tab = 'quick') {
    if (!playerById(id)) return toast('That player is no longer online.', 'warning');
    selectPlayer(id, false);
    state.profileTab = tab;
    if (!filteredPlayers().some((player) => Number(player.id) === Number(id))) {
        state.playerFilter = 'all';
        state.playerSearch = '';
    }
    state.bulk = { on: false, ids: [] };
    if (state.view === 'players') render({ preserveScroll: true, resetProfile: true });
    else setView('players');
    els.content.querySelector(`.player-list [data-select="${Number(id)}"]`)?.scrollIntoView({ block: 'nearest' });
}

function syncSelectedPlayer() {
    if (state.selectedId != null && !selectedPlayer()) selectPlayer(null, false);
}

// ---------------------------------------------------------------------------
// Render: chrome
// ---------------------------------------------------------------------------

function renderNav() {
    const current = state.view === 'spawner' && state.spawnerTab === 'vehicles' && can('vehicles') ? 'vehicles' : state.view;
    const tabs = [['players', 'Players'], ['self', 'Self'], ['vehicles', 'Vehicles'], ['world', 'Server'], ['logs', 'Logs']];
    const primary = tabs.filter(([id]) => id === 'vehicles' ? can('vehicles') : can(PAGES.find((p) => p.id === id).perm));
    const extra = PAGES.filter((page) => can(page.perm) && !tabs.some(([id]) => id === page.id));
    const pageLink = (id, label, iconName = '') =>
        `<button data-view="${id}" class="nav-item" ${current === id ? 'aria-current="page"' : ''}>${iconName && icon(iconName)}${escapeHtml(label)}</button>`;
    const more = extra.find((page) => page.id === current);
    const markup = primary.map(([id, label]) => pageLink(id, label)).join('') + `
        <div class="more-pages">
            <button id="moreBtn" aria-controls="moreList" aria-expanded="false" class="nav-item ${more ? 'active' : ''}">${escapeHtml(more?.label || 'More')}${icon('chevron')}</button>
            <div id="moreList" hidden>${extra.map((page) => pageLink(page.id, page.label, page.icon)).join('')}</div>
        </div>`;
    if (els.navMarkup !== markup) {
        els.nav.innerHTML = markup;
        els.navMarkup = markup;
    }
}

function setMorePages(open) {
    const list = document.getElementById('moreList');
    if (!list) return;
    list.hidden = !open;
    document.getElementById('moreBtn').setAttribute('aria-expanded', String(open));
}

function renderSelfTools() {
    const self = state.snapshot.self || {};
    const toggles = ['self.noclip', 'self.godmode', 'self.invisible', 'self.superJump', 'self.fastRun', 'self.deleteGun'];
    const switches = toggles.map(modeSwitch).join('');
    const quick = actionButtons(['player.heal', 'player.feed', 'player.revive', 'player.clothing'], { targetId: self.id });
    const tools = actionButtons(['self.waypoint', 'player.teleportCoords', 'self.door', 'self.lockpick', 'self.clearArea', 'player.reviveRadius', 'self.blips', 'self.pedBlips']);
    return `<div class="self-tools">
        ${switches ? panel('My modes', switches, { iconName: 'shield' }) : ''}
        <div>
            ${quick ? panel(self.name + ' #' + Number(self.id), `<div class="row">${quick}</div>`, { iconName: 'user' }) : ''}
            ${tools ? panel('Tools', `<div class="row">${tools}</div>`, { iconName: 'pin' }) : ''}
            <button class="btn" data-view="coords">${icon('pin')}Coordinate finder</button>
        </div>
    </div>`;
}

function renderLogs() {
    const search = fval('logSearch').trim().toLowerCase();
    const logs = (state.snapshot.actionLogs || []).filter((entry) =>
        !search || [entry.action, entry.actor, entry.target, entry.detail].join(' ').toLowerCase().includes(search));
    return panel('Admin actions', `
        <div class="search-box">${icon('search')}<input type="search" aria-label="Search admin actions" data-model="logSearch"
            placeholder="Search action, staff member or player" value="${escapeHtml(fval('logSearch'))}"></div>
        <div>${logs.map(logRow).join('') || empty('No matching actions.', 'history')}</div>`, {
        iconName: 'history',
        right: `<div class="row"><button class="btn sm" data-view="comms">Chat logs</button>
            ${can('console') ? '<button class="btn sm" data-view="console">Console</button>' : ''}</div>`
    });
}

function modeSwitch(id) {
    const def = ACTIONS[id];
    if (!actionAllowed(def)) return '';
    const on = actionIsOn(def);
    return `<button class="switch-row ${on ? 'on' : ''}" role="switch" aria-checked="${on}" data-run="${id}">${icon(def.icon)}<span>${escapeHtml(def.label)}</span><i></i></button>`;
}

function renderSelfCard() {
    const duty = state.snapshot?.self?.duty === true;
    els.dutyStatus.hidden = !can('staff');
    els.dutyStatus.setAttribute('aria-checked', String(duty));
    els.dutyStatus.innerHTML = `<i>${duty ? icon('check') : ''}</i>${duty ? 'On duty' : 'Off duty'}`;
    renderQuickTools();
}

function toolAllowed(id) {
    return TOOL_IDS.has(id) && actionAllowed(ACTIONS[id]) && (!ACTIONS[id].target || selfId() != null);
}

function toolButton(id, pinned = false) {
    return actionButton(id, {
        variant: 'tool',
        label: (pinned && PIN_LABELS[id]) || TOOL_LABELS[id],
        targetId: ACTIONS[id].target ? selfId() : null
    });
}

let pinnedMarkup = '';
let quickMenuMarkup = '';

function setQuickMenu(open) {
    if (els.quickMenu.hidden === !open) return;
    els.quickBtn.setAttribute('aria-expanded', String(open));
    els.quickMenu.hidden = !open;
    if (open) {
        setMorePages(false);
        renderQuickTools();
    } else {
        quickMenuMarkup = '';
        els.quickMenu.replaceChildren();
    }
}

function changeToolPin(id) {
    let pins = state.toolPins.filter(toolAllowed);
    if (id === 'reset') {
        pins = DEFAULT_PINS;
    } else if (!toolAllowed(id)) {
        return;
    } else if (pins.includes(id)) {
        pins = pins.filter((key) => key !== id);
    } else if (pins.length < PIN_LIMIT) {
        pins.push(id);
    } else {
        toast('Unstar one tool to make room for another.', 'warning');
        return;
    }
    state.toolPins = pins;
    store(STORAGE_PINS, pins);
    renderQuickTools();
}

function renderQuickTools() {
    const pins = state.toolPins.filter(toolAllowed);
    els.quickStrip.hidden = ![...TOOL_IDS].some(toolAllowed);
    const bar = pins.map((id) => toolButton(id, true)).join('');
    if (bar !== pinnedMarkup) {
        pinnedMarkup = bar;
        els.pinnedModes.innerHTML = bar;
    }
    if (els.quickStrip.hidden) setQuickMenu(false);
    if (els.quickMenu.hidden) return;

    const groups = TOOL_GROUPS.map(([name, ids]) => {
        const rows = ids.filter(toolAllowed).map((id) => {
            const pinned = pins.includes(id);
            const title = (pinned ? 'Unpin ' : 'Pin ') + (TOOL_LABELS[id] || ACTIONS[id].label);
            return `<div class="tool-row">${toolButton(id)}
                <button data-pin-tool="${id}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}" aria-pressed="${pinned}">${icon('star')}</button>
            </div>`;
        }).join('');
        return rows ? `<div class="tool-column"><h3>${name}</h3>${rows}</div>` : '';
    }).join('');
    const recent = state.recentActions.filter((id) => toolAllowed(id) && !ACTIONS[id].target).slice(0, 4);
    const menu = `
        <div class="tool-settings">
            <b>${pins.length} / ${PIN_LIMIT} pinned</b>
            <span>${pins.length === PIN_LIMIT ? 'Unstar a tool to make room for another.' : 'Star a tool to keep it on the bar.'}</span>
            <button data-pin-tool="reset">Restore defaults</button>
        </div>
        <div class="tool-columns">${groups}</div>
        ${recent.length ? `<div class="tool-recent"><h3>Recent</h3>${recent.map((id) => toolButton(id)).join('')}</div>` : ''}`;
    if (menu === quickMenuMarkup) return;
    quickMenuMarkup = menu;
    const focus = els.quickMenu.contains(document.activeElement) && document.activeElement.dataset;
    const scroll = els.quickMenu.scrollTop;
    els.quickMenu.innerHTML = menu;
    els.quickMenu.scrollTop = scroll;
    if (focus?.pinTool) els.quickMenu.querySelector(`[data-pin-tool="${focus.pinTool}"]`)?.focus({ preventScroll: true });
    if (focus?.run) els.quickMenu.querySelector(`[data-run="${focus.run}"]`)?.focus({ preventScroll: true });
}

function renderChrome() {
    const server = state.snapshot?.server || {};
    els.brandTitle.textContent = config().title || 'sxAdmin';
    els.serverLine.textContent = `${server.players ?? players().length}/${server.maxPlayers ?? '-'} online`;
    els.serverLine.title = `Server uptime: ${server.uptime || '-'}`;
    els.announceBtn.hidden = !can('server');
    els.shell.dataset.page = state.view;
    els.shortcuts.innerHTML = `${state.view === 'players' ? '<b>/</b> Search <b>↑ ↓</b> Select player' : ''}<b>Ctrl K</b> Actions <b>Esc</b> Close`;
    if (state.bulk.on && state.view === 'players') {
        const count = bulkSelected().length;
        els.targetPill.innerHTML = `<button class="target-main" data-bulk-mode title="Exit multiple selection">
            ${icon('users')}${count} selected${icon('x')}
        </button>`;
        return;
    }
    const target = selectedPlayer();
    els.targetPill.innerHTML = target
        ? `<button class="target-main" data-profile="${target.id}" title="Open player">${icon('user')}<b>#${target.id} ${escapeHtml(playerName(target))}</b></button>
           <button class="target-clear" data-clear-target title="Clear selection" aria-label="Clear selected player">${icon('x')}</button>`
        : `<button class="target-main" data-pick-player="profile">${icon('user')}Find player</button>`;
}

// ---------------------------------------------------------------------------
// Render: shared pieces
// ---------------------------------------------------------------------------

function panel(title, body, options = {}) {
    return `<section class="panel ${options.className || ''}">
        ${title ? `<header class="panel-head"><h3>${options.iconName ? icon(options.iconName) : ''}${escapeHtml(title)}</h3>${options.right || ''}</header>` : ''}
        <div class="panel-body">${body}</div>
    </section>`;
}

function meter(label, value, tone = '') {
    const amount = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    return `<div class="meter ${tone}"><label><span>${escapeHtml(label)}</span><b>${amount}</b></label><div class="bar"><i style="width:${amount}%"></i></div></div>`;
}

function logRow(log) {
    return `<div class="log-row"><strong>${escapeHtml(log.action)}</strong><span>${escapeHtml(log.actor)} → ${escapeHtml(log.target)}${log.detail ? ` · ${escapeHtml(log.detail)}` : ''}</span><time title="${escapeHtml(formatTime(log.time))}">${escapeHtml(timeAgo(log.time))}</time></div>`;
}

function playerStatusChips(player) {
    const chips = [];
    if (player.metadata?.isdead) chips.push(chip('Dead', 'red'));
    else if (player.metadata?.inlaststand) chips.push(chip('Down', 'red'));
    if (player.frozen) chips.push(chip('Frozen', 'cyan'));
    if (Number(player.metadata?.jail) > 0) chips.push(chip(`Jailed ${player.metadata.jail}m`, 'amber'));
    if (player.voiceMuted) chips.push(chip('Voice muted', 'amber'));
    if (player.chatMuted) chips.push(chip('Chat muted', 'amber'));
    if (player.duty) chips.push(chip('Staff on duty', 'mint'));
    if (Number(player.bucket) !== 0) chips.push(chip(`Bucket ${player.bucket}`, 'violet'));
    return chips.join('');
}

function playerRow(player, options = {}) {
    const self = Number(player.id) === selfId();
    const distance = options.distance != null ? `<small class="dist">${formatDistance(options.distance)}</small>` : '';
    const pick = options.bulk ? `data-bulk-pick="${player.id}"` : `data-select="${player.id}"`;
    const status = isDown(player) ? chip('Down', 'red') :
        player.frozen ? chip('Frozen', 'cyan') :
        Number(player.metadata?.jail) > 0 ? chip('Jailed', 'amber') :
        playerTags(player).slice(0, 1).map(staffTagMarkup).join('') || (player.duty ? chip('On duty', 'mint') : '');
    const bulkState = options.bulk ? `aria-pressed="${!!options.checked}" ${state.bulk.running ? 'disabled' : ''}` : '';
    return `<button class="player-row ${!options.bulk && Number(player.id) === Number(state.selectedId) ? 'active' : ''} ${isDown(player) ? 'down' : ''} ${options.checked ? 'picked' : ''}" ${pick} ${bulkState}>
        ${options.bulk ? `<span class="bulk-check ${options.checked ? 'on' : ''}">${options.checked ? icon('check') : ''}</span>` : ''}
        ${playerAvatar(player, 'sm')}
        <span class="player-row-main">
            <strong>${escapeHtml(playerName(player))}${self ? ' <em>(you)</em>' : ''}</strong>
            <small>#${player.id} · ${escapeHtml(player.job?.label || 'No job')}</small>
        </span>
        ${status}
        ${distance}
    </button>`;
}

// ---------------------------------------------------------------------------
// Page: Dashboard
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Live pulse: rolling online and staff counts, one sample per snapshot
// ---------------------------------------------------------------------------

const PULSE_SAMPLES = 90; // about three minutes at the snapshot rate

function recordPulse() {
    const list = players();
    state.pulse.push({ online: list.length, staff: list.filter((p) => p.duty).length });
    if (state.pulse.length > PULSE_SAMPLES) state.pulse.splice(0, state.pulse.length - PULSE_SAMPLES);
}

function sparkline(series, tone = 'accent') {
    if (series.length < 2) return '<span class="spark-empty"></span>';
    const width = 100;
    const height = 26;
    const max = Math.max(1, ...series);
    const step = width / (series.length - 1);
    const points = series.map((value, i) => `${(i * step).toFixed(2)},${(height - 2 - (value / max) * (height - 6)).toFixed(2)}`).join(' ');
    return `<svg class="spark spark-${tone}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,${height} ${points} ${width},${height}"/>
        <polyline points="${points}"/>
    </svg>`;
}

// ---------------------------------------------------------------------------
// Bulk actions: tick several players in the list, then run one action on all of them
// ---------------------------------------------------------------------------

const BULK_ACTIONS = ['player.heal', 'player.feed', 'player.revive'];

function bulkSelected() {
    return state.bulk.ids.filter((id) => playerById(id));
}

function toggleBulkPick(id) {
    const key = Number(id);
    state.bulk.ids = state.bulk.ids.includes(key) ? state.bulk.ids.filter((x) => x !== key) : [...state.bulk.ids, key];
}

async function runBulk(actionId) {
    const def = ACTIONS[actionId];
    const bulk = state.bulk;
    const targets = bulkSelected().map(playerById);
    if (!bulk.on || bulk.running || !def || !actionAllowed(def) || !targets.length) return;
    bulk.running = def.label;
    bulk.sent = 0;
    render({ preserveScroll: true });
    for (const player of targets) {
        if (!state.open || state.bulk !== bulk || !bulk.on || !actionAllowed(def)) break;
        if (!stillOnline(player) || selfBlocked(def, player)) continue;
        const result = await action(actionId, { target: player.id });
        if (result?.ok !== false) bulk.sent++;
        if (state.bulk !== bulk || !bulk.on) break;
        const progress = els.content.querySelector('[data-bulk-progress]');
        if (progress) progress.textContent = bulk.sent;
        // Leave room for the server's action cooldown between requests.
        if (player !== targets[targets.length - 1]) await new Promise((resolve) => setTimeout(resolve, 800));
    }
    if (!state.open || state.bulk !== bulk) return;
    bulk.running = null;
    if (bulk.sent) rememberRecent(actionId);
    toast(`${def.label} requested for ${bulk.sent} of ${targets.length} players.`);
    render({ preserveScroll: true });
}

function renderBulkSelection() {
    const selected = bulkSelected().map(playerById);
    const buttons = BULK_ACTIONS.filter((id) => actionAllowed(ACTIONS[id]))
        .map((id) => `<button class="btn" data-bulk-run="${id}" ${selected.length ? '' : 'disabled'}>${icon(ACTIONS[id].icon)}${escapeHtml(ACTIONS[id].label)}</button>`)
        .join('');
    return panel(`${selected.length} selected`, `
        ${state.bulk.running
            ? `<p role="status">${escapeHtml(state.bulk.running)} · <span data-bulk-progress>${state.bulk.sent}</span> requests sent</p>`
            : `<div class="row">${buttons}</div>`}
        ${selected.length ? `<div class="bulk-review">${selected.map((player) => playerRow(player, { bulk: true, checked: true })).join('')}</div>`
            : empty('Select players on the left. The action will apply to everyone listed here.', 'users')}`, {
        iconName: 'users',
        right: state.bulk.running ? '<button class="btn ghost sm" data-bulk-mode>Stop</button>' : `<div class="row">
            <button class="btn ghost sm" data-bulk-all>Select all shown</button>
            <button class="btn ghost sm" data-bulk-clear>Clear</button></div>`
    });
}

// ---------------------------------------------------------------------------
// F11 shares the same action registry and server checks as F10.
let fieldSession = null;

function fieldTargetChanged(id, showPlayer = true) {
    if (!fieldSession) return;
    fieldSession.targetId = id;
    if (!fieldSession.limited) nui('fieldTarget', { id: showPlayer ? id : null });
}

function clearField() {
    if (!state.field) return;
    closeActiveDialog(null);
    closeSelectPicker();
    fieldSession = null;
    state.field = false;
    document.body.classList.remove('field-open');
    fieldControls.close();
    renderSpectateOverlay();
}

function hidePanel() {
    state.open = false;
    state.notificationOpen = false;
    renderNotificationCenter();
    state.bulk = { on: false, ids: [] };
    setMorePages(false);
    setQuickMenu(false);
    closeActiveDialog(null);
    closePalette();
    closeSelectPicker();
    document.body.classList.remove('open');
    stopRemoteFeedPolling();
    updateSnapshotPolling();
}

function renderWheel(payload = {}) {
    clearField();
    if (!payload.open) return;
    hidePanel();
    const limited = payload.limited === true || !payload.snapshot;
    if (!limited) {
        state.account = {};
        state.catalog = payload.snapshot.catalog || {};
        updateSnapshot(payload.snapshot);
        lastSnapshotSig = '';
    }
    const segments = Array.isArray(payload.segments) ? payload.segments : [];
    fieldSession = { limited, segments, targetId: payload.target?.id, key: payload.fieldKey };
    state.field = true;
    document.body.classList.add('field-open');
    renderSpectateOverlay();
    fieldControls.open({ ...payload, limited, segments });
}

function runWheel(id) {
    if (!fieldSession?.limited || !fieldSession.segments.includes(id)) return;
    clearField();
    nui('wheelRun', { action: id });
}

function closeWheel() {
    if (!state.field) return;
    clearField();
    nui('wheelClose');
}

async function fieldToPanel(view = 'players', targetId = fieldSession?.targetId, profileTab = 'quick') {
    const session = fieldSession;
    if (!session || session.limited || session.switching || !can('menu')) return;
    const player = playerById(targetId);
    session.switching = true;
    const result = await nui('fieldPanel');
    if (fieldSession !== session) return;
    if (!result?.ok) {
        session.switching = false;
        return;
    }
    clearField();
    firstPanelOpen = false;
    state.open = true;
    document.body.classList.add('open');
    selectPlayer(player && stillOnline(player) ? player.id : null, false);
    state.playerSearch = '';
    state.playerFilter = 'all';
    state.profileTab = profileTab;
    setViewSilently(view);
    render();
    els.content.querySelector('.player-list .active')?.scrollIntoView({ block: 'nearest' });
}

function dashboardTools() {
    const groups = [
        ['nearby', 'Me & nearby', ['self.waypoint', 'player.teleportCoords', 'player.reviveRadius', 'player.clothing', 'self.door', 'self.clearArea']],
        ['vehicle', 'My vehicle', ['vehicle.spawn', 'vehicle.repair', 'vehicle.refuel', 'vehicle.flip', 'vehicle.customize', 'self.lockpick', 'vehicle.admincar', 'vehicle.delete']],
        ['storage', 'Storage', ['inventory.openStash', 'inventory.openTrunk']],
        ['server', 'Server', ['self.blips', 'self.pedBlips', 'server.bringAll', 'server.reviveAll']]
    ].filter(([, , ids]) => ids.some((id) => actionAllowed(ACTIONS[id])));
    const current = groups.find(([id]) => id === state.quickGroup) || groups[0];
    if (!current) return '';
    const buttons = current[2].map((id) => actionButton(id, { size: 'sm', targetId: ACTIONS[id].target ? selfId() : null })).join('');
    return panel('Quick tools', `
        ${groups.length > 1 ? `<div class="filter-row">${groups.map(([id, label]) =>
            `<button class="${id === current[0] ? 'active' : ''}" data-quick-group="${id}">${label}</button>`).join('')}</div>` : ''}
        <div class="quick-grid">${buttons}</div>`, { iconName: 'zap' });
}

function renderDashboard() {
    const list = players();
    const server = state.snapshot.server || {};
    const down = list.filter(isDown);
    const staffOn = list.filter((p) => p.duty);
    const logs = state.snapshot.actionLogs || [];
    const bans = state.snapshot.bans || [];
    const time = `${String(server.time?.hour ?? 12).padStart(2, '0')}:${String(server.time?.minute ?? 0).padStart(2, '0')}`;
    const localBans = can(['warn', 'kick', 'ban', 'punish']);

    return `
        <div class="dashboard">
            <div class="stat-row">
                <button class="stat" data-show-players="all">${icon('users')}<span>Players online</span><strong>${list.length}<small>/${server.maxPlayers ?? '-'}</small></strong>${sparkline(state.pulse.map((s) => s.online), 'accent')}</button>
                <button class="stat" data-view="staff">${icon('shield')}<span>Staff on duty</span><strong>${staffOn.length}</strong>${sparkline(state.pulse.map((s) => s.staff), 'mint')}</button>
                <button class="stat ${down.length ? 'alert' : ''}" data-show-players="down">${icon('plusHeart')}<span>Players down</span><strong>${down.length}</strong></button>
                <button class="stat" ${can('server') ? 'data-view="world"' : 'disabled'}>${icon('cloud')}<span>${escapeHtml(weatherName(server.weather || 'CLEAR'))}</span><strong>${time}</strong></button>
                ${localBans ? `<button class="stat" data-view="moderation">${icon('ban')}<span>Local bans</span><strong>${bans.length}</strong></button>` : ''}
            </div>

            <div class="dashboard-grid">

                <div class="dash-side">
                    ${panel('Downed players', down.length
                        ? `<div class="attention-list" data-scroll-key="attention">${down.map((p) => `
                            <div class="attention-row">
                                ${playerAvatar(p, 'sm')}
                                <button class="link" data-profile="${p.id}"><strong>#${p.id} ${escapeHtml(playerName(p))}</strong><small>${p.metadata?.isdead ? 'Dead' : 'Last stand'} · ${escapeHtml(p.job?.label || 'No job')}</small></button>
                                ${actionButton('player.revive', { targetId: p.id, size: 'sm', variant: 'primary' })}
                                ${actionButton('player.goto', { targetId: p.id, size: 'sm', variant: 'ghost' })}
                            </div>`).join('')}</div>`
                        : empty('No players are down.', 'heart'), { iconName: 'plusHeart', right: `<button class="btn ghost xs" data-show-players="all">All players ${icon('chevron')}</button>` })}

                    ${dashboardTools()}

                    ${panel('Recent activity', logs.length ? `<div class="log-list">${logs.slice(0, 8).map(logRow).join('')}</div>` : empty('No staff activity yet.', 'history'), { iconName: 'history' })}
                </div>
                ${panel('Live map', mapMarkup('compact'), { className: 'dash-map', iconName: 'map', right: `<button class="btn ghost xs" data-view="map">Open map ${icon('chevron')}</button>` })}
            </div>
        </div>`;
}

// ---------------------------------------------------------------------------
// Page: Players
// ---------------------------------------------------------------------------

const PLAYER_FILTERS = [
    ['all', 'All'],
    ['staff', 'Staff'],
    ['down', 'Down'],
    ['flagged', 'Warned']
];

function filteredPlayers() {
    return sortPlayerList(matchingPlayers(state.playerSearch).filter((player) => {
        if (state.playerFilter === 'staff') return isStaff(player);
        if (state.playerFilter === 'down') return isDown(player);
        if (state.playerFilter === 'flagged') return (player.warnings || []).length > 0;
        return true;
    }));
}

const PROFILE_TABS = [
    ['overview', 'Overview', 'user'],
    ['actions', 'All actions', 'zap'],
    ['inventory', 'Items & money', 'box'],
    ['moderation', 'Moderation', 'gavel'],
    ['records', 'Notes & history', 'note']
];


function renderProfile(player) {
    const tabs = PROFILE_TABS.filter(([id]) => id !== 'inventory' || can(['inventory', 'items', 'accounts']));
    const tab = tabs.some(([id]) => id === state.profileTab) ? state.profileTab : 'overview';
    const quick = QUICK_ACTIONS.map((id) => actionButton(id, { size: 'sm', label: id === 'player.feed' ? 'Feed' : undefined })).join('');
    const warnings = (player.warnings || []).length;
    const notes = (player.notes || []).length;
    const tabBody = {
        overview: renderProfileOverview,
        actions: renderProfileActions,
        inventory: renderProfileInventory,
        moderation: renderProfileModeration,
        records: renderProfileRecords
    }[tab](player);

    return `
        <section class="profile-hero">
            ${playerAvatar(player, 'xl')}
            <div class="hero-main">
                <h2>${escapeHtml(playerName(player))} <span class="muted">#${player.id}</span></h2>
                <p class="muted">${[player.name !== playerName(player) && player.name, player.job?.label, player.gang?.name !== 'none' && player.gang?.label, `${player.ping ?? 0}ms`].filter(Boolean).map(escapeHtml).join(' · ')}</p>
                <div class="chip-row">${playerTags(player).map(staffTagMarkup).join('')}${playerStatusChips(player)}</div>
            </div>
            <div class="hero-meters">
                ${meter('Health', player.health, Number(player.health) < 30 ? 'red' : 'mint')}
                ${meter('Armor', player.armor, 'cyan')}
            </div>
        </section>

        ${quick ? `<div class="quick-bar">${quick}</div>` : ''}

        <nav class="tabs" aria-label="Player profile">
            ${tabs.map(([id, label, iconName]) => {
                const count = id === 'moderation' && warnings ? warnings : id === 'records' && notes ? notes : '';
                return `<button class="${tab === id ? 'active' : ''}" data-profile-tab="${id}">${icon(iconName)}<span>${label}</span>${count ? `<i>${count}</i>` : ''}</button>`;
            }).join('')}
        </nav>

        <div class="tab-body" data-scroll-key="profile">${tabBody}</div>`;
}

// Account history for the selected player: fetched once per open, from the server.
async function loadAccount(id) {
    const player = playerById(id);
    if (!player || state.account[id]) return;
    const entry = { loading: true };
    state.account[id] = entry;
    const response = await nui('accountHistory', { target: id });
    if (state.account[id] !== entry || !stillOnline(player)) return;
    state.account[id] = response?.ok ? { account: response.account } : { error: response?.message || 'Could not load account history.' };
    if (state.open && Number(state.selectedId) === Number(id) && state.view === 'players') render({ preserveScroll: true });
}

function accountPanelMarkup(player) {
    const entry = state.account[player.id];
    if (!entry || entry.loading) return '<p class="muted small">Loading account history...</p>';
    if (entry.error) return `<p class="muted small">${escapeHtml(entry.error)}</p>`;

    const account = entry.account || {};
    const names = (account.names || []).filter((name) => name && name !== playerName(player));
    const linked = account.linked || [];
    const linkedValue = account.linkedTotal
        ? `${account.linkedTotal}${account.bannedLinks ? `, ${account.bannedLinks} banned` : ''}`
        : 'None found';

    return `
        ${kvRows([
            ['First seen', account.firstSeen ? new Date(account.firstSeen * 1000).toLocaleDateString() : 'Unknown'],
            ['Earlier names', names.length ? names.join(', ') : 'None'],
            ['Linked accounts', linkedValue]
        ])}
        ${linked.length ? `<div class="linked-list">${linked.map((item) => `
            <div class="linked-row">
                <strong>${escapeHtml(item.name)}</strong>
                <small>shares ${escapeHtml(item.via)} · ${escapeHtml(timeAgo(item.lastSeen) || 'unknown')}</small>
                ${item.banned ? chip('banned', 'red') : ''}
            </div>`).join('')}</div>` : ''}`;
}

function kvRows(rows) {
    return `<dl class="kv">${rows.map(([label, value, copy]) => `
        <dt>${escapeHtml(label)}</dt>
        <dd>${value === '' || value == null ? '<span class="muted">-</span>' : escapeHtml(value)}${copy && value ? `<button class="copy-mini" data-copy-text="${escapeHtml(value)}" title="Copy">${icon('copy')}</button>` : ''}</dd>`).join('')}</dl>`;
}

function renderProfileOverview(player) {
    loadAccount(player.id);
    const charinfo = player.charinfo || {};
    const metadata = player.metadata || {};
    const gym = (metadata.gym || []).filter((s) => s?.label || s?.name);
    const nearby = players()
        .filter((p) => Number(p.id) !== Number(player.id))
        .map((p) => ({ p, d: distanceBetween(p.coords, player.coords) }))
        .filter((x) => Number.isFinite(x.d))
        .sort((a, b) => a.d - b.d)
        .slice(0, 6);
    const money = player.money || {};

    return `<div class="card-columns">
        ${panel('Status', `
            <div class="meter-grid">
                ${meter('Hunger', metadata.hunger, 'amber')}
                ${meter('Thirst', metadata.thirst, 'cyan')}
                ${meter('Stress', metadata.stress, 'violet')}
                ${gym.map((s) => meter(s.label || s.name, s.value)).join('')}
            </div>
            <div class="row">${actionButtons(['player.feed', 'player.setNeeds'], { size: 'xs', variant: 'ghost' })}</div>`, { iconName: 'heart' })}

        ${panel('Money', `
            <div class="money-grid">
                ${ACCOUNTS.map((a) => `<div class="money-cell"><span>${a.label}</span><strong>${formatMoney(money[a.value])}</strong></div>`).join('')}
            </div>`, { iconName: 'dollar', right: can('accounts') ? `<button class="btn ghost xs" data-profile-tab="inventory">Edit</button>` : '' })}

        ${panel('Character', kvRows([
            ['Name', `${charinfo.firstname || ''} ${charinfo.lastname || ''}`.trim() || player.displayName],
            ['Citizen ID', player.citizenid, true],
            ['Job', [player.job?.label, player.job?.gradeLabel].filter((v) => v != null).join(' · ')],
            ['Date of birth', charinfo.birthdate],
            ['Phone', charinfo.phone, true],
            ['Nationality', charinfo.nationality]
        ]), { iconName: 'user' })}

        ${panel('Identifiers', kvRows([
            ['License', player.license, true],
            ['Discord', player.discord, true],
            ['Steam', player.steam, true],
            ['FiveM', player.fivem, true]
        ]), { iconName: 'key', right: actionButton('copy.identifiers', { size: 'xs', variant: 'ghost', label: 'Copy all' }) })}

        ${panel('Account history', accountPanelMarkup(player), { iconName: 'history' })}

        ${panel('Location', `
            ${kvRows([
                ['Coords', player.coords ? coordFormat(player.coords, 'raw') : '', true],
                ['Bucket', String(player.bucket ?? 0)],
                ['Vehicle', player.vehicle?.plate ? `${player.vehicle.plate}${player.vehicle.model ? ` (${player.vehicle.model})` : ''}` : 'On foot']
            ])}
            <div class="row"><button class="btn ghost xs" data-show-map>${icon('map')}Show on map</button>${actionButton('player.saveLocation', { size: 'xs', variant: 'ghost' })}</div>`, { iconName: 'pin' })}

        ${panel('Nearby players', nearby.length
            ? `<div class="mini-list">${nearby.map(({ p, d }) => playerRow(p, { distance: d })).join('')}</div>`
            : empty('Nobody close by.', 'users'), { iconName: 'users' })}
    </div>`;
}

const ACTION_GROUPS = [
    ['movement', 'Travel & watch', ['teleport', 'watch']],
    ['care', 'Health', ['health']],
    ['vehicles', 'Vehicles', ['vehicle']],
    ['character', 'Character', ['character', 'appearance', 'staff']],
    ['inventory', 'Items & money', ['inventory', 'money']],
    ['control', 'Control', ['control']],
    ['discipline', 'Moderation', ['moderation', 'danger']]
];

function renderProfileActions(player) {
    const query = state.actionSearch.trim().toLowerCase();
    const actions = Object.values(ACTIONS).filter((def) => def.target && actionAllowed(def));
    const filters = ACTION_GROUPS.filter(([, , cats]) => actions.some((def) => cats.includes(def.cat)));
    const active = filters.find(([id]) => id === state.actionGroup);
    const groups = CATEGORIES.map(([cat, label, iconName]) => {
        if (!query && active && !active[2].includes(cat)) return '';
        const buttons = actions.filter((def) => def.cat === cat)
            .filter((def) => {
                const text = `${def.label} ${def.onLabel || ''} ${def.keywords || ''} ${label}`.toLowerCase();
                return query.split(/\s+/).every((word) => text.includes(word));
            }).map((def) => actionButton(def.id)).join('');
        if (!buttons) return '';
        const hint = cat === 'vehicle' ? `<p class="muted small">Vehicle controls use the vehicle ${escapeHtml(playerName(player))} is in or near.</p>` : '';
        return `<section class="action-group ${cat === 'danger' ? 'danger-zone' : ''}"><h4>${icon(iconName)}${escapeHtml(label)}</h4>${hint}<div class="action-grid">${buttons}</div></section>`;
    }).join('');
    return `<div class="action-finder">
        <div class="search-box">${icon('search')}<input data-model-state="actionSearch" aria-label="Search player actions" type="search" placeholder="Search all actions for ${escapeHtml(playerName(player))}" value="${escapeHtml(state.actionSearch)}" autocomplete="off"></div>
        <div class="action-filters">${[['all', 'All'], ...filters].map(([id, label]) => `<button class="chip-btn ${(active?.[0] || 'all') === id ? 'active' : ''}" data-action-group="${id}">${label}</button>`).join('')}</div>
    </div>
    <div class="action-groups">${groups || empty('No actions match. Try “vehicle”, “heal” or “job”.', 'search')}</div>`;
}

function renderProfileInventory(player) {
    const items = configOptions(config().items, 'name', 'label');
    const weapons = configOptions(config().weapons, 'name', 'label');
    const money = player.money || {};
    const parts = [];

    if (can('items')) {
        parts.push(panel('Items', `
            <form class="inline-form" data-inline="item">
                <label class="field grow"><span>Item</span><input data-model="profileItem" list="dl-items" value="${escapeHtml(fval('profileItem'))}" placeholder="Start typing… (water, bandage)" autocomplete="off" spellcheck="false"></label>
                <label class="field w-sm"><span>Amount</span><input data-model="profileAmount" type="number" min="1" max="100000" required value="${escapeHtml(fval('profileAmount', 1))}"></label>
                <div class="field-actions">
                    <button class="btn primary" data-inline-run="item.give">${icon('plus')}<span>Give</span></button>
                    <button class="btn" data-inline-run="item.remove">${icon('minus')}<span>Remove</span></button>
                </div>
                <datalist id="dl-items">${items.map((o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('')}</datalist>
            </form>
            <form class="inline-form" data-inline="weapon">
                <label class="field grow"><span>Weapon</span><input data-model="profileWeapon" list="dl-weapons" value="${escapeHtml(fval('profileWeapon'))}" placeholder="WEAPON_PISTOL" autocomplete="off" spellcheck="false"></label>
                <label class="field w-sm"><span>Ammo</span><input data-model="profileAmmo" type="number" min="1" max="9999" required value="${escapeHtml(fval('profileAmmo', 120))}"></label>
                <div class="field-actions"><button class="btn primary" data-inline-run="player.giveWeapon">${icon('weapon')}<span>Give weapon</span></button></div>
                <datalist id="dl-weapons">${weapons.map((o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('')}</datalist>
            </form>`, { iconName: 'box', right: actionButton('player.openInventory', { size: 'xs', variant: 'ghost' }) }));
    }

    if (can('accounts')) {
        const account = fval('moneyAccount', 'cash');
        parts.push(panel('Money', `
            <div class="money-grid selectable">
                ${ACCOUNTS.map((a) => `<button class="money-cell ${account === a.value ? 'active' : ''}" data-set-model="moneyAccount" data-value="${a.value}"><span>${a.label}</span><strong>${formatMoney(money[a.value])}</strong></button>`).join('')}
            </div>
            <form class="inline-form" data-inline="money">
                <label class="field grow"><span>${ACCOUNTS.find((a) => a.value === account)?.label || 'Account'} amount</span><input data-model="moneyAmount" type="number" min="0" max="100000000" required value="${escapeHtml(fval('moneyAmount'))}" placeholder="Enter amount"></label>
                <div class="field-actions">
                    <button class="btn primary" data-inline-run="money.add">${icon('plus')}<span>Add</span></button>
                    <button class="btn" data-inline-run="money.remove">${icon('minus')}<span>Remove</span></button>
                    <button class="btn" data-inline-run="money.set">${icon('dollar')}<span>Set balance…</span></button>
                </div>
            </form>
            <p class="muted small">Select an account above. Set balance replaces the entire amount in that account.</p>`, { iconName: 'dollar' }));
    }

    if (can('inventory') && !can('items')) parts.push(panel('Inventory', `<div class="row">${actionButton('player.openInventory')}</div>`, { iconName: 'box' }));
    const cleanup = actionButtons(['player.clearWeapons', 'player.clearVehicleKeys', 'player.clearInventory'], { size: 'sm' });
    if (cleanup) parts.push(panel('Cleanup', `<div class="row">${cleanup}</div>`, { iconName: 'trash' }));

    return parts.length ? `<div class="stack">${parts.join('')}</div>` : empty('You have no item or money permissions.', 'shield');
}

function renderProfileModeration(player) {
    const warnings = (player.warnings || []).map((w, i) => ({ ...w, _id: w.id || `legacy:${w.time || 0}:${i + 1}:${w.reason || ''}` }));
    const jailed = Number(player.metadata?.jail) > 0;
    const choices = ['player.warn', 'player.jail', 'player.kick', 'player.ban']
        .map((id) => ACTIONS[id])
        .filter((def) => actionAllowed(def) && !selfBlocked(def, player) && !actionIsOn(def, player));
    const chosen = choices.find((def) => def.id === fval('modAction')) || choices[0];
    const duration = Number(fval('banDuration', 1440));
    const form = chosen ? panel('Moderation action', `
        <div class="mod-choices" role="group" aria-label="Choose action">
            ${choices.map((def) => `<button class="btn ${def === chosen ? 'on' : ''}" data-set-model="modAction" data-value="${def.id}" aria-pressed="${def === chosen}">${icon(def.icon)}${escapeHtml(def.label)}</button>`).join('')}
        </div>
        ${chosen.id === 'player.jail' ? `<label class="field"><span>Jail time in minutes</span><input class="w-sm" data-model="jailMinutes" type="number" min="1" max="10080" required value="${escapeHtml(fval('jailMinutes', 15))}"></label>` : ''}
        ${chosen.id === 'player.ban' ? `<div class="field"><span>Ban length</span>
            <div class="segmented">${BAN_DURATIONS.map((d) => `<button class="${duration === d.value ? 'active' : ''}" data-set-model="banDuration" data-value="${d.value}">${escapeHtml(d.label)}</button>`).join('')}</div>
        </div>` : ''}
        <label class="field"><span>Reason <b>*</b></span><textarea data-model="modReason" rows="2" maxlength="${chosen.id === 'player.jail' ? 180 : 220}" placeholder="Describe what happened or choose a reason below.">${escapeHtml(fval('modReason'))}</textarea></label>
        <div class="preset-row">${REASON_PRESETS.map((r) => `<button class="chip-btn" data-reason-preset="${escapeHtml(r)}">${escapeHtml(r)}</button>`).join('')}</div>
        <div class="row end">
            <button class="btn ${chosen.danger ? 'danger solid' : 'primary'}" data-inline-run="${chosen.id}">${icon(chosen.icon)}${escapeHtml(chosen.label)} #${player.id}${chosen.danger ? '…' : ''}</button>
        </div>`, { iconName: 'gavel' }) : '';

    const toggles = actionButtons([...(jailed ? ['player.jail'] : []), 'player.voiceMute', 'player.chatMute'], { size: 'sm' });

    return `<div class="stack">
        ${form}
        ${toggles ? panel('Restrictions', `<div class="row">${toggles}</div>`, { iconName: 'micOff' }) : ''}
        ${panel(`Warnings`, warnings.length ? `<div class="record-list">${warnings.map((w) => `
            <article class="record warning">
                <div><strong>${escapeHtml(w.reason || 'No reason')}</strong><small>${escapeHtml(w.actor || w.admin || 'Staff')} · ${escapeHtml(timeAgo(w.time) || formatTime(w.time))}</small></div>
                ${can('warn') ? `<div class="record-actions">
                    <button class="icon-btn sm" data-warning-edit="${escapeHtml(w._id)}" title="Edit">${icon('note')}</button>
                    <button class="icon-btn sm danger" data-warning-delete="${escapeHtml(w._id)}" title="Delete">${icon('trash')}</button>
                </div>` : ''}
            </article>`).join('')}</div>` : empty('No warnings on record.', 'shield'), { iconName: 'alert', right: chip(warnings.length, warnings.length ? 'amber' : '') })}
    </div>`;
}

function playerActionHistory(player) {
    const keys = [`ID ${player.id}`, player.name, player.displayName, player.citizenid, player.license]
        .filter(Boolean).map((v) => String(v).toLowerCase());
    return (state.snapshot?.actionLogs || []).filter((log) => {
        const target = String(log.target || '').toLowerCase();
        return keys.includes(target);
    }).slice(0, 25);
}

function renderProfileRecords(player) {
    const notes = player.notes || [];
    const history = playerActionHistory(player);
    const canEditNote = (note) => Number(note.actorId) === selfId() || can('all');

    return `<div class="card-grid two">
        ${panel('Staff notes', `
            ${can('staff') ? `<form class="note-composer" data-inline="note">
                <textarea data-model="noteText" rows="2" placeholder="Private note for other staff (Enter to save)">${escapeHtml(fval('noteText'))}</textarea>
                <button class="btn primary sm" data-note-add>${icon('plus')}<span>Add note</span></button>
            </form>` : ''}
            <div class="record-list">${notes.map((note) => `
                <article class="record">
                    <div><p>${escapeHtml(note.note || '')}</p><small>${escapeHtml(note.actor || 'Staff')} · ${escapeHtml(timeAgo(note.updated || note.time))}${note.updated ? ' (edited)' : ''}</small></div>
                    ${canEditNote(note) ? `<div class="record-actions">
                        <button class="icon-btn sm" data-note-edit="${escapeHtml(note.id)}" title="Edit">${icon('note')}</button>
                        <button class="icon-btn sm danger" data-note-delete="${escapeHtml(note.id)}" title="Delete">${icon('trash')}</button>
                    </div>` : ''}
                </article>`).join('') || empty('No notes yet.', 'note')}</div>`, { iconName: 'note', right: chip(notes.length) })}

        ${panel('Staff actions on this player', history.length
            ? `<div class="log-list">${history.map(logRow).join('')}</div>`
            : empty('No staff actions this session.', 'history'), { iconName: 'history' })}
    </div>`;
}

// ---------------------------------------------------------------------------
// Page: Live view
// ---------------------------------------------------------------------------

function remoteFeedConfig() {
    return config().remoteFeed || {};
}

function remoteFeedEnabled() {
    return remoteFeedConfig().enabled !== false && can('spectate');
}

function remoteFeedPlayerIds() {
    const max = Math.max(1, Math.min(12, Number(remoteFeedConfig().maxPlayers || 8)));
    const me = selfId();
    const list = players().filter((p) => Number(p.id) !== me);
    // The target always gets a slot.
    const target = selectedPlayer();
    const ordered = target && Number(target.id) !== me ? [target, ...list.filter((p) => p.id !== target.id)] : list;
    return ordered.slice(0, max).map((p) => Number(p.id));
}

function feedPreviewHtml(player) {
    const feed = state.remoteFeeds[player.id] || {};
    const status = feed.error ? 'Unavailable' : feed.image ? 'Live' : feed.loading ? 'Loading' : 'Waiting';
    const age = feed.updatedAt ? `${Math.max(0, Math.round((Date.now() - feed.updatedAt) / 1000))}s ago` : '';
    return `<div class="feed-preview ${feed.error ? 'error' : ''}" data-feed-preview="${player.id}">
        ${feed.image ? `<img src="${escapeHtml(feed.image)}" alt="">` : `<div class="feed-placeholder">${icon('camera')}</div>`}
        <span class="feed-status ${status.toLowerCase()}">${status}</span>
        ${feed.error || age ? `<small>${escapeHtml(feed.error || age)}</small>` : ''}
    </div>`;
}

function updateFeedCard(id) {
    if (!state.open || state.view !== 'live') return;
    const player = playerById(id);
    const el = document.querySelector(`[data-feed-preview="${id}"]`);
    if (player && el) el.outerHTML = feedPreviewHtml(player);
}

function requestRemoteFeeds() {
    if (!state.open || state.view !== 'live' || !remoteFeedEnabled()) return;
    const targets = remoteFeedPlayerIds();
    if (!targets.length) return;
    const interval = Math.max(1500, Number(remoteFeedConfig().refreshInterval || 3500));
    const now = Date.now();
    if (lastRemoteFeedRequestAt && now - lastRemoteFeedRequestAt < interval * 0.75) return;
    lastRemoteFeedRequestAt = now;
    targets.forEach((id) => { state.remoteFeeds[id] = { ...(state.remoteFeeds[id] || {}), loading: true, error: null }; });
    nui('remoteFeed', { targets });
}

function stopRemoteFeedPolling() {
    clearInterval(remoteFeedTimer);
    remoteFeedTimer = null;
}

function updateRemoteFeedPolling() {
    if (!state.open || state.view !== 'live' || !remoteFeedEnabled()) {
        stopRemoteFeedPolling();
        return;
    }
    if (remoteFeedTimer) return;
    requestRemoteFeeds();
    remoteFeedTimer = setInterval(requestRemoteFeeds, Math.max(1500, Number(remoteFeedConfig().refreshInterval || 3500)));
}

function renderLive() {
    const feeds = remoteFeedPlayerIds().map(playerById).filter(Boolean);
    if (!remoteFeedEnabled()) return empty('Live view is turned off in config (Config.RemoteFeed).', 'monitor');
    return `
        <p class="muted page-note">Thumbnails refresh every ${Math.round(Number(remoteFeedConfig().refreshInterval || 3500) / 1000)}s. Your current target always gets the first tile. Click a tile to target that player.</p>
        <div class="feed-grid">
            ${feeds.map((p) => `
                <article class="feed-card ${Number(p.id) === Number(state.selectedId) ? 'active' : ''}">
                    <button class="feed-head" data-select="${p.id}">
                        ${playerAvatar(p, 'xs')}<strong>#${p.id} ${escapeHtml(playerName(p))}</strong><small>${escapeHtml(p.job?.label || '')}</small>
                    </button>
                    ${feedPreviewHtml(p)}
                    <div class="feed-bars">${meter('HP', p.health, Number(p.health) < 30 ? 'red' : 'mint')}${meter('Armor', p.armor, 'cyan')}</div>
                    <div class="row">${actionButtons(['player.spectate', 'player.goto'], { targetId: p.id, size: 'xs' })}</div>
                </article>`).join('') || empty('No other players online.', 'users')}
        </div>`;
}

// ---------------------------------------------------------------------------
// Page: Map
// ---------------------------------------------------------------------------

function mapSideMarkup() {
    const target = selectedPlayer();
    const playerList = players()
        .map((p) => ({ p, d: target ? distanceBetween(p.coords, target.coords) : null }))
        .sort((a, b) => {
            if (Number(a.p.id) === Number(state.selectedId)) return -1;
            if (Number(b.p.id) === Number(state.selectedId)) return 1;
            return (a.d ?? Infinity) - (b.d ?? Infinity) || a.p.id - b.p.id;
        });
    const vehicles = ownedVehicles();

    return `
                <div class="segmented full">
                    <button class="${state.mapList === 'players' ? 'active' : ''}" data-map-list="players">Players (${players().length})</button>
                    <button class="${state.mapList === 'vehicles' ? 'active' : ''}" data-map-list="vehicles">Owned vehicles (${vehicles.length})</button>
                </div>
                <div class="map-list" data-scroll-key="map-list">
                    ${state.mapList === 'players'
                        ? playerList.map(({ p, d }) => playerRow(p, { distance: Number(p.id) === Number(state.selectedId) ? null : d })).join('') || empty('No players online.', 'users')
                        : vehicles.map((v) => `
                            <div class="vehicle-row ${v.stale ? 'stale' : ''}">
                                ${icon('car')}
                                <div><strong>${escapeHtml(v.plate || 'NO PLATE')}</strong><small>${escapeHtml(v.model || 'Vehicle')} · ${escapeHtml(v.ownerName || v.citizenid || 'Unknown owner')}</small></div>
                                <span class="chip ${v.stale ? '' : 'mint'}">${v.stale ? 'Last seen' : 'Live'}</span>
                                <button class="icon-btn sm" data-map-focus="${escapeHtml(coordsString(v.coords))}" title="Show on map">${icon('pin')}</button>
                                ${can('teleport') ? `<button class="icon-btn sm" data-teleport-coords="${escapeHtml(coordsString(v.coords))}" title="Teleport here">${icon('goto')}</button>` : ''}
                            </div>`).join('') || empty('No owned vehicles are out.', 'car')}
                </div>
    `;
}

function renderMap() {
    return `
        <div class="map-page">
            ${panel('', mapMarkup('large'), { className: 'map-main' })}
            <aside class="map-side panel">${mapSideMarkup()}</aside>
        </div>`;
}

// Live snapshot refresh for the map: swap only the markers and the side list, keeping the image and list scroll.
function refreshMapInPlace() {
    const layers = els.content.querySelectorAll('.map-markers');
    if (!layers.length) return false;

    layers.forEach((el) => {
        const markup = mapMarkersMarkup();
        if (el._markup === markup) return;
        el._markup = markup;
        el.innerHTML = markup;
    });

    const side = els.content.querySelector('.map-side');
    const list = side?.querySelector('.map-list');
    const scroll = list ? list.scrollTop : 0;
    if (side) {
        side.innerHTML = mapSideMarkup();
        const next = side.querySelector('.map-list');
        if (next) next.scrollTop = scroll;
    }
    return true;
}

// ---------------------------------------------------------------------------
// Page: Moderation
// ---------------------------------------------------------------------------

const MOD_LOG_ACTIONS = ['Warn', 'Kick', 'Ban', 'Unban', 'Jail', 'Unjail', 'Voice Mute', 'Voice Unmute', 'Chat Mute', 'Chat Unmute', 'Freeze', 'Delete Character', 'Clear Inventory'];

function renderModeration() {
    const query = String(fval('banSearch')).trim().toLowerCase();
    const bans = (state.snapshot.bans || []).filter((ban) => !query || JSON.stringify(ban).toLowerCase().includes(query));
    const logs = (state.snapshot.actionLogs || []).filter((log) => MOD_LOG_ACTIONS.some((a) => String(log.action).startsWith(a)));
    const warned = players().filter((p) => (p.warnings || []).length > 0).sort((a, b) => b.warnings.length - a.warnings.length);

    const target = selectedPlayer();
    return `<div class="moderate-player panel">
        <h3>${icon('gavel')}Moderate a player</h3>
        ${target ? `<button class="btn" data-profile="${target.id}" data-goto-tab="moderation">#${target.id} ${escapeHtml(playerName(target))} ${icon('chevron')}</button>` : ''}
        <button class="btn primary" data-pick-player="moderation">${icon('search')}${target ? 'Choose another player' : 'Choose player'}</button>
    </div>
    <div class="card-grid two">
        ${panel('Local bans', `
            <div class="search-box">${icon('search')}<input data-model="banSearch" type="search" placeholder="Search name, reason, identifier" value="${escapeHtml(fval('banSearch'))}"></div>
            <div class="ban-list" data-scroll-key="ban-list">
                ${bans.map((ban) => `
                    <article class="record">
                        <div>
                            <strong>${escapeHtml(ban.name || ban.id)}</strong>
                            <p>${escapeHtml(ban.reason || 'No reason')}</p>
                            <small>${escapeHtml(ban.bannedBy || ban.actor || ban.admin || 'Staff')}${ban.expires ? ` · until ${escapeHtml(new Date(ban.expires * 1000).toLocaleString())}` : ' · permanent'}</small>
                        </div>
                        ${can('ban') ? `<button class="btn ghost sm" data-unban="${escapeHtml(ban.id)}">${icon('undo')}<span>Unban</span></button>` : ''}
                    </article>`).join('') || empty(query ? 'No bans match.' : 'No active bans in the local list. FxPanel bans live in txAdmin.', 'ban')}
            </div>`, { iconName: 'ban', right: chip(bans.length) })}

        <div class="stack">
            ${panel('Online players with warnings', warned.length
                ? `<div class="mini-list">${warned.map((p) => `<button class="player-row" data-select="${p.id}" data-goto-tab="moderation">${playerAvatar(p, 'sm')}<span class="player-row-main"><strong>${escapeHtml(playerName(p))}</strong><small>#${p.id}</small></span>${chip(`${p.warnings.length} warning${p.warnings.length === 1 ? '' : 's'}`, 'amber')}</button>`).join('')}</div>`
                : empty('No online player has a warning.', 'shield'), { iconName: 'alert' })}
            ${panel('Recent moderation', logs.length ? `<div class="log-list">${logs.slice(0, 20).map(logRow).join('')}</div>` : empty('Nothing this session.', 'history'), { iconName: 'history' })}
        </div>
    </div>`;
}

// ---------------------------------------------------------------------------
// Page: Comms
// ---------------------------------------------------------------------------

function adminChatTemplates() {
    const templates = config().adminChat?.templates;
    return (Array.isArray(templates) ? templates : []).map((t) => String(t || '').trim()).filter(Boolean);
}

function renderComms() {
    const adminLogs = state.snapshot.adminChatLogs || [];
    const chatQuery = String(fval('chatSearch')).trim().toLowerCase();
    const chatLogs = (state.snapshot.chatLogs || []).filter((log) => !chatQuery || `${log.name} ${log.message} ${log.source}`.toLowerCase().includes(chatQuery));
    const templates = adminChatTemplates();

    return `<div class="comms-page">
        ${panel('Staff chat', `
            <div class="chat-log" data-scroll-key="admin-chat" data-stick>
                ${adminLogs.slice().reverse().map((log) => `
                    <article class="chat-msg">
                        <span class="avatar xs">${escapeHtml(initials(log.actor))}</span>
                        <div><header><strong>${escapeHtml(log.actor || 'Staff')}</strong><time>${escapeHtml(formatTime(log.time))}</time></header><p>${escapeHtml(log.message)}</p></div>
                    </article>`).join('') || empty('No staff messages yet.', 'chat')}
            </div>
            ${can('staff') ? `
                <form class="chat-compose" data-inline="adminChat">
                    <input id="adminChatInput" data-model="adminChat" value="${escapeHtml(fval('adminChat'))}" placeholder="Message staff (also posted to Discord)" autocomplete="off">
                    <button class="btn primary" data-admin-chat-send>${icon('send')}<span>Send</span></button>
                </form>
                ${templates.length ? `<div class="preset-row">${templates.map((t) => `<button class="chip-btn" data-chat-template="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}</div>` : ''}` : ''}
        `, { className: 'comms-staff', iconName: 'shield', right: chip(adminLogs.length) })}

        <div class="stack">
            ${can('server') ? panel('Announcement', `
                <form class="inline-form" data-inline="announce">
                    <label class="field grow"><span>Shown on every player's screen</span><textarea data-model="announceText" rows="2" placeholder="Server restart in 10 minutes">${escapeHtml(fval('announceText'))}</textarea></label>
                    <div class="field-actions"><button class="btn primary" data-announce-send>${icon('megaphone')}<span>Announce</span></button></div>
                </form>`, { iconName: 'megaphone' }) : ''}

            ${panel('Server chat log', `
                <div class="search-box">${icon('search')}<input data-model="chatSearch" type="search" placeholder="Filter by name or text" value="${escapeHtml(fval('chatSearch'))}"></div>
                <div class="log-list chat-history" data-scroll-key="server-chat">
                    ${chatLogs.map((log) => `<div class="log-row"><button class="link" data-select="${escapeHtml(log.source)}"><strong>#${escapeHtml(log.source)} ${escapeHtml(log.name)}</strong></button><span>${escapeHtml(log.message)}</span><time>${escapeHtml(formatTime(log.time))}</time></div>`).join('') || empty('No chat messages.', 'chat')}
                </div>`, { iconName: 'chat', right: chip(chatLogs.length) })}
        </div>
    </div>`;
}

// ---------------------------------------------------------------------------
// Page: Spawner
// ---------------------------------------------------------------------------

function renderSpawner() {
    const tabs = [
        ['items', 'Items', 'box', 'items'],
        ['weapons', 'Weapons', 'weapon', 'items'],
        ['vehicles', 'Vehicles', 'car', 'vehicles'],
        ['peds', 'Ped models', 'user', 'staff'],
        ['storage', 'Stashes & trunks', 'lock', 'inventory']
    ].filter(([, , , perm]) => can(perm));
    const tab = tabs.some(([id]) => id === state.spawnerTab) ? state.spawnerTab : tabs[0]?.[0];
    if (!tab) return empty('You have no spawner permissions.', 'shield');

    const body = { items: renderSpawnerItems, weapons: renderSpawnerWeapons, vehicles: renderSpawnerVehicles, peds: renderSpawnerPeds, storage: renderSpawnerStorage }[tab]();
    return `
        <nav class="tabs" aria-label="Spawner">${tabs.map(([id, label, iconName]) => `<button class="${tab === id ? 'active' : ''}" aria-pressed="${tab === id}" data-spawner-tab="${id}">${icon(iconName)}<span>${label}</span></button>`).join('')}</nav>
        ${body}`;
}

function recipientPicker(label = 'Recipient') {
    const target = selectedPlayer();
    const me = selfId();
    const id = recipientId();
    const other = target && Number(target.id) !== me;
    const name = other ? escapeHtml(`#${target.id} ${playerName(target)}`) : '';
    return `<div class="recipient">
        <span>${label}</span>
        <div class="recipient-options" role="group" aria-label="${label}">
            <button class="btn ${me != null && id === me ? 'on' : ''}" data-set-model="recipient" data-value="self" aria-pressed="${me != null && id === me}" ${me == null ? 'disabled' : ''}>Me${me != null ? ` (#${me})` : ''}</button>
            ${other ? `<button class="btn recipient-player ${id === Number(target.id) ? 'on' : ''}" title="${name}" data-set-model="recipient" data-value="target" aria-pressed="${id === Number(target.id)}"><span>${name}</span></button>` : ''}
            <button class="btn ghost" data-pick-player="recipient">${icon('search')}${other ? 'Change' : 'Choose player'}</button>
        </div>
        ${id == null ? '<small role="status">Choose a player or select Me to continue.</small>' : ''}
    </div>`;
}

function recipientId() {
    if (fval('recipient', 'self') === 'self') return selfId();
    const target = selectedPlayer();
    return target ? Number(target.id) : null;
}

function spawnerCatalog(title, entries, search, valueKey, model, iconName) {
    const list = Array.isArray(entries) ? entries : [];
    const addons = list.filter((item) => item.resource);
    const packsOnly = addons.length > 0 && fval(search + 'Addons') === true;
    const source = packsOnly ? addons : list;
    const q = String(fval(search)).trim().toLowerCase();
    const words = q.split(/\s+/);
    const filtered = q ? source.filter((item) => {
        const text = `${item[valueKey]} ${item.label} ${item.resource || ''}`.toLowerCase();
        return words.every((word) => text.includes(word));
    }) : source;
    const size = 60;
    const pages = Math.max(1, Math.ceil(filtered.length / size));
    const key = search + 'Page';
    const page = Math.min(pages, Math.max(1, Number(fval(key, 1))));
    const start = (page - 1) * size;
    const rows = filtered.slice(start, start + size);
    const current = fval(model);
    const code = valueKey === 'model' ? 'model' : 'code';
    const hint = addons.length ? `Search by name, ${code} or add-on` : `Search by name or ${code}`;
    return panel(title, `
    <label class="search-box">${icon('search')}<input data-model="${search}" type="search" aria-label="${hint}" placeholder="${hint}" value="${escapeHtml(fval(search))}" autocomplete="off" spellcheck="false"></label>
    <div class="browser-pages">
        ${addons.length ? `<div class="segmented">
            <button class="${packsOnly ? '' : 'active'}" data-pack-filter="${search}" data-mode="all">All</button>
            <button class="${packsOnly ? 'active' : ''}" data-pack-filter="${search}" data-mode="addons">Add-ons (${addons.length})</button>
        </div>` : ''}
        <small class="muted" aria-live="polite">${pages > 1 ? `${start + 1}–${start + rows.length} of ` : ''}${filtered.length}${q ? (filtered.length === 1 ? ' match' : ' matches') : ' total'}</small>
        ${pages > 1 ? `<div class="row">
            <button class="icon-btn sm" aria-label="Previous page" data-set-model="${key}" data-value="${page - 1}" ${page === 1 ? 'disabled' : ''}>${icon('chevron')}</button>
            <select data-picker data-model="${key}" aria-label="Jump to page">${Array.from({ length: pages }, (_, i) => `<option value="${i + 1}" ${i + 1 === page ? 'selected' : ''}>Page ${i + 1} / ${pages}</option>`).join('')}</select>
            <button class="icon-btn sm" aria-label="Next page" data-set-model="${key}" data-value="${page + 1}" ${page === pages ? 'disabled' : ''}>${icon('chevron')}</button>
        </div>` : ''}
    </div><div class="browser-grid" data-scroll-key="browser-${model}-${packsOnly}-${page}-${escapeHtml(q)}">
        ${rows.map((item) => `<button class="browser-item ${current === item[valueKey] ? 'active' : ''}" aria-pressed="${current === item[valueKey]}" data-set-model="${model}" data-value="${escapeHtml(item[valueKey])}" title="${escapeHtml([item.label, item[valueKey], item.resource].filter(Boolean).join(' · '))}">
            ${icon(iconName)}<strong>${escapeHtml(item.label || item[valueKey])}</strong><code>${escapeHtml(item[valueKey])}</code>
            ${packsOnly ? `<small>${escapeHtml(item.resource)}</small>` : ''}
        </button>`).join('') || `<div class="empty">${icon('search')}
            <span>${q ? `No matches. Try another name or enter the ${code} manually.` : `Catalog unavailable. Enter the ${code} manually.`}</span>
            ${q ? `<button class="btn sm" data-set-model="${search}" data-value="">Clear search</button>` : ''}
        </div>`}
    </div>`, { className: 'spawner-browser', iconName });
}

function amountField(label, key, initial, max, presets) {
    return `<label class="field"><span>${label}</span>
        <input data-model="${key}" type="number" min="1" max="${max}" required value="${escapeHtml(fval(key, initial))}">
    </label>
    <div class="preset-row" role="group" aria-label="Set ${label.toLowerCase()}">${presets.map((n) => `<button type="button" class="chip-btn" data-set-model="${key}" data-value="${n}">${n}</button>`).join('')}</div>`;
}

function renderSpawnerItems() {
    const disabled = recipientId() == null ? 'disabled' : '';
    return `<div class="spawner">
        ${spawnerCatalog('Choose an item', config().items, 'itemSearch', 'name', 'itemName', 'box')}
        ${panel('Give or remove items', `
            ${recipientPicker()}
            <form class="stack-form" data-inline="spawnItem">
                <label class="field"><span>Item code</span><input data-model="itemName" value="${escapeHtml(fval('itemName'))}" placeholder="Choose an item or type its code" maxlength="80" spellcheck="false" required></label>
                ${amountField('Quantity', 'itemAmount', 1, 100000, [1, 5, 10, 25, 50, 100])}
                <div class="row">
                    <button class="btn primary" data-spawn="item.give" ${disabled}>${icon('plus')}<span>Give item</span></button>
                    <button class="btn" data-spawn="item.remove" ${disabled}>${icon('minus')}<span>Remove item</span></button>
                </div>
            </form>`, { className: 'spawner-form', iconName: 'box' })}
    </div>`;
}

function renderSpawnerWeapons() {
    const disabled = recipientId() == null ? 'disabled' : '';
    return `<div class="spawner">
        ${spawnerCatalog('Choose a weapon', config().weapons, 'weaponSearch', 'name', 'weaponName', 'weapon')}
        ${panel('Manage weapons', `
            ${recipientPicker()}
            <form class="stack-form" data-inline="spawnWeapon">
                <label class="field"><span>Weapon code</span><input data-model="weaponName" value="${escapeHtml(fval('weaponName'))}" placeholder="WEAPON_PISTOL" maxlength="80" spellcheck="false" required></label>
                ${amountField('Ammo', 'weaponAmmo', 120, 9999, [30, 60, 120, 250, 500])}
                <button class="btn primary" data-spawn="player.giveWeapon" ${disabled}>${icon('weapon')}<span>Give weapon</span></button>
            </form>
            <div class="spawner-separate">
                <button class="btn ghost danger sm" data-spawn="player.clearWeapons" ${disabled}>${icon('trash')}<span>Clear all weapons…</span></button>
            </div>`, { className: 'spawner-form', iconName: 'weapon' })}
    </div>`;
}

function renderSpawnerVehicles() {
    const id = recipientId();
    const self = id != null && id === selfId();
    const disabled = id == null ? 'disabled' : '';
    const plate = playerById(selfId())?.vehicle?.plate?.trim();
    return `<div class="current-vehicle">
        ${icon('car')}<strong>My current vehicle</strong>
        <span>${plate ? escapeHtml(plate) : 'Sit in a vehicle to take ownership'}</span>
        ${actionButton('vehicle.admincar', { variant: 'amber', size: 'sm', label: 'Own this vehicle' })}
    </div>
    <div class="spawner">
        ${spawnerCatalog('Choose a vehicle', config().vehicles, 'vehicleSearch', 'model', 'vehicleModel', 'car')}
        ${panel('Spawn or give a vehicle', `
            ${recipientPicker()}
            <form class="stack-form" data-inline="spawnVehicle">
                <label class="field"><span>Model</span><input data-model="vehicleModel" value="${escapeHtml(fval('vehicleModel'))}" placeholder="Choose a vehicle or type its model" maxlength="80" spellcheck="false" required></label>
                <label class="field"><span>Plate (optional)</span><input data-model="vehiclePlate" maxlength="8" value="${escapeHtml(fval('vehiclePlate'))}" placeholder="Random if blank"></label>
                <div class="row">
                    <button class="btn primary" data-vehicle-run="${self ? 'vehicle.spawn' : 'vehicle.spawnForPlayer'}" ${disabled}>${icon('car')}<span>Spawn${self ? ' for me' : id != null ? ` for #${id}` : ''}</span></button>
                    <button class="btn" data-vehicle-run="vehicle.giveOwned" ${disabled}>${icon('key')}<span>Give ownership…</span></button>
                </div>
                <small>Spawn creates a temporary vehicle. Give ownership adds it to the recipient’s vehicle list.</small>
            </form>`, { className: 'spawner-form', iconName: 'car' })}
    </div>`;
}

function renderSpawnerPeds() {
    return `<div class="spawner">
        ${spawnerCatalog('Choose a ped model', config().peds, 'pedSearch', 'model', 'pedModel', 'user')}
        ${panel('Change player model', `
            ${recipientPicker('Player')}
            <form class="stack-form" data-inline="setPed">
                <label class="field"><span>Ped model</span><input data-model="pedModel" value="${escapeHtml(fval('pedModel'))}" placeholder="mp_m_freemode_01" maxlength="80" spellcheck="false" required></label>
                <button class="btn primary" data-spawn="player.setPed" ${recipientId() == null ? 'disabled' : ''}>${icon('user')}<span>Apply model</span></button>
            </form>`, { className: 'spawner-form', iconName: 'user' })}
    </div>`;
}

function renderSpawnerStorage() {
    return `<div class="card-grid two">
        ${panel('Open a stash', `
            <form class="inline-form" data-inline="stash">
                <label class="field grow"><span>Stash ID</span><input data-model="stashId" value="${escapeHtml(fval('stashId'))}" placeholder="policestash"></label>
                <div class="field-actions"><button class="btn primary" data-storage-run="inventory.openStash">${icon('box')}<span>Open</span></button></div>
            </form>`, { iconName: 'box' })}
        ${panel('Open a trunk', `
            <form class="inline-form" data-inline="trunk">
                <label class="field grow"><span>Plate</span><input data-model="trunkPlate" maxlength="12" value="${escapeHtml(fval('trunkPlate'))}" placeholder="ABC123"></label>
                <div class="field-actions"><button class="btn primary" data-storage-run="inventory.openTrunk">${icon('car')}<span>Open</span></button></div>
            </form>`, { iconName: 'car' })}
    </div>`;
}

const WEATHER_NAMES = { EXTRASUNNY: 'Sunny', CLEAR: 'Clear', CLOUDS: 'Cloudy', OVERCAST: 'Overcast', CLEARING: 'Clearing up', RAIN: 'Rain', THUNDER: 'Thunderstorm', FOGGY: 'Fog', SMOG: 'Smog', NEUTRAL: 'Neutral', SNOWLIGHT: 'Light snow', SNOW: 'Snow', BLIZZARD: 'Blizzard', XMAS: 'Christmas snow' };

function weatherName(type) {
    return WEATHER_NAMES[type] || String(type || '').toLowerCase();
}

function weatherMode(ws) {
    if (ws.mode === 'manual') return ws.manualMinutes ? `set by staff, ${ws.manualMinutes} min left` : 'set by staff';
    if (ws.mode === 'restart') return 'restart storm';
    return 'following the forecast';
}

// ---------------------------------------------------------------------------
// Page: World
// ---------------------------------------------------------------------------

function renderWorld() {
    const server = state.snapshot.server || {};
    const weather = config().weather || [];
    const hour = Number(fval('hour', server.time?.hour ?? 12));
    const minute = Number(fval('minute', server.time?.minute ?? 0));
    const events = config().events || [];
    const eventName = fval('eventName', events[0]?.name || '');
    const event = events.find((e) => e.name === eventName) || events[0];
    const ws = server.weatherState;
    const current = ws?.current || server.weather || 'CLEAR';
    const length = Number(fval('weatherMinutes', 30));

    return `<div class="card-grid two">
        ${panel('Weather', `
            ${ws ? `<div class="row between">
                <span class="small">Now: <b>${escapeHtml(weatherName(current))}</b> <span class="muted">· ${escapeHtml(weatherMode(ws))}</span></span>
                ${ws.mode === 'manual' ? `<button class="btn ghost sm" data-weather-control="auto">${icon('clock')}<span>Back to automatic</span></button>` : ''}
            </div>
            <div class="preset-row">${[[15, '15 min'], [30, '30 min'], [60, '1 hour'], [120, '2 hours'], [0, 'Until changed']].map(([m, label]) => `<button class="chip-btn ${m === length ? 'active' : ''}" data-weather-length="${m}">${label}</button>`).join('')}</div>` : ''}
            <div class="weather-grid">
                ${weather.map((w) => `<button class="${w === current ? 'active' : ''}" data-weather="${escapeHtml(w)}">${escapeHtml(weatherName(w))}</button>`).join('')}
            </div>
            <div class="row between">
                <span class="muted small">${ws ? 'Pick how long, then the weather.' : `Current: <b>${escapeHtml(weatherName(current))}</b>`}</span>
                <button class="switch-row inline ${server.blackout ? 'on' : ''}" data-blackout="${server.blackout ? 'false' : 'true'}">${icon('zap')}<span>Blackout</span><i></i></button>
            </div>`, { iconName: 'cloud' })}

        ${ws ? panel('Forecast', `
            ${ws.forecast?.length ? ws.forecast.map((entry, i) => `<div class="row between">
                <span class="small"><b>${escapeHtml(weatherName(entry.weather))}</b> <span class="muted">· ${i === 0 ? `now, ${entry.minutes} min left` : `in ${entry.startsIn} min, lasts ${entry.minutes} min`}</span></span>
                <button class="btn ghost sm" data-weather-remove="${entry.id}">${i === 0 ? 'Skip' : 'Remove'}</button>
            </div>`).join('') : empty('No forecast.', 'cloud')}
            <div class="row end"><button class="btn ghost sm" data-weather-new-forecast>New forecast</button></div>
            ${ws.mode === 'manual' ? '<p class="muted small">The forecast is not on screen while the weather is set by staff.</p>' : ''}
        `, { iconName: 'cloud' }) : ''}

        ${panel('Time', `
            <div class="time-display">${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}</div>
            <input class="range" aria-label="Hour" type="range" min="0" max="23" step="1" data-model="hour" value="${hour}">
            <div class="row between">
                <div class="preset-row">${[['06:00', 6], ['12:00', 12], ['18:00', 18], ['21:00', 21], ['00:00', 0]].map(([label, h]) => `<button class="chip-btn" data-time-preset="${h}">${label}</button>`).join('')}</div>
                <label class="inline-field">Min <input class="w-xs" type="number" min="0" max="59" required data-model="minute" value="${minute}"></label>
            </div>
            <div class="row end"><button class="btn primary" data-apply-time>${icon('clock')}<span>Set time</span></button></div>
            ${ws ? `<button class="switch-row inline ${ws.frozen ? 'on' : ''}" data-weather-freeze="${ws.frozen ? 'false' : 'true'}">${icon('clock')}<span>Freeze time</span><i></i></button>` : ''}
            <p class="muted small">Server time now: ${String(server.time?.hour ?? 12).padStart(2, '0')}:${String(server.time?.minute ?? 0).padStart(2, '0')}</p>`, { iconName: 'clock' })}

        ${panel('Everyone', `<div class="row">${actionButtons(['server.reviveAll', 'announce'])}</div>`, { iconName: 'users' })}

        ${panel('Events', events.length ? `
            <label class="field"><span>Event</span><select data-model="eventName" data-picker>${optionMarkup(events.map((e) => ({ value: e.name, label: e.label || e.name })), event?.name)}</select></label>
            ${event?.description ? `<p class="muted small">${escapeHtml(event.description)}</p>` : ''}
            ${event?.type === 'client' ? `<label class="field"><span>Target server ID (-1 = everyone)</span><input type="number" min="-1" data-model="eventTarget" value="${escapeHtml(fval('eventTarget', state.selectedId ?? -1))}"></label>` : ''}
            <label class="field"><span>Payload (JSON)</span><textarea class="mono" rows="4" data-model="eventPayload" spellcheck="false">${escapeHtml(fval('eventPayload', JSON.stringify(event?.payload || {}, null, 2)))}</textarea></label>
            <div class="row end"><button class="btn ghost sm" data-event-reset>Reset payload</button><button class="btn primary" data-event-trigger>${icon('zap')}<span>Trigger</span></button></div>
        ` : empty('No events are allowlisted. Add them to Config.AllowedEvents.', 'zap'), { iconName: 'zap', right: chip(`${events.length} allowed`) })}
    </div>`;
}

// ---------------------------------------------------------------------------
// Page: Dev tools (coords + console)
// ---------------------------------------------------------------------------

function renderTools() {
    const tabs = [['coords', 'Coordinates', 'pin', 'menu'], ['console', 'Console', 'terminal', 'console']].filter(([, , , perm]) => can(perm));
    const tab = tabs.some(([id]) => id === state.toolsTab) ? state.toolsTab : 'coords';
    return `
        <nav class="tabs">${tabs.map(([id, label, iconName]) => `<button class="${tab === id ? 'active' : ''}" data-tools-tab="${id}">${icon(iconName)}<span>${label}</span></button>`).join('')}</nav>
        ${tab === 'console' ? renderConsole() : renderCoords()}`;
}

function coordCopyRow(coords) {
    return `<div class="copy-row">${[['vector3', 'vec3'], ['vector4', 'vec4'], ['raw', 'x, y, z'], ['table', 'table'], ['heading', 'heading']]
        .map(([format, label]) => `<button class="chip-btn" data-copy-text="${escapeHtml(coordFormat(coords, format))}">${icon('copy')}${label}</button>`).join('')}</div>`;
}

function renderCoords() {
    const me = playerById(selfId());
    const live = state.coordTool.player || me?.coords || { x: 0, y: 0, z: 0, h: 0 };
    const target = state.coordTool.target || { hit: false };
    const aim = { x: target.x, y: target.y, z: target.z, h: live.h };
    const aimReady = [target.x, target.y, target.z].every((v) => Number.isFinite(Number(v)));

    return `<div class="card-grid two">
        ${panel('My position', `
            <div class="readout">${['x', 'y', 'z', 'h'].map((k) => `<div><span>${k.toUpperCase()}</span><strong>${coordNumber(live[k])}</strong></div>`).join('')}</div>
            <code class="code-line">${escapeHtml(coordFormat(live, 'vector4'))}</code>
            ${coordCopyRow(live)}
            <form class="inline-form" data-inline="favorite">
                <label class="field grow"><span>Save as</span><input data-model="favoriteName" maxlength="48" value="${escapeHtml(fval('favoriteName'))}" placeholder="Name this spot"></label>
                <div class="field-actions"><button class="btn primary" data-favorite-add="player">${icon('star')}<span>Save</span></button></div>
            </form>`, { iconName: 'user', right: live.inVehicle ? chip('In vehicle', 'cyan') : '' })}

        ${panel('Aim finder', `
            <p class="muted small">Turn on the laser, close nothing, and point at a spot. Numbers 1-6 copy formats while the HUD is up.</p>
            <button class="switch-row inline ${state.coordTool.laser ? 'on' : ''}" data-coord-laser="${state.coordTool.laser ? 'false' : 'true'}">${icon('zap')}<span>Laser</span><i></i></button>
            <div class="readout ${target.hit ? 'hit' : ''}">${['x', 'y', 'z'].map((k) => `<div><span>${k.toUpperCase()}</span><strong>${coordNumber(target[k])}</strong></div>`).join('')}<div><span>Hit</span><strong>${target.hit ? 'Yes' : 'No'}</strong></div></div>
            ${coordCopyRow(aim)}
            <div class="row">
                <button class="btn" data-favorite-add="target" ${aimReady ? '' : 'disabled'}>${icon('star')}<span>Save aim point</span></button>
                ${can('teleport') ? `<button class="btn" data-teleport-coords="${escapeHtml(coordsString(aim))}" ${aimReady ? '' : 'disabled'}>${icon('goto')}<span>Teleport there</span></button>` : ''}
            </div>`, { iconName: 'pin' })}

        ${panel('Teleport to coordinates', `
            <form class="inline-form" data-inline="tpcoords">
                <label class="field grow"><span>Paste any format</span><input data-model="tpCoords" value="${escapeHtml(fval('tpCoords'))}" placeholder="vector3(215.8, -810.1, 30.7)  or  215.8 -810.1 30.7"></label>
                <div class="field-actions"><button class="btn primary" data-tp-coords ${can('teleport') ? '' : 'disabled'}>${icon('goto')}<span>Go</span></button></div>
            </form>
            ${(config().teleportPresets || []).length ? `<p class="muted small">Presets</p><div class="preset-row">${config().teleportPresets.map((p) => `<button class="chip-btn" data-teleport-coords="${escapeHtml(coordsString(p.coords || {}))}">${escapeHtml(p.label || p.name)}</button>`).join('')}</div>` : ''}`, { iconName: 'move' })}

        ${panel('Favorites', state.coordFavorites.length ? `<div class="record-list">${state.coordFavorites.map((fav, i) => `
            <article class="record">
                <div><strong>${escapeHtml(fav.name)}</strong><code>${escapeHtml(coordFormat(fav.coords, 'vector4'))}</code></div>
                <div class="record-actions">
                    <button class="icon-btn sm" data-copy-text="${escapeHtml(coordFormat(fav.coords, 'vector4'))}" title="Copy vector4">${icon('copy')}</button>
                    ${can('teleport') ? `<button class="icon-btn sm" data-teleport-coords="${escapeHtml(coordsString(fav.coords))}" title="Teleport">${icon('goto')}</button>` : ''}
                    <button class="icon-btn sm danger" data-favorite-remove="${i}" title="Delete">${icon('trash')}</button>
                </div>
            </article>`).join('')}</div>` : empty('Saved spots show up here. They are stored on this PC only.', 'star'), { iconName: 'star', right: chip(`${state.coordFavorites.length}/40`) })}
    </div>`;
}

function consoleSuggestions() {
    const cfg = config().console || {};
    if (Array.isArray(cfg.suggestions) && cfg.suggestions.length) {
        return cfg.suggestions.map((s) => ({ label: s.label || s.command, template: s.template || s.command || '' })).filter((s) => s.template);
    }
    return (cfg.allowedCommands || []).map((c) => ({ label: c, template: `${c} ` }));
}

function consoleHistory() {
    return (state.snapshot?.actionLogs || []).filter((l) => l.action === 'Console Command' && l.detail).map((l) => String(l.detail));
}

function renderConsole() {
    const serverLogs = state.snapshot.serverConsoleLogs || [];
    const cfg = config().console || {};
    if (cfg.enabled === false) return empty('The console is disabled in config.', 'terminal');
    return `<div class="console-page">
        ${panel('Server console', `
            <div class="terminal" data-scroll-key="terminal" data-stick>
                ${serverLogs.slice(0, 120).reverse().map((log) => `<div class="term-line ${escapeHtml(log.level || 'info')}"><time>${escapeHtml(formatTime(log.time))}</time><b>${escapeHtml(log.source || 'server')}</b><span>${escapeHtml(log.message || '')}</span></div>`).join('') || '<div class="term-line muted">No output yet.</div>'}
            </div>
            <form class="console-line" data-inline="console">
                <span class="prompt">&gt;</span>
                <input id="consoleInput" data-model="consoleCommand" value="${escapeHtml(fval('consoleCommand'))}" placeholder="${can('consoleAll') ? 'Any server command' : `Allowed: ${escapeHtml((cfg.allowedCommands || []).join(', '))}`}" autocomplete="off" spellcheck="false">
                <button class="btn primary" data-console-run>${icon('terminal')}<span>Run</span></button>
            </form>
            <p class="muted small">Enter runs · Tab completes · ↑/↓ history</p>`, { className: 'console-main', iconName: 'terminal', right: chip(can('consoleAll') ? 'Full access' : 'Allowlist only', can('consoleAll') ? 'red' : 'amber') })}
        ${panel('Shortcuts', `<div class="mini-list">${consoleSuggestions().map((s) => `<button class="shortcut" data-console-fill="${escapeHtml(s.template)}"><strong>${escapeHtml(s.label)}</strong><code>${escapeHtml(s.template)}</code></button>`).join('')}</div>`, { iconName: 'zap' })}
    </div>`;
}

// ---------------------------------------------------------------------------
// Page: Staff
// ---------------------------------------------------------------------------

function renderStaff() {
    const roster = players().filter(isStaff).sort((a, b) => Number(b.duty) - Number(a.duty));
    const perms = Object.entries(state.snapshot.self?.permissions || {}).filter(([k]) => !['consoleAll', 'all'].includes(k)).sort((a, b) => a[0].localeCompare(b[0]));
    const allowed = perms.filter(([, v]) => v || can('all')).length;
    const label = (key) => String(key).replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

    return `<div class="card-grid two">
        ${panel('Staff online', roster.length ? `<div class="mini-list">${roster.map((p) => `
            <button class="player-row ${Number(p.id) === Number(state.selectedId) ? 'active' : ''}" data-select="${p.id}">
                ${playerAvatar(p, 'sm')}
                <span class="player-row-main"><strong>${escapeHtml(playerName(p))}</strong><small>#${p.id}</small></span>
                ${playerTags(p).slice(0, 2).map(staffTagMarkup).join('')}
                ${chip(p.duty ? 'On duty' : 'Off duty', p.duty ? 'mint' : '')}
            </button>`).join('')}</div>` : empty('No staff online (tagged or on duty).', 'shield'), {
            iconName: 'shield',
            right: actionButton('duty.toggle', { size: 'xs', label: state.snapshot.self?.duty ? 'Go off duty' : 'Go on duty', variant: state.snapshot.self?.duty ? 'ghost' : 'primary' })
        })}

        ${panel('Your permissions', `
            ${can('all') ? `<p class="callout mint">${icon('shield')} You have full access.</p>` : ''}
            <div class="perm-grid">${perms.map(([key, value]) => `<span class="perm ${value || can('all') ? 'yes' : 'no'}">${icon(value || can('all') ? 'shield' : 'ban')}${escapeHtml(label(key))}</span>`).join('')}</div>`,
        { iconName: 'key', right: chip(`${allowed}/${perms.length}`) })}

        ${can('manageAdmins') ? panel('Staff tags', `
            <p class="muted small">Gives the target a coloured tag in this menu. Discord role tags are added automatically.</p>
            ${selectedPlayer() ? `<div class="row">${playerAvatar(selectedPlayer(), 'sm')}<strong>#${selectedPlayer().id} ${escapeHtml(playerName(selectedPlayer()))}</strong>${playerTags(selectedPlayer()).map(staffTagMarkup).join('')}</div>` : ''}
            <div class="row">${actionButtons(['staff.tagSet', 'staff.tagClear'], { size: 'sm' })}</div>`, { iconName: 'tag', right: '<button class="btn ghost sm" data-pick-player="staff">Choose player</button>' }) : ''}

        ${panel('Staff activity', (() => {
            const logs = (state.snapshot.actionLogs || []).filter((l) => ['Duty Toggle', 'Set Staff Tag', 'Clear Staff Tag', 'Admin Chat', 'Announcement', 'Trigger Event', 'Console Command', 'Denied', 'Blocked Self Target'].includes(l.action));
            return logs.length ? `<div class="log-list">${logs.slice(0, 15).map(logRow).join('')}</div>` : empty('Nothing yet.', 'history');
        })(), { iconName: 'history' })}
    </div>`;
}

// ---------------------------------------------------------------------------
// Render loop
// ---------------------------------------------------------------------------

function captureScroll() {
    const positions = {};
    els.content.querySelectorAll('[data-scroll-key]').forEach((el) => {
        // A stuck-to-bottom log that is still at the bottom is left out, so it follows new lines.
        if (el.hasAttribute('data-stick') && el.scrollHeight - el.scrollTop - el.clientHeight < 24) return;
        positions[el.dataset.scrollKey] = el.scrollTop;
    });
    return positions;
}

function render(options = {}) {
    if (state.field) return;
    if (!state.snapshot) state.snapshot = demoSnapshot();
    syncSelectedPlayer();
    closeSelectPicker();

    const page = PAGES.find((p) => p.id === state.view);
    if (!page || !can(page.perm)) state.view = 'dashboard';

    const preserve = options.preserveScroll === true;
    const contentScroll = preserve ? els.content.scrollTop : 0;
    const nested = preserve ? captureScroll() : {};
    if (options.resetProfile) delete nested.profile;
    if (options.resetList) delete nested['player-list'];
    const active = document.activeElement;
    const focusKey = active && els.content.contains(active) ? (active.dataset.model || active.dataset.modelState || active.id) : null;
    const selection = focusKey && typeof active.selectionStart === 'number' ? [active.selectionStart, active.selectionEnd] : null;

    renderNav();
    renderChrome();
    renderSelfCard();

    const views = {
        self: renderSelfTools,
        logs: renderLogs,
        dashboard: renderDashboard,
        players: renderPlayers,
        live: renderLive,
        map: renderMap,
        moderation: renderModeration,
        comms: renderComms,
        spawner: renderSpawner,
        housing: typeof renderHousing === 'function' ? renderHousing : () => empty('Housing module failed to load.', 'house'),
        world: renderWorld,
        tools: renderTools,
        staff: renderStaff
    };
    // The fade-in only plays when the page changes, not on every live refresh.
    const entering = renderedView !== state.view;
    renderedView = state.view;
    // Keep the already-loaded map image node across rebuilds so it is not re-decoded (that was the flash on the dashboard).
    const keptMap = els.content.querySelector('.map-layer > .map-image');
    els.content.innerHTML = `<div class="page page-${state.view}${entering ? ' page-enter' : ''}">${views[state.view]()}</div>`;
    const freshMap = els.content.querySelector('.map-layer > .map-image');
    if (keptMap && freshMap && keptMap.getAttribute('src') === freshMap.getAttribute('src')) freshMap.replaceWith(keptMap);

    updateRemoteFeedPolling();
    updateSnapshotPolling();

    els.content.querySelectorAll('[data-stick]').forEach((el) => { el.scrollTop = el.scrollHeight; });

    if (preserve) {
        els.content.scrollTop = contentScroll;
        els.content.querySelectorAll('[data-scroll-key]').forEach((el) => {
            if (nested[el.dataset.scrollKey] != null) el.scrollTop = nested[el.dataset.scrollKey];
        });
    }
    if (focusKey) {
        const restored = els.content.querySelector(`[data-model="${focusKey}"], [data-model-state="${focusKey}"], #${CSS.escape(focusKey)}`);
        if (restored) {
            restored.focus({ preventScroll: true });
            if (selection && typeof restored.setSelectionRange === 'function') {
                try { restored.setSelectionRange(selection[0], selection[1]); } catch (_) { /* number inputs */ }
            }
        }
    }
}

function requestSnapshot() {
    if (state.open && ['dashboard', 'map'].includes(state.view)) nui('refresh');
}

function updateSnapshotPolling() {
    const wanted = state.open && ['dashboard', 'map'].includes(state.view);
    if (!wanted) {
        clearInterval(snapshotTimer);
        snapshotTimer = null;
        return;
    }
    if (!snapshotTimer) snapshotTimer = setInterval(requestSnapshot, TRACKER_SNAPSHOT_INTERVAL);
}

// ---------------------------------------------------------------------------
// Overlays outside the menu (spectate / noclip HUD, coord HUD)
// ---------------------------------------------------------------------------

function renderSpectateOverlay() {
    const mode = state.mode || {};
    const active = state.spectate.active || mode.control || mode.noclip || mode.controlledBy;
    if (!active || state.field) {
        els.spectateOverlay.hidden = true;
        els.spectateOverlay.innerHTML = '';
        return;
    }
    const targetId = state.spectate.target || mode.controlTarget;
    const player = playerById(targetId);
    const title = mode.noclip ? 'Noclip' : mode.controlledBy ? 'Staff control' : mode.control ? 'Remote control' : 'Spectating';
    const name = mode.noclip ? `${mode.godmode ? 'God' : 'Mortal'} · ${mode.invisible ? 'Invisible' : 'Visible'} · Speed ${mode.noclipSpeedValue || mode.noclipSpeed || 1}`
        : mode.controlledBy ? `A staff member (#${mode.controlledBy}) is controlling you`
            : `#${targetId ?? '?'} ${state.spectate.name || playerName(player)}`;
    const keys = mode.noclip || mode.control
        ? [['WASD', 'Move'], ['Shift', 'Fast'], ['Alt', 'Slow'], ['E/Q', 'Up/Down'], ...(mode.noclip ? [['Wheel', 'Speed']] : []), mode.control ? ['Esc', 'Stop'] : ['Menu', 'Toggle off']]
        : mode.controlledBy ? [] : [['Esc', 'Stop spectating']];
    const health = player?.health ?? state.spectate.health;
    const armor = player?.armor ?? state.spectate.armor;

    els.spectateOverlay.hidden = false;
    els.spectateOverlay.innerHTML = `
        <section class="hud-card">
            <header><i class="live-dot"></i><strong>${escapeHtml(title)}</strong></header>
            <p>${escapeHtml(name)}</p>
            ${(state.spectate.active || mode.control) && health != null ? `<div class="hud-bars">${meter('HP', health, 'mint')}${meter('Armor', armor, 'cyan')}</div>` : ''}
            ${keys.length ? `<div class="hud-keys">${keys.map(([k, t]) => `<span><kbd>${escapeHtml(k)}</kbd>${escapeHtml(t)}</span>`).join('')}</div>` : ''}
        </section>`;
}

function renderCoordOverlay() {
    els.coordOverlay.hidden = !state.coordOverlay;
    if (!state.coordOverlay) {
        els.coordOverlay.innerHTML = '';
        return;
    }
    const p = state.coordTool.player || { x: 0, y: 0, z: 0, h: 0 };
    const t = state.coordTool.target || { hit: false };
    els.coordOverlay.innerHTML = `
        <section class="hud-card coord-hud">
            <header><i class="live-dot ${t.hit ? '' : 'idle'}"></i><strong>Coordinate finder</strong><small>${t.hit ? 'Target hit' : 'Aiming'}</small></header>
            <div class="readout">${['x', 'y', 'z', 'h'].map((k) => `<div><span>${k.toUpperCase()}</span><strong>${coordNumber(p[k])}</strong></div>`).join('')}</div>
            <code>${escapeHtml(coordFormat(p, 'vector4'))}</code>
            <code class="aim">aim ${escapeHtml(coordFormat({ ...t, h: p.h }, 'vector3'))}</code>
            <div class="hud-keys">${[['1', 'vec3'], ['2', 'vec4'], ['3', 'aim vec3'], ['4', 'aim vec4'], ['5', 'table'], ['6', 'heading'], ['Esc', 'close']].map(([k, l]) => `<span><kbd>${k}</kbd>${l}</span>`).join('')}</div>
        </section>`;
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

function setModel(key, value, rerender = true) {
    state.form[key] = value;
    if (rerender) render({ preserveScroll: true });
}

// Inline forms collect their values from state.form, so re-renders never lose typing.
function inlineValues(id) {
    const reason = String(fval('modReason')).trim();
    const map = {
        'item.give': { item: fval('profileItem'), amount: Number(fval('profileAmount', 1)) },
        'item.remove': { item: fval('profileItem'), amount: Number(fval('profileAmount', 1)) },
        'player.giveWeapon': { weapon: fval('profileWeapon'), ammo: Number(fval('profileAmmo', 120)) },
        'money.add': { account: fval('moneyAccount', 'cash'), amount: Number(fval('moneyAmount')) },
        'money.remove': { account: fval('moneyAccount', 'cash'), amount: Number(fval('moneyAmount')) },
        'money.set': { account: fval('moneyAccount', 'cash'), amount: Number(fval('moneyAmount')) },
        'player.warn': { reason },
        'player.kick': { reason },
        'player.jail': { reason, minutes: Number(fval('jailMinutes', 15)) },
        'player.ban': { reason, duration: Number(fval('banDuration', 1440)) }
    };
    return map[id];
}

async function runInline(id) {
    const def = ACTIONS[id];
    const player = selectedPlayer();
    const values = inlineValues(id);
    if (!def || !player || !values) return;

    if ('item' in values && !values.item.trim()) return toast('Type or pick an item first.', 'warning');
    if ('weapon' in values && !values.weapon.trim()) return toast('Type or pick a weapon first.', 'warning');
    if ('reason' in values) {
        const field = els.content.querySelector('[data-model="modReason"]');
        if (!values.reason || values.reason.length > field.maxLength) {
            field.focus();
            return toast(values.reason ? `Limit the reason to ${field.maxLength} characters.` : 'Write a reason or choose a preset.', 'warning');
        }
        if (id === 'player.jail' && !els.content.querySelector('[data-model="jailMinutes"]').reportValidity()) return;
    }

    if (def.danger || id === 'money.set') {
        const length = BAN_DURATIONS.find((d) => d.value === values.duration);
        const account = ACCOUNTS.find((a) => a.value === values.account);
        const message = account ? `Replace the ${account.label.toLowerCase()} balance of ${formatMoney(player.money?.[values.account])} with ${formatMoney(values.amount)}?`
            : `${length ? `Ban length · ${length.label}\n` : ''}${values.reason}`;
        if (!await showForm({ title: def.label, iconName: def.icon, player, message, danger: true, submitText: account ? 'Set balance' : def.label })) return;
    }
    if (!stillOnline(player)) return;
    const result = await runAction(id, { targetId: player.id, values });
    if (result?.ok !== false && 'reason' in values && Number(state.selectedId) === Number(player.id)) {
        state.form.modReason = '';
        render({ preserveScroll: true });
    }
}

function validSpawnerFields() {
    for (const field of els.content.querySelectorAll('.spawner-form input[required]')) {
        if (field.value.trim() && field.validity.valid) continue;
        field.focus();
        const name = field.labels[0].textContent.trim().toLowerCase();
        toast(field.type === 'number'
            ? `Enter a whole number from ${field.min} to ${field.max} for ${name}.`
            : `Choose from the list or enter the ${name}.`, 'warning');
        return false;
    }
    return true;
}

async function confirmRecipient(target, options) {
    const player = playerById(target) || (target === selfId() ? state.snapshot.self : null);
    if (!player) return false;
    const { id, citizenid, name } = player;
    if ((await showForm({ ...options, player })) === null) return false;
    if (recipientId() !== target || (target !== selfId() && !stillOnline({ id, citizenid, name }))) {
        toast('The recipient changed. Choose a player and try again.', 'warning');
        return false;
    }
    return true;
}

async function runSpawn(id) {
    const target = recipientId();
    if (target == null) return toast('Choose a player or select Me first.', 'warning');
    if (id === 'player.clearWeapons') {
        const confirmed = await confirmRecipient(target, {
            title: 'Clear all weapons?', iconName: 'trash', danger: true,
            message: 'This removes every weapon the player is carrying.', submitText: 'Clear all weapons'
        });
        if (!confirmed) return;
        action(id, { target });
    } else {
        if (!validSpawnerFields()) return;
        let values;
        if (id === 'player.setPed') values = { model: String(fval('pedModel')).trim() };
        else if (id === 'player.giveWeapon') values = { weapon: String(fval('weaponName')).trim(), ammo: fval('weaponAmmo', 120) };
        else values = { item: String(fval('itemName')).trim(), amount: fval('itemAmount', 1) };
        action(id, { ...ACTIONS[id].payload(values), target });
    }
    rememberRecent(id);
}

async function runVehicle(id) {
    const target = recipientId();
    if (target == null) return toast('Choose a player or select Me first.', 'warning');
    if (!validSpawnerFields()) return;
    const model = String(fval('vehicleModel')).trim();
    const plate = String(fval('vehiclePlate')).trim();
    if (id === 'vehicle.giveOwned') {
        const confirmed = await confirmRecipient(target, {
            title: 'Give vehicle ownership?', iconName: 'key', submitText: 'Give ownership',
            message: `Add ${model} with ${plate ? `plate ${plate}` : 'a random plate'} to this player’s owned vehicles?`
        });
        if (!confirmed) return;
        action(id, { model, plate, garage: '', target });
    } else {
        const payload = { model, plate };
        action(id, id === 'vehicle.spawn' ? payload : { ...payload, target });
    }
    rememberRecent(id);
}

function sendAdminChat() {
    const message = String(fval('adminChat')).trim();
    if (!message) return;
    action('admin.chat', { message });
    state.form.adminChat = '';
    render({ preserveScroll: true });
}

function addNote() {
    const note = String(fval('noteText')).trim();
    if (!note) return;
    action('player.noteAdd', { note });
    state.form.noteText = '';
    render({ preserveScroll: true });
}

function runConsole() {
    const command = String(fval('consoleCommand')).trim();
    if (!command) return;
    action('console.execute', { command });
    state.form.consoleCommand = '';
    state.consoleHistoryIndex = -1;
    render({ preserveScroll: true });
}

function completeConsole(input) {
    const value = input.value || '';
    if (/\s/.test(value)) return;
    const match = consoleSuggestions().find((s) => s.template.toLowerCase().startsWith(value.toLowerCase()));
    if (!match) return;
    input.value = match.template;
    state.form.consoleCommand = match.template;
}

function warningById(id) {
    const player = selectedPlayer();
    return (player?.warnings || []).map((w, i) => ({ ...w, _id: w.id || `legacy:${w.time || 0}:${i + 1}:${w.reason || ''}` })).find((w) => String(w._id) === String(id)) || null;
}

function noteById(id) {
    return (selectedPlayer()?.notes || []).find((n) => String(n.id) === String(id)) || null;
}

const clickHandlers = [
    ['[data-map-zoom]', (el) => {
        const mode = el.dataset.mapZoom;
        if (mode === 'reset') {
            Object.assign(state.blipMap, { zoom: 1, x: 0, y: 0 });
            applyMapTransform();
        } else {
            setMapZoom(state.blipMap.zoom + (mode === 'in' ? 0.5 : -0.5));
        }
    }],
    ['[data-map-center]', () => {
        const target = selectedPlayer() || playerById(selfId());
        if (target) centerMapOn(target.coords);
    }],
    ['[data-map-focus]', (el) => centerMapOn(coordsFromString(el.dataset.mapFocus))],
    ['[data-pin-tool]', (el) => changeToolPin(el.dataset.pinTool)],
    ['[data-run]', (el) => {
        if (els.quickMenu.contains(el)) {
            setQuickMenu(false);
            els.quickBtn.focus();
        }
        runAction(el.dataset.run, { targetId: el.dataset.target });
    }],
    ['[data-bulk-pick]', (el) => {
        if (state.bulk.running) return;
        toggleBulkPick(el.dataset.bulkPick);
        render({ preserveScroll: true });
    }],
    ['[data-bulk-mode]', () => {
        state.bulk = { on: !state.bulk.on, ids: [] };
        render({ preserveScroll: true });
    }],
    ['[data-bulk-all]', () => {
        state.bulk.ids = filteredPlayers().map((p) => Number(p.id));
        render({ preserveScroll: true });
    }],
    ['[data-bulk-clear]', () => {
        state.bulk.ids = [];
        render({ preserveScroll: true });
    }],
    ['[data-bulk-run]', (el) => runBulk(el.dataset.bulkRun)],
    ['[data-profile]', (el) => openProfile(el.dataset.profile, el.dataset.gotoTab)],
    ['[data-select]', (el) => {
        if (el.closest('[data-map-viewport]') || state.view === 'live' || state.view === 'map') {
            selectPlayer(el.dataset.select);
            if (el.closest('.map-list')) centerMapOn(selectedPlayer()?.coords);
            return;
        }
        openProfile(el.dataset.select, el.dataset.gotoTab);
    }],
    ['[data-show-map]', () => {
        setView('map');
        centerMapOn(selectedPlayer()?.coords);
    }],
    ['[data-view]', (el) => setView(el.dataset.view)],
    ['[data-roster-sort]', (el) => changeRosterSort(el.dataset.rosterSort)],
    ['[data-pick-player]', (el) => pickPlayer(el.dataset.pickPlayer)],
    ['[data-focus-search]', () => document.getElementById('playerSearch')?.focus()],
    ['[data-clear-target]', () => selectPlayer(null)],
    ['[data-show-players]', (el) => {
        state.playerFilter = el.dataset.showPlayers;
        state.playerSearch = '';
        setView('players');
    }],
    ['[data-quick-group]', (el) => {
        state.quickGroup = el.dataset.quickGroup;
        render({ preserveScroll: true });
    }],
    ['[data-profile-tab]', (el) => {
        state.profileTab = el.dataset.profileTab;
        state.actionSearch = '';
        state.actionGroup = 'all';
        render({ preserveScroll: true, resetProfile: true });
    }],
    ['[data-action-group]', (el) => {
        state.actionGroup = el.dataset.actionGroup;
        state.actionSearch = '';
        render({ preserveScroll: true, resetProfile: true });
    }],
    ['[data-player-filter]', (el) => {
        state.playerFilter = el.dataset.playerFilter;
        render({ preserveScroll: true, resetList: true });
    }],
    ['[data-pack-filter]', (el) => {
        const search = el.dataset.packFilter;
        state.form[search + 'Page'] = 1;
        setModel(search + 'Addons', el.dataset.mode === 'addons');
    }],
    ['[data-spawner-tab]', (el) => {
        state.spawnerTab = el.dataset.spawnerTab;
        render();
    }],
    ['[data-tools-tab]', (el) => {
        state.toolsTab = el.dataset.toolsTab;
        render();
    }],
    ['[data-map-list]', (el) => {
        state.mapList = el.dataset.mapList;
        render({ preserveScroll: true });
    }],
    ['[data-set-model]', (el) => setModel(el.dataset.setModel, /^-?\d+$/.test(el.dataset.value) && !el.classList.contains('browser-item') ? Number(el.dataset.value) : el.dataset.value)],
    ['[data-inline-run]', (el) => {
        const form = el.closest('form');
        if (!form || form.reportValidity()) runInline(el.dataset.inlineRun);
    }],
    ['[data-spawn]', (el) => runSpawn(el.dataset.spawn)],
    ['[data-vehicle-run]', (el) => runVehicle(el.dataset.vehicleRun)],
    ['[data-storage-run]', (el) => {
        const id = el.dataset.storageRun;
        const value = String(fval(id === 'inventory.openStash' ? 'stashId' : 'trunkPlate')).trim();
        if (!value) return toast('Fill in the field first.', 'warning');
        runAction(id, { values: id === 'inventory.openStash' ? { stash: value } : { plate: value } });
    }],
    ['[data-reason-preset]', (el) => {
        const current = String(fval('modReason')).trim();
        const reason = current ? `${current} - ${el.dataset.reasonPreset}` : el.dataset.reasonPreset;
        const field = els.content.querySelector('[data-model="modReason"]');
        if (reason.length > field.maxLength) return toast('The reason is too long for another preset.', 'warning');
        setModel('modReason', reason);
    }],
    ['[data-copy-text]', (el) => copyText(el.dataset.copyText)],
    ['[data-teleport-coords]', (el) => action('player.teleportCoords', coordsFromString(el.dataset.teleportCoords))],
    ['[data-tp-coords]', () => {
        const raw = String(fval('tpCoords')).trim();
        if (!raw) return toast('Paste some coordinates first.', 'warning');
        action('player.teleportCoords', coordsFromString(raw));
    }],
    ['[data-favorite-add]', (el) => {
        const source = el.dataset.favoriteAdd;
        const coords = source === 'target'
            ? { ...state.coordTool.target, h: state.coordTool.player?.h }
            : (state.coordTool.player || playerById(selfId())?.coords);
        if (!coords) return;
        addFavorite(String(fval('favoriteName')).trim() || `${source === 'target' ? 'Aim' : 'Spot'} ${state.coordFavorites.length + 1}`, coords);
        state.form.favoriteName = '';
        toast('Saved to favorites.', 'success');
        render({ preserveScroll: true });
    }],
    ['[data-favorite-remove]', (el) => {
        state.coordFavorites.splice(Number(el.dataset.favoriteRemove), 1);
        store(STORAGE_FAVORITES, state.coordFavorites);
        render({ preserveScroll: true });
    }],
    ['[data-coord-laser]', (el) => {
        state.coordTool.laser = el.dataset.coordLaser === 'true';
        nui('coordTool', { laser: state.coordTool.laser });
        render({ preserveScroll: true });
    }],
    ['[data-weather]', (el) => action('server.weather', { weather: el.dataset.weather, minutes: Number(fval('weatherMinutes', 30)) })],
    ['[data-weather-length]', (el) => {
        state.form.weatherMinutes = Number(el.dataset.weatherLength);
        render({ preserveScroll: true });
    }],
    ['[data-weather-control]', (el) => action('server.weatherControl', { name: el.dataset.weatherControl })],
    ['[data-weather-new-forecast]', async () => {
        const values = await showForm({
            title: 'New forecast',
            iconName: 'cloud',
            message: 'Replaces every entry in the forecast.',
            fields: [{
                id: 'season', label: 'What season is it?', type: 'select', required: true,
                options: [['spring', 'Spring'], ['summer', 'Summer'], ['autumn', 'Autumn'], ['winter', 'Winter (can snow)']].map(([value, label]) => ({ value, label })),
                value: state.snapshot.server?.weatherState?.season || 'spring'
            }],
            submitText: 'Make forecast'
        });
        if (values) action('server.weatherControl', { name: 'regenerate', season: values.season });
    }],
    ['[data-weather-remove]', (el) => action('server.weatherControl', { name: 'remove', id: Number(el.dataset.weatherRemove) })],
    ['[data-weather-freeze]', (el) => action('server.weatherControl', { name: 'freeze', state: el.dataset.weatherFreeze === 'true' })],
    ['[data-blackout]', (el) => action('server.blackout', { state: el.dataset.blackout === 'true' })],
    ['[data-time-preset]', (el) => {
        state.form.hour = Number(el.dataset.timePreset);
        state.form.minute = 0;
        render({ preserveScroll: true });
    }],
    ['[data-apply-time]', () => {
        if (!els.content.querySelector('[data-model="minute"]').reportValidity()) return;
        const server = state.snapshot.server || {};
        action('server.time', { hour: Number(fval('hour', server.time?.hour ?? 12)), minute: Number(fval('minute', server.time?.minute ?? 0)) });
    }],
    ['[data-event-reset]', () => {
        delete state.form.eventPayload;
        render({ preserveScroll: true });
    }],
    ['[data-event-trigger]', () => {
        const events = config().events || [];
        const event = events.find((e) => e.name === fval('eventName', events[0]?.name)) || events[0];
        if (!event) return;
        let payload = {};
        const raw = String(fval('eventPayload', JSON.stringify(event.payload || {}))).trim();
        if (raw) {
            try {
                payload = JSON.parse(raw);
            } catch (_) {
                return toast('Payload is not valid JSON.', 'error');
            }
        }
        action('event.trigger', { eventName: event.name, target: Number(fval('eventTarget', state.selectedId ?? -1)), payload });
    }],
    ['[data-console-run]', () => runConsole()],
    ['[data-console-fill]', (el) => {
        state.form.consoleCommand = el.dataset.consoleFill;
        render({ preserveScroll: true });
        document.getElementById('consoleInput')?.focus();
    }],
    ['[data-admin-chat-send]', () => sendAdminChat()],
    ['[data-chat-template]', (el) => {
        state.form.adminChat = el.dataset.chatTemplate;
        render({ preserveScroll: true });
        document.getElementById('adminChatInput')?.focus();
    }],
    ['[data-announce-send]', async () => {
        const message = String(fval('announceText')).trim();
        if (!message) return toast('Write the announcement first.', 'warning');
        if (!(await confirmDialog(`Send to every player?\n\n"${message}"`, { title: 'Announcement', confirmText: 'Announce' }))) return;
        action('announce', { message });
        state.form.announceText = '';
        render({ preserveScroll: true });
    }],
    ['[data-note-add]', () => addNote()],
    ['[data-note-edit]', async (el) => {
        const note = noteById(el.dataset.noteEdit);
        if (!note) return;
        const value = await promptDialog({ title: 'Edit note', label: 'Note', defaultValue: note.note });
        if (value?.trim()) action('player.noteEdit', { noteId: note.id, note: value.trim() });
    }],
    ['[data-note-delete]', async (el) => {
        const note = noteById(el.dataset.noteDelete);
        if (note && await confirmDialog('Delete this note?', { title: 'Delete note', confirmText: 'Delete', danger: true })) action('player.noteDelete', { noteId: note.id });
    }],
    ['[data-warning-edit]', async (el) => {
        const warning = warningById(el.dataset.warningEdit);
        if (!warning) return;
        const value = await promptDialog({ title: 'Edit warning', label: 'Reason', defaultValue: warning.reason });
        if (value?.trim()) action('player.warnEdit', { warningId: warning._id, reason: value.trim() });
    }],
    ['[data-warning-delete]', async (el) => {
        const warning = warningById(el.dataset.warningDelete);
        if (warning && await confirmDialog('Delete this warning?', { title: 'Delete warning', confirmText: 'Delete', danger: true })) action('player.warnDelete', { warningId: warning._id });
    }],
    ['[data-unban]', async (el) => {
        if (await confirmDialog('Lift this ban?', { title: 'Unban', confirmText: 'Unban' })) action('ban.remove', { banId: el.dataset.unban });
    }],
    ['[data-clear-notifications]', () => {
        state.notifications = [];
        renderNotificationCenter();
    }]
];

function bindEvents() {
    document.body.addEventListener('click', (event) => {
        if (state.blipMap.moved) {
            state.blipMap.moved = false;
            return;
        }
        const target = event.target instanceof Element ? event.target : null;
        if (!target || target.closest('#wheel, .dialog-backdrop, .palette-backdrop, .select-picker')) return;
        for (const [selector, handler] of clickHandlers) {
            const el = target.closest(selector);
            if (el && !el.disabled) {
                if (el.closest('form') && el.tagName === 'BUTTON') event.preventDefault();
                handler(el);
                return;
            }
        }
    });

    // Searchable picker for <select data-picker>.
    document.body.addEventListener('mousedown', (event) => {
        const select = event.target instanceof Element ? event.target.closest('select[data-picker]') : null;
        if (!select) return;
        event.preventDefault();
        openSelectPicker(select);
    }, true);
    window.addEventListener('keydown', (event) => {
        if (!state.open && !state.field) return;
        if (activeDialog || activePicker || palette || event.defaultPrevented) return;
        const key = event.key.toUpperCase();
        const menuKey = String(state.snapshot?.config?.menuKey || 'F10').toUpperCase();
        const fieldKey = String(fieldSession?.key || state.snapshot?.config?.fieldKey || 'F11').toUpperCase();
        if ((key === menuKey || key === fieldKey) && /^F\d{1,2}$/.test(key)) {
            event.preventDefault();
            if (event.repeat) return;
            if (state.field) {
                if (key === fieldKey) closeWheel();
                else if (!fieldSession.limited) fieldToPanel();
            } else if (key === fieldKey) {
                nui('openField');
            } else {
                nui('close');
            }
            return;
        }
        if (state.field) fieldControls.onKeyDown(event);
    }, true);
    document.body.addEventListener('keydown', (event) => {
        const select = event.target instanceof Element ? event.target.closest('select[data-picker]') : null;
        if (select && ['Enter', ' ', 'ArrowDown'].includes(event.key)) {
            event.preventDefault();
            openSelectPicker(select);
        }
    }, true);

    // Two-way binding for page inputs.
    els.content.addEventListener('input', (event) => {
        const el = event.target;
        if (el.dataset.modelState) {
            state[el.dataset.modelState] = el.value;
            const searchingActions = el.dataset.modelState === 'actionSearch';
            if (searchingActions) state.actionGroup = 'all';
            render({ preserveScroll: true, resetList: !searchingActions, resetProfile: searchingActions });
            return;
        }
        if (!el.dataset.model) return;
        state.form[el.dataset.model] = el.type === 'number' || el.type === 'range' ? (el.value === '' ? '' : Number(el.value)) : el.value;
        if (['itemSearch', 'weaponSearch', 'vehicleSearch', 'pedSearch'].includes(el.dataset.model)) {
            state.form[el.dataset.model + 'Page'] = 1;
            render({ preserveScroll: true });
        } else if (el.dataset.model === 'hour' || el.dataset.model === 'minute') {
            const time = state.snapshot.server?.time || {};
            els.content.querySelector('.time-display').textContent = [fval('hour', time.hour ?? 12), fval('minute', time.minute ?? 0)]
                .map((value) => String(value).padStart(2, '0')).join(':');
        } else if (['banSearch', 'chatSearch', 'logSearch'].includes(el.dataset.model)) {
            render({ preserveScroll: true });
        }
    });
    els.content.addEventListener('change', (event) => {
        const el = event.target;
        if (el.tagName === 'SELECT' && el.dataset.model) {
            state.form[el.dataset.model] = el.value;
            if (el.dataset.model === 'eventName') delete state.form.eventPayload;
            render({ preserveScroll: true });
        }
    });

    // Enter in inline forms runs their primary button.
    els.content.addEventListener('submit', (event) => event.preventDefault());
    els.content.addEventListener('keydown', (event) => {
        const el = event.target;
        if (el.id === 'consoleInput') {
            if (event.key === 'Enter') {
                event.preventDefault();
                runConsole();
            } else if (event.key === 'Tab') {
                event.preventDefault();
                completeConsole(el);
            } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                const history = consoleHistory();
                if (!history.length) return;
                event.preventDefault();
                state.consoleHistoryIndex = event.key === 'ArrowUp'
                    ? Math.min(history.length - 1, state.consoleHistoryIndex + 1)
                    : Math.max(-1, state.consoleHistoryIndex - 1);
                el.value = state.consoleHistoryIndex === -1 ? '' : history[state.consoleHistoryIndex];
                state.form.consoleCommand = el.value;
            }
            return;
        }
        if (event.key !== 'Enter' || event.shiftKey || el.tagName === 'BUTTON') return;
        if (el.id === 'playerSearch') {
            event.preventDefault();
            const matches = filteredPlayers();
            const match = matches.find((p) => p === selectedPlayer()) || matches[0];
            if (match && !state.bulk.on) {
                openProfile(match.id);
                document.querySelector('.player-list .active')?.focus();
            }
            return;
        }
        const form = el.closest('[data-inline]');
        if (!form) return;
        event.preventDefault();
        const kind = form.dataset.inline;
        if (kind === 'adminChat') return sendAdminChat();
        if (kind === 'note') return addNote();
        form.querySelector('.btn.primary')?.click();
    });

    // Map drag + wheel zoom.
    document.body.addEventListener('pointerdown', (event) => {
        const viewport = event.target instanceof Element ? event.target.closest('[data-map-viewport]') : null;
        if (!viewport || event.target.closest('button, .map-pop, .map-controls, .map-legend')) return;
        Object.assign(state.blipMap, { dragging: true, moved: false, startX: event.clientX, startY: event.clientY, originX: state.blipMap.x, originY: state.blipMap.y });
        viewport.setPointerCapture?.(event.pointerId);
    });
    document.body.addEventListener('pointermove', (event) => {
        if (!state.blipMap.dragging) return;
        const dx = event.clientX - state.blipMap.startX;
        const dy = event.clientY - state.blipMap.startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) state.blipMap.moved = true;
        state.blipMap.x = state.blipMap.originX + dx;
        state.blipMap.y = state.blipMap.originY + dy;
        constrainMap();
        applyMapTransform();
    });
    const endDrag = () => {
        state.blipMap.dragging = false;
        setTimeout(() => { state.blipMap.moved = false; }, 0);
    };
    document.body.addEventListener('pointerup', endDrag);
    document.body.addEventListener('pointercancel', endDrag);
    document.body.addEventListener('wheel', (event) => {
        const viewport = event.target instanceof Element ? event.target.closest('[data-map-viewport]') : null;
        if (!viewport) return;
        event.preventDefault();
        setMapZoom(state.blipMap.zoom + (event.deltaY < 0 ? 0.4 : -0.4), event.clientX, event.clientY);
    }, { passive: false });

    document.body.addEventListener('error', (event) => {
        if (event.target?.classList?.contains('map-image')) useNextMapAsset(event.target);
    }, true);

    document.addEventListener('pointerdown', (event) => {
        if (state.notificationOpen && !event.target.closest('#notificationBtn, #notificationCenter')) {
            state.notificationOpen = false;
            renderNotificationCenter();
        }
    });
    els.paletteBtn.addEventListener('click', () => openPalette());
    els.quickBtn.addEventListener('click', () => setQuickMenu(els.quickMenu.hidden));
    document.addEventListener('focusin', (event) => {
        if (!els.quickMenu.hidden && !event.target.closest('#quickBtn, #quickMenu')) setQuickMenu(false);
    });
    els.closeBtn.addEventListener('click', () => nui('close'));
    els.announceBtn.addEventListener('click', () => runAction('announce'));
    els.notificationBtn.addEventListener('click', () => {
        state.notificationOpen = !state.notificationOpen;
        if (state.notificationOpen) state.unread = 0;
        renderNotificationCenter();
    });

    els.nav.addEventListener('click', (event) => {
        const toggle = event.target.closest('#moreBtn');
        setMorePages(!!toggle && document.getElementById('moreList').hidden);
    });
    document.addEventListener('pointerdown', (event) => {
        if (!event.target.closest('.more-pages')) setMorePages(false);
        if (!event.target.closest('#quickBtn, #quickMenu')) setQuickMenu(false);
    });

    window.addEventListener('keydown', (event) => {
        if (!state.open) return;
        if (event.key === 'Escape') {
            if (activeDialog || activePicker) return;
            event.preventDefault();
            if (closePalette()) return;
            if (!els.quickMenu.hidden) {
                setQuickMenu(false);
                els.quickBtn.focus();
                return;
            }
            if (document.getElementById('moreBtn')?.getAttribute('aria-expanded') === 'true') {
                setMorePages(false);
                document.getElementById('moreBtn').focus();
                return;
            }
            const field = event.target;
            if (field instanceof HTMLInputElement && field.type === 'search' && field.value) {
                field.value = '';
                field.dispatchEvent(new Event('input', { bubbles: true }));
                return;
            }
            if (state.notificationOpen) {
                state.notificationOpen = false;
                renderNotificationCenter();
                return;
            }
            nui('close');
            return;
        }
        if (activeDialog || palette || activePicker) return;
        const typing = event.target instanceof Element && event.target.matches('input, textarea, select');
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            openPalette();
            return;
        }
        if (!els.quickMenu.hidden) return;
        if ((!typing || event.target.id === 'playerSearch') && !state.bulk.on && state.view === 'players' && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            const list = filteredPlayers();
            if (!list.length) return;
            event.preventDefault();
            const index = list.findIndex((p) => Number(p.id) === Number(state.selectedId));
            const next = event.key === 'ArrowDown' ? Math.min(list.length - 1, index + 1) : Math.max(0, index - 1);
            openProfile(list[next].id);
            return;
        }
        if (!typing && event.key === '/') {
            event.preventDefault();
            if (state.view === 'players') document.getElementById('playerSearch')?.focus();
            else openPalette();
        }
    });
}

// ---------------------------------------------------------------------------
// Messages from the client script
// ---------------------------------------------------------------------------

function updateSnapshot(payload) {
    const previous = selectedPlayer();
    const picked = state.bulk.ids.map(playerById).filter(Boolean);
    const cached = players().filter((p) => state.account[p.id] || state.remoteFeeds[p.id]);
    state.snapshot = payload;
    for (const player of cached) {
        if (stillOnline(player)) continue;
        delete state.account[player.id];
        delete state.remoteFeeds[player.id];
    }
    const lostDialogTarget = activeDialog?.player && !stillOnline(activeDialog.player);
    if (lostDialogTarget) closeActiveDialog(null);
    if (previous && !stillOnline(previous)) {
        selectPlayer(null, false);
        if (!state.field) {
            closeActiveDialog(null);
            toast('The selected player left. Selection cleared.', 'warning');
        }
    }
    if (lostDialogTarget && state.field) toast('Player left. Action cancelled.', 'warning');
    state.bulk.ids = picked.filter(stillOnline).map((p) => Number(p.id));
}

window.addEventListener('message', (event) => {
    const { action: type, payload } = event.data || {};

    switch (type) {
        case 'open': {
            clearField();
            lastSnapshotSig = '';
            state.open = true;
            state.account = {};
            state.catalog = payload.catalog || {};
            updateSnapshot(payload);
            if (payload?.initialView) setViewSilently(payload.initialView);
            if (firstPanelOpen && !payload.initialView && state.view === 'players' && !selectedPlayer() && playerById(selfId())) {
                selectPlayer(selfId(), false);
            }
            firstPanelOpen = false;
            document.body.classList.add('open');
            render();
            els.content.querySelector('.player-list .active')?.scrollIntoView({ block: 'nearest' });
            break;
        }
        case 'wheel':
            renderWheel(payload || {});
            break;
        case 'fieldMarker':
            if (state.field && payload) fieldControls.setMarker(payload.id, payload.x, payload.y, payload.visible);
            break;
        case 'snapshot': {
            // The server sends a snapshot every couple of seconds. Identical ones skip the re-render, which is what made the pages flash.
            const sig = JSON.stringify(payload);
            const changed = sig !== lastSnapshotSig;
            lastSnapshotSig = sig;
            updateSnapshot(payload);
            recordPulse();
            if (state.field && !fieldSession.limited && changed) fieldControls.render();
            if (state.open && !activeDialog && !activePicker) {
                if (changed) {
                    if (state.view === 'map' && refreshMapInPlace()) {
                        renderNav();
                        renderChrome();
                        renderSelfCard();
                    } else {
                        render({ preserveScroll: true });
                    }
                }
            } else if (state.open) {
                renderNav();
                renderChrome();
                renderSelfCard();
            }
            renderSpectateOverlay();
            break;
        }
        case 'close':
            clearField();
            hidePanel();
            break;
        case 'toast':
        case 'actionResult':
            toast(payload?.message || 'Action complete.', payload?.type || (payload?.ok === false ? 'error' : payload?.ok ? 'success' : 'inform'));
            if (type === 'actionResult' && typeof housingOnActionResult === 'function') housingOnActionResult();
            break;
        case 'announcement':
            showAnnouncement(payload);
            break;
        case 'staffMessage':
            showAnnouncement({ ...payload, label: 'Staff Message', tone: 'staff' });
            break;
        case 'spectateState':
            state.spectate = {
                active: payload?.active === true,
                target: payload?.target || null,
                name: payload?.name || '',
                health: payload?.health,
                armor: payload?.armor
            };
            renderSpectateOverlay();
            if (state.field) fieldControls.render();
            if (state.open) render({ preserveScroll: true });
            break;
        case 'modeState':
            state.mode = {
                noclip: payload?.noclip === true,
                godmode: payload?.godmode === true,
                invisible: payload?.invisible === true,
                superJump: payload?.superJump === true,
                fastRun: payload?.fastRun === true,
                deleteGun: payload?.deleteGun === true,
                noclipSpeed: payload?.noclipSpeed || 2,
                noclipSpeedValue: payload?.noclipSpeedValue || null,
                control: payload?.control === true,
                controlTarget: payload?.controlTarget || null,
                controlledBy: payload?.controlledBy || null
            };
            renderSpectateOverlay();
            if (state.field) fieldControls.render();
            if (state.open) {
                renderSelfCard();
                if (state.view === 'players' || state.view === 'self') render({ preserveScroll: true });
            }
            break;
        case 'coordTool':
            state.coordTool = {
                laser: payload?.laser === true,
                player: payload?.player || null,
                camera: payload?.camera || null,
                target: payload?.target || null
            };
            if (state.open && state.view === 'tools' && state.toolsTab === 'coords' && !activeDialog) render({ preserveScroll: true });
            if (state.coordOverlay) renderCoordOverlay();
            break;
        case 'coordOverlay':
            state.coordOverlay = payload?.active === true;
            renderCoordOverlay();
            break;
        case 'clipboard':
            copyText(payload?.text || '', payload?.message || 'Copied.');
            break;
        case 'remoteFeedFrame': {
            const id = Number(payload?.target);
            if (!Number.isFinite(id)) return;
            state.remoteFeeds[id] = {
                image: payload?.image || state.remoteFeeds[id]?.image || null,
                error: payload?.error || null,
                loading: false,
                updatedAt: payload?.image ? Date.now() : state.remoteFeeds[id]?.updatedAt || null
            };
            updateFeedCard(id);
            break;
        }
        default:
            break;
    }
});

function setViewSilently(view) {
    const resolved = LEGACY_VIEWS[view] || view;
    if (view === 'coords') state.toolsTab = 'coords';
    if (view === 'console') state.toolsTab = 'console';
    if (view === 'vehicles') state.spawnerTab = 'vehicles';
    if (PAGES.some((p) => p.id === resolved)) state.view = resolved;
}

// ---------------------------------------------------------------------------
// Browser preview (no FiveM): fake data so the UI can be worked on in a browser.
// ---------------------------------------------------------------------------

function demoCallback(callback, payload) {
    if (callback === 'wheelClose' || callback === 'wheelRun') {
        state.open = true;
        document.body.classList.add('open');
        render();
    }
    if (callback === 'openField') {
        const player = selectedPlayer() || playerById(selfId());
        renderWheel({ open: true, snapshot: state.snapshot, target: player, segments: ['player.heal', 'player.feed', 'player.revive', 'player.goto', 'player.bring', 'player.spectate'] });
    }
    if (callback === 'close') {
        toast('Close requested (preview mode).', 'inform');
        return Promise.resolve({ ok: true });
    }
    if (callback === 'action') {
        const snap = state.snapshot;
        const p = playerById(payload.target);
        if (payload.action === 'server.weather') snap.server.weather = payload.weather;
        if (payload.action === 'server.blackout') snap.server.blackout = payload.state === true;
        if (payload.action === 'server.time') snap.server.time = { hour: payload.hour, minute: payload.minute };
        if (payload.action === 'duty.toggle') snap.self.duty = !snap.self.duty;
        if (payload.action === 'player.freeze' && p) p.frozen = payload.state;
        if (payload.action === 'player.voiceMute' && p) p.voiceMuted = payload.state;
        if (payload.action === 'player.chatMute' && p) p.chatMuted = payload.state;
        if (payload.action === 'player.revive' && p) {
            p.health = 100;
            Object.assign(p.metadata, { isdead: false, inlaststand: false });
        }
        if (payload.action === 'player.noteAdd' && p) p.notes.unshift({ id: `n${Date.now()}`, time: Date.now() / 1000, actor: snap.self.name, actorId: snap.self.id, note: payload.note });
        if (payload.action === 'player.warn' && p) p.warnings.unshift({ id: `w${Date.now()}`, time: Date.now() / 1000, reason: payload.reason, actor: snap.self.name });
        if (payload.action === 'admin.chat') snap.adminChatLogs.unshift({ time: Date.now() / 1000, actor: snap.self.name, message: payload.message });
        if (payload.action === 'player.spectate') {
            window.postMessage({ action: 'spectateState', payload: { active: true, target: payload.target, name: playerName(p) } }, '*');
        }
        if (payload.action === 'player.spectateStop') window.postMessage({ action: 'spectateState', payload: { active: false } }, '*');
        if (payload.action.startsWith('self.') && payload.action !== 'self.blips' && payload.action !== 'self.pedBlips' && !['self.lockpick', 'self.door', 'self.waypoint', 'self.clearArea'].includes(payload.action)) {
            const key = payload.action.slice(5);
            window.postMessage({ action: 'modeState', payload: { ...state.mode, [key]: !state.mode[key] } }, '*');
        }
        snap.actionLogs.unshift({ time: Date.now() / 1000, action: payload.action, actor: snap.self.name, target: p ? playerName(p) : 'Server', detail: payload.reason || '' });
        setTimeout(() => window.postMessage({ action: 'actionResult', payload: { ok: true, message: `${payload.action} done (preview)` } }, '*'), 120);
        setTimeout(() => window.postMessage({ action: 'snapshot', payload: snap }, '*'), 160);
        return Promise.resolve({ ok: true });
    }
    if (callback === 'housing') return Promise.resolve({ ok: true, properties: [] });
    return Promise.resolve({ ok: true });
}

function demoSnapshot() {
    const now = Math.floor(Date.now() / 1000);
    const demo = [
        ['Luca Reyes', 'police', 12, -873.1, -1328.8], ['Maya Chen', 'ambulance', 18, -54.8, -191.4],
        ['Elias Brooks', 'mechanic', 22, 736.1, -812.3], ['Zoe Bennett', 'unemployed', 27, 1854.4, 3683.2],
        ['Noah Silva', 'realestate', 31, -1212.2, -331.2], ['Samira Patel', 'police', 44, 424.8, -980.1],
        ['Isaac Morgan', 'ambulance', 58, -247.4, 6330.3], ['Kira Walsh', 'mechanic', 73, 1702.2, 6422.7]
    ];
    const jobs = [
        { name: 'unemployed', label: 'Unemployed', grades: [0] },
        { name: 'police', label: 'Police', grades: [0, 1, 2, 3, 4] },
        { name: 'ambulance', label: 'EMS', grades: [0, 1, 2, 3] },
        { name: 'mechanic', label: 'Mechanic', grades: [0, 1, 2] },
        { name: 'realestate', label: 'Real Estate', grades: [0, 1] }
    ];
    return {
        config: {
            title: 'sxAdmin',
            command: 'am',
            items: [['water', 'Water'], ['sandwich', 'Sandwich'], ['phone', 'Phone'], ['radio', 'Radio'], ['lockpick', 'Lockpick'], ['repair_kit', 'Repair Kit'], ['armor', 'Armor'], ['bandage', 'Bandage']].map(([name, label]) => ({ name, label })),
            vehicles: [['adder', 'Adder'], ['sultanrs', 'Sultan RS'], ['elegy', 'Elegy RH8'], ['police3', 'Police Cruiser'], ['ambulance', 'Ambulance']].map(([model, label]) => ({ model, label })),
            peds: [{ model: 'mp_m_freemode_01', label: 'Male Freemode' }, { model: 'mp_f_freemode_01', label: 'Female Freemode' }],
            weapons: [{ name: 'WEAPON_PISTOL', label: 'Pistol' }, { name: 'WEAPON_STUNGUN', label: 'Stun Gun' }, { name: 'WEAPON_CARBINERIFLE', label: 'Carbine Rifle' }],
            jobs,
            gangs: [{ name: 'none', label: 'None', grades: [0] }, { name: 'ballas', label: 'Ballas', grades: [0, 1, 2] }],
            licenses: [{ name: 'driver', label: 'Driver' }, { name: 'weapon', label: 'Weapon' }],
            teleportPresets: [{ name: 'staff_room', label: 'Staff Room', coords: { x: -269.4, y: -955.3, z: 31.2, h: 205 } }, { name: 'pillbox', label: 'Pillbox', coords: { x: 298.3, y: -584.6, z: 43.3, h: 70 } }],
            gymStats: { Min: 0, Max: 100, Stats: [{ name: 'strength', label: 'Strength' }, { name: 'stamina', label: 'Stamina' }, { name: 'speed', label: 'Speed' }, { name: 'combat', label: 'Combat' }] },
            staffTags: [{ label: 'Staff' }, { label: 'Admin' }, { label: 'Owner' }],
            console: { enabled: true, allowedCommands: ['say', 'status', 'refresh', 'ensure', 'restart'], suggestions: [{ label: 'Status', template: 'status' }, { label: 'Restart resource', template: 'restart ' }] },
            adminChat: { templates: ['Staff is reviewing this now.', 'Please keep chat respectful.'] },
            remoteFeed: { enabled: true, maxPlayers: 6, refreshInterval: 3500 },
            weather: ['EXTRASUNNY', 'CLEAR', 'CLOUDS', 'OVERCAST', 'RAIN', 'THUNDER', 'FOGGY', 'SNOW', 'XMAS'],
            events: [{ name: 'demo:server:event', label: 'Demo server event', type: 'server', description: 'Example allowlisted event', payload: { reason: 'Admin event' } }]
        },
        self: { id: 18, name: 'Leona Hart', duty: true, permissions: { all: true, consoleAll: false } },
        server: { players: demo.length, maxPlayers: 128, uptime: '9d 6h', weather: 'THUNDER', weatherState: { current: 'THUNDER', mode: 'manual', manualMinutes: 22, frozen: false, forecast: [{ id: 1, weather: 'CLEAR', minutes: 8, startsIn: 0 }, { id: 2, weather: 'CLOUDS', minutes: 30, startsIn: 8 }, { id: 3, weather: 'RAIN', minutes: 10, startsIn: 38 }] }, time: { hour: 21, minute: 30 }, blackout: false, resource: 'sxAdmin', version: '2.0.0' },
        players: demo.map(([name, job, id, x, y], i) => ({
            id, name: name.split(' ')[0].toLowerCase() + '_ttv', displayName: name, citizenid: `ABC${1000 + id}`,
            license: `license:demo${id}`, discord: `discord:1200000000000${id}`, steam: '', fivem: '',
            ping: 38 + i * 5, bucket: i === 4 ? 3 : 0, coords: { x, y, z: 31.0, h: 90.0 },
            health: [100, 72, 0, 100, 45, 100, 100, 88][i], armor: i % 3 === 0 ? 45 : 0,
            job: { name: job, label: jobs.find((j) => j.name === job)?.label || job, gradeLabel: String(i % 3), grade: i % 3 },
            gang: { name: 'none', label: 'None', grade: 0 },
            money: { bank: 40120 + i * 800, cash: 920 + i * 25, crypto: 0, black_money: i === 3 ? 5000 : 0 },
            charinfo: { firstname: name.split(' ')[0], lastname: name.split(' ')[1], birthdate: '1999-09-08', phone: `555-01${30 + i}`, nationality: 'American' },
            metadata: { hunger: 72 - i * 5, thirst: 64 - i * 3, stress: 14 + i * 4, isdead: i === 2, inlaststand: i === 4, jail: i === 6 ? 12 : 0, gym: [{ name: 'strength', label: 'Strength', value: 20 + i * 3 }] },
            warnings: i === 3 ? [{ id: 'w1', time: now - 7200, reason: 'RDM at Legion', actor: 'Leona Hart' }] : [],
            notes: i === 1 ? [{ id: 'n1', time: now - 3600, actor: 'Leona Hart', actorId: 18, note: 'Prefers Discord contact for follow-ups.' }] : [],
            staffTag: i === 1 ? { label: 'Admin', color: '#ff9800' } : null,
            staffTags: i === 1 ? [{ label: 'Admin', color: '#ff9800' }] : [],
            duty: i === 1 || i === 5, frozen: false, voiceMuted: false, chatMuted: false
        })),
        ownedVehicles: [
            { id: 1, plate: 'SRP123', model: 'sultanrs', ownerName: 'Maya Chen', coords: { x: -214.4, y: -1320.1, z: 31.2, h: 90 }, stale: false },
            { id: 2, plate: 'ADMIN1', model: 'adder', ownerName: 'Luca Reyes', coords: { x: 810.2, y: -102.4, z: 80.1, h: 30 }, stale: true }
        ],
        bans: [{ id: 'b1', name: 'griefer_99', reason: 'Exploiting - money glitch', bannedBy: 'Leona Hart', expires: now + 86400 * 3 }],
        actionLogs: [
            { time: now - 60, action: 'Revive', actor: 'Leona Hart', target: 'Maya Chen', detail: '' },
            { time: now - 600, action: 'Warn', actor: 'Leona Hart', target: 'Zoe Bennett', detail: 'RDM at Legion' }
        ],
        serverConsoleLogs: [{ time: now, level: 'success', source: 'console', message: 'Command dispatched: status' }],
        adminChatLogs: [{ time: now - 120, actor: 'Leona Hart', message: 'Shift handoff: two tickets open in Discord.' }],
        chatLogs: [{ time: now - 30, source: 22, name: 'Elias Brooks', message: 'Can I get help? Stuck under the map.' }]
    };
}

// ---------------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------------

function init() {
    ['app', 'shell', 'nav', 'content', 'wheel', 'shortcuts', 'quickStrip', 'quickBtn', 'quickMenu', 'pinnedModes', 'dutyStatus', 'brandTitle', 'serverLine', 'paletteBtn', 'targetPill',
        'announceBtn', 'notificationBtn', 'notificationCount', 'notificationCenter', 'closeBtn', 'toasts', 'announcementHost',
        'coordOverlay', 'spectateOverlay'].forEach((id) => { els[id] = document.getElementById(id); });

    document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
    state.coordFavorites = (loadStored(STORAGE_FAVORITES, []) || []).filter((f) => f?.coords).slice(0, 40);
    state.recentActions = (loadStored(STORAGE_RECENT, []) || []).filter((id) => ACTIONS[id]);
    const pins = loadStored(STORAGE_PINS, DEFAULT_PINS);
    state.toolPins = Array.isArray(pins) ? [...new Set(pins)].filter((id) => TOOL_IDS.has(id)).slice(0, PIN_LIMIT) : DEFAULT_PINS;
    const lastView = loadStored(STORAGE_VIEW, null);
    if (PAGES.some((p) => p.id === lastView)) state.view = lastView;

    bindEvents();
    renderNotificationCenter();
    nui('ready');

    if (!resourceName()) {
        state.open = true;
        state.snapshot = demoSnapshot();
        state.selectedId = 27;
        document.body.classList.add('open', 'preview');
        // Preview links: index.html?view=players&tab=moderation&action=player.ban&palette=1
        const params = new URLSearchParams(location.search);
        if (params.get('view')) setViewSilently(params.get('view'));
        if (params.get('tab')) state.profileTab = params.get('tab');
        if (params.get('spawner')) state.spawnerTab = params.get('spawner');
        if (params.get('tools')) state.toolsTab = params.get('tools');
        render();
        if (params.get('palette')) openPalette(params.get('palette') === '1' ? '' : params.get('palette'));
        if (params.get('action')) runAction(params.get('action'));
        if (params.has('field')) demoCallback('openField');
    }
}

document.addEventListener('DOMContentLoaded', init);
