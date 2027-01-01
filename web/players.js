const rosterSort = { key: 'id', direction: 1 };

function changeRosterSort(key) {
    rosterSort.direction = key === rosterSort.key ? -rosterSort.direction : 1;
    rosterSort.key = key;
    render({ preserveScroll: true, resetList: true });
}

function sortPlayerList(list) {
    const { key, direction } = rosterSort;
    return list.sort((a, b) => {
        const order = key === 'name'
            ? playerName(a).localeCompare(playerName(b))
            : Number(a[key]) - Number(b[key]);
        return direction * order || Number(a.id) - Number(b.id);
    });
}

function rosterHeading(key, label) {
    const sorted = key === rosterSort.key;
    const ascending = rosterSort.direction === 1;
    const hint = sorted ? `, sorted ${ascending ? 'ascending' : 'descending'}` : '';
    return `<button data-roster-sort="${key}" aria-label="Sort by ${label}${hint}" class="${ascending ? 'ascending' : ''}">
        ${label}${sorted ? icon('chevron') : ''}
    </button>`;
}

function rosterStatus(player) {
    if (isDown(player)) return ['plusHeart', 'Downed', 'down'];
    if (player.frozen) return ['snow', 'Frozen', 'frozen'];
    if (Number(player.metadata?.jail) > 0) return ['lock', 'Jailed', 'jailed'];
    return null;
}

function rosterRow(player) {
    const id = Number(player.id);
    const self = id === selfId();
    const bulk = state.bulk.on;
    const selected = bulk ? state.bulk.ids.includes(id) : id === state.selectedId;
    const target = bulk ? `data-bulk-pick="${id}"` : `data-select="${id}"`;
    const name = escapeHtml(playerName(player));
    const status = rosterStatus(player) || (isStaff(player) ? ['shield', playerTags(player)[0]?.label || 'On duty', 'staff'] : null);
    const details = [playerName(player), player.name !== playerName(player) && player.name, player.job?.label, status?.[1]]
        .filter(Boolean).join(' · ');
    return `<button class="roster-row roster-columns ${selected ? 'active' : ''}" ${target} title="${escapeHtml(details)}"
        aria-pressed="${selected}" ${bulk && state.bulk.running ? 'disabled' : ''}>
        ${bulk ? `<span class="bulk-check ${selected ? 'on' : ''}">${selected ? icon('check') : ''}</span>` : ''}
        <small>${id}</small>
        <span class="roster-name"><span>${name}</span>${self ? '<em>(you)</em>' : ''}
            ${status ? `<span class="${status[2]}" aria-label="${escapeHtml(status[1])}">${icon(status[0])}</span>` : ''}
        </span>
        <small>${player.ping == null ? '—' : `${escapeHtml(player.ping)} ms`}</small>
    </button>`;
}

function renderPlayerList(list) {
    const count = players().length;
    const max = state.snapshot.server?.maxPlayers;
    const shown = list.length !== count ? `${list.length} of ${count}` : max ? `${count} / ${escapeHtml(max)}` : count;
    const bulk = state.bulk;
    const multiple = bulk.on || BULK_ACTIONS.some((id) => actionAllowed(ACTIONS[id]));
    return `<aside class="player-list-col ${bulk.on ? 'multiple' : ''}">
        <header class="roster-head"><h3>Online players</h3><span>${shown}</span></header>
        <label class="search-box">
            ${icon('search')}<input id="playerSearch" aria-label="Find a player" data-model-state="playerSearch" type="search"
                placeholder="Search by name or ID" value="${escapeHtml(state.playerSearch)}" autocomplete="off">
        </label>
        <div class="roster-filters">
            ${PLAYER_FILTERS.map(([key, label]) => `<button data-player-filter="${key}" aria-pressed="${state.playerFilter === key}">${label}</button>`).join('')}
            ${multiple ? `<button data-bulk-mode aria-pressed="${bulk.on}" title="Select multiple players">
                ${icon(bulk.on ? 'x' : 'check')}${bulk.running ? 'Stop' : bulk.on ? 'Done' : 'Select'}
            </button>` : ''}
        </div>
        <div class="roster-labels roster-columns">
            ${bulk.on ? '<span></span>' : ''}
            ${rosterHeading('id', 'ID')}${rosterHeading('name', 'Name')}${rosterHeading('ping', 'Ping')}
        </div>
        <div class="player-list" data-scroll-key="player-list">
            ${list.map(rosterRow).join('') || empty(count ? 'No matching players.' : 'No players online.', 'users')}
            ${!list.length && count ? '<button class="btn ghost sm" data-show-players="all">Clear search and filters</button>' : ''}
        </div>
    </aside>`;
}

function quickProfileLink(tab, label) {
    return `<button data-profile-tab="${tab}">${label}${icon('chevron')}</button>`;
}

function playerQuickGroup(label, ids, player, link = '') {
    const buttons = ids.map((id) => actionButton(id, {
        variant: 'player-command',
        targetId: player.id,
        label: { 'player.openInventory': 'Inventory', 'money.add': 'Give money', 'player.feed': 'Feed' }[id],
        tone: id === 'player.revive' && isDown(player) ? 'featured' : undefined
    })).filter(Boolean);
    if (!buttons.length) return link;
    return `<section class="player-commands">
        <header><h3>${label}</h3>${link}</header>
        <div class="player-command-grid ${buttons.length === 5 ? 'five' : ''}">${buttons.join('')}</div>
    </section>`;
}

function playerQuickView(player) {
    const distance = distanceBetween(playerById(selfId())?.coords, player.coords);
    const location = Number(player.id) === selfId() ? 'Your position'
        : Number.isFinite(distance) ? `${formatDistance(distance)} away` : 'Show on map';
    const status = rosterStatus(player) || ['heart', 'Alive', 'alive'];
    const name = escapeHtml(playerName(player));
    const citizenId = escapeHtml(player.citizenid || '');
    const job = escapeHtml(player.job?.label || '—');
    const amount = (key) => player.money?.[key] == null ? '—' : formatMoney(player.money[key]);
    return `<div class="tab-body player-quick" data-scroll-key="profile">
        <header class="player-intro">
            <h2><span title="${name}">${name}</span><small>#${escapeHtml(player.id)}</small></h2>
            <span class="${status[2]}">${icon(status[0])}${status[1]}</span>
            ${quickProfileLink('records', 'Notes & history')}
            ${quickProfileLink('overview', 'Full profile')}
        </header>
        <dl class="player-info">
            <div><dt>Citizen ID</dt><dd><span title="${citizenId}">${citizenId || '—'}</span>
                ${citizenId ? `<button data-copy-text="${citizenId}" title="Copy citizen ID" aria-label="Copy citizen ID">${icon('copy')}</button>` : ''}
            </dd></div>
            <div><dt>Location</dt><dd>${player.coords ? `<button data-show-map title="Show on map">${location}${icon('pin')}</button>` : '—'}</dd></div>
            <div><dt>Job</dt><dd><span title="${job}">${job}</span></dd></div>
            <div><dt>Health</dt><dd>${player.health == null ? '—' : `${escapeHtml(player.health)} / 100`}</dd></div>
            <div><dt>Cash</dt><dd>${amount('cash')}</dd></div>
            <div><dt>Bank</dt><dd>${amount('bank')}</dd></div>
        </dl>
        ${playerQuickGroup('Player actions', [
            'player.goto', 'player.bring', 'player.spectate', 'player.revive',
            'player.return', 'player.freeze', 'player.message', 'player.heal'
        ], player, quickProfileLink('actions', 'All actions'))}
        ${playerQuickGroup('Character', [
            'player.openInventory', 'item.give', 'money.add', 'player.setJob', 'player.feed'
        ], player, can(['inventory', 'items', 'accounts']) ? quickProfileLink('inventory', 'Items & money') : '')}
        ${playerQuickGroup('Moderation', [
            'player.voiceMute', 'player.warn', 'player.jail', 'player.kick', 'player.ban'
        ], player, quickProfileLink('moderation', 'Warnings & moderation'))}
    </div>`;
}

function renderPlayers() {
    const player = selectedPlayer();
    const list = filteredPlayers();
    let detail;
    if (state.bulk.on) {
        detail = `<div class="tab-body" data-scroll-key="bulk">${renderBulkSelection()}</div>`;
    } else if (player && list.includes(player)) {
        detail = state.profileTab === 'quick' ? playerQuickView(player)
            : `<button class="roster-back" data-profile-tab="quick">${icon('bring')}Quick actions</button>${renderProfile(player)}`;
    } else {
        detail = `<div class="profile-empty">
            <h3>${list.length ? 'Choose a player' : 'No players to show'}</h3>
            ${!players().length ? '<p>No players are online.</p>' : list.length ?
                `<p>Select a name on the left or search by name, ID, citizen ID or job.</p>
                ${state.playerSearch ? `<button class="btn primary" data-profile="${list[0].id}">Open #${list[0].id} ${escapeHtml(playerName(list[0]))} <kbd>Enter</kbd></button>` :
                    '<button class="btn" data-focus-search>Find a player</button>'}` :
                '<button class="btn" data-show-players="all">Show all players</button>'}
            ${player ? `<button class="btn ghost sm" data-profile="${player.id}">Back to #${player.id} ${escapeHtml(playerName(player))}</button>` : ''}
        </div>`;
    }
    return `<div class="players-page">${renderPlayerList(list)}<div class="profile">${detail}</div></div>`;
}
