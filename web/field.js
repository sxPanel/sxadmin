const fieldControls = (() => {
    const tabs = {
        players: ['Player actions', ['player.spectate', 'player.goto', 'player.bring', 'player.freeze', 'player.revive',
            'player.openInventory', 'more', 'player.heal', 'player.feed']],
        self: ['My tools', ['self.noclip', 'self.godmode', 'self.invisible', 'player.heal', 'self.waypoint', 'self.blips',
            'player.feed', 'player.revive']],
        vehicles: ['Vehicles', ['vehicle.spawn', 'vehicle.repair', 'vehicle.refuel', 'vehicle.flip', 'vehicle.keys',
            'vehicle.delete', 'vehicle.customize', 'vehicle.clean', 'vehicle.maxMods', 'vehicle.admincar']],
        server: ['Server', ['announce', 'server.weather', 'server.time', 'server.blackout', 'server.reviveAll', 'server.bringAll']]
    };
    const shortcuts = {
        more: { label: 'More', icon: 'dots' },
        profile: { label: 'Full profile', icon: 'user' },
        'server.weather': { label: 'Weather', icon: 'cloud', perm: 'server' },
        'server.time': { label: 'Time', icon: 'clock', perm: 'server' },
        'server.blackout': { label: 'Blackout', icon: 'zap', perm: 'server', isOn: () => state.snapshot.server?.blackout }
    };
    const shortLabels = {
        'player.openInventory': 'Inventory',
        'player.feed': 'Feed',
        'self.waypoint': 'Waypoint', 'self.blips': 'Blips', 'vehicle.spawn': 'Spawn',
        'vehicle.repair': 'Repair', 'vehicle.flip': 'Flip', 'vehicle.keys': 'Keys', 'vehicle.delete': 'Delete',
        'vehicle.admincar': 'Own vehicle',
        announce: 'Announce', 'server.reviveAll': 'Revive all', 'server.bringAll': 'Bring all'
    };
    const extras = ['player.heal', 'player.feed', 'player.return', 'player.message', 'player.voiceMute',
        'player.warn', 'player.jail', 'player.kick', 'player.ban'];
    const root = document.getElementById('wheel');
    const find = selector => root.querySelector(selector);
    let limited, segments, selected, tab, popup, highlight, pickerId;

    function allowed(id) {
        if (limited) return segments.includes(id);
        const def = shortcuts[id] || ACTIONS[id];
        return !!def && actionAllowed(def);
    }

    function extraActions() {
        return [...new Set([...segments, ...extras, 'profile'])].filter(id =>
            (!tabs.players[1].includes(id) || extras.includes(id)) && allowed(id));
    }

    function target() {
        return tab === 'players' ? selected : playerById(selfId());
    }

    function command(id, index, inList = false) {
        const def = shortcuts[id] || ACTIONS[id];
        const p = target();
        const on = !limited && actionIsOn(def, p);
        const label = on && def.onLabel ? (id === 'player.spectate' ? 'Stop' : def.onLabel)
            : (!inList && shortLabels[id]) || def.label;
        const disabled = !limited && def.target && (!p || selfBlocked(def, p));
        const tip = disabled ? (p ? 'Not allowed on yourself' : 'Choose a player first') : on && def.onLabel || def.label;
        const classes = [inList ? 'field-option' : 'field-command', on && 'enabled', !inList && highlight === id && 'highlight'].filter(Boolean);
        return `<button class="${classes.join(' ')}" data-field-action="${escapeHtml(id)}" title="${escapeHtml(tip)}"
            ${disabled ? 'disabled' : ''} ${def.isOn ? `aria-pressed="${on}"` : ''}>
            ${icon(on && def.onIcon || def.icon)}<span>${escapeHtml(label)}</span>${index < 10 ? `<kbd>${(index + 1) % 10}</kbd>` : ''}
        </button>`;
    }

    function meter(label, value, color) {
        const amount = Math.min(100, Math.max(0, Number(value) || 0));
        return `<div class="field-meter"><span${label === 'Downed' ? ' class="down"' : ''}>${label}</span><b>${amount}</b>
            <i><i style="background:${color};width:${amount}%"></i></i></div>`;
    }

    function identity() {
        const self = state.snapshot?.self;
        if (tab === 'players' && !selected) {
            return '<div class="field-headline">Select a player</div>';
        }
        let title, info, stats = '', id;
        if (tab === 'players') {
            const p = selected;
            title = playerName(p);
            id = p.id;
            info = [p.self && 'You'];
            if (!limited) {
                const own = Number(p.id) === selfId();
                const distance = distanceBetween(p.coords, playerById(selfId())?.coords);
                info = [own && 'You', p.job?.label, !own && distance != null && formatDistance(distance),
                    p.ping != null && `${p.ping} ms`, p.frozen && 'Frozen', p.voiceMuted && 'Muted',
                    state.spectate.active && Number(state.spectate.target) === Number(p.id) && 'Spectating'];
                stats = `<div class="field-stats">${meter(isDown(p) ? 'Downed' : 'Health', p.health, p.health < 30 ? '#ff7168' : '#74daa7')}
                    ${meter('Armor', p.armor, '#80bdef')}</div>`;
            }
        } else if (tab === 'self') {
            title = playerName(playerById(selfId())) || self.name;
            id = self.id;
            info = ['My character', ...tabs.self[1].filter(key => allowed(key) && actionIsOn(ACTIONS[key])).map(key => ACTIONS[key].label)];
        } else if (tab === 'vehicles') {
            title = 'My vehicle';
            const plate = playerById(selfId())?.vehicle?.plate?.trim();
            info = [plate ? `Plate ${plate}` : 'Current or nearest vehicle', !plate && 'Sit inside to take ownership'];
        } else {
            title = 'Server controls';
            info = [`${players().length} online`];
        }
        return `<div class="field-identity"><div class="field-description">
            <div class="field-headline"><span title="${escapeHtml(title)}">${escapeHtml(title)}</span>${id == null ? '' : `<b>#${escapeHtml(id)}</b>`}</div>
            <div class="field-info">${info.filter(Boolean).map(escapeHtml).join('   ·   ')}</div></div>${stats}</div>`;
    }

    function setMarker(id, x, y, visible) {
        const marker = find('#fieldMarker');
        if (!marker) return;
        marker.hidden = !(visible && selected && Number(id) === Number(selected.id)
            && Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= 1 && y >= 0 && y <= 1);
        if (!marker.hidden) {
            marker.style.left = `${x * 100}%`;
            marker.style.top = `${y * 100}%`;
        }
    }

    function setTarget(p) {
        selected = p ? { ...p } : null;
        find('#fieldMarker').hidden = true;
        fieldTargetChanged(selected?.id ?? null);
    }

    function render() {
        if (root.hidden) return;
        if (!limited && selected) {
            const current = playerById(selected.id);
            if (!stillOnline(selected)) {
                setTarget(null);
                if (popup === 'more') dismiss();
            } else selected = { ...current };
        }
        const available = limited ? ['players'] : Object.keys(tabs).filter(key => tabs[key][1].some(allowed));
        if (!available.includes(tab)) tab = 'players';
        find('nav').innerHTML = available.map(key =>
            `<button data-field-tab="${key}" aria-pressed="${tab === key}">${tabs[key][0]}</button>`).join('');
        const duty = find('[data-field-action="duty.toggle"]');
        duty.hidden = limited || !allowed('duty.toggle');
        if (!duty.hidden) {
            const on = actionIsOn(ACTIONS['duty.toggle']);
            duty.innerHTML = icon('shield') + (on ? 'On duty' : 'Off duty');
            duty.setAttribute('aria-pressed', String(on));
        }
        const marker = find('#fieldMarker');
        marker.classList.toggle('off-tab', tab !== 'players');
        if (selected) marker.innerHTML = `<span><b>#${escapeHtml(selected.id)}</b>${escapeHtml(playerName(selected))}</span>`;
        find('.field-person').innerHTML = identity();
        const ids = limited ? segments : tabs[tab][1].filter(allowed);
        if (!ids.includes(highlight)) highlight = tab === 'players' && ids.includes('player.revive') ? 'player.revive' : ids[0];
        const dock = find('.field-actions');
        dock.classList.toggle('compact', ids.length >= 8);
        dock.classList.toggle('full', ids.length === 10);
        dock.hidden = tab === 'players' && !selected;
        dock.innerHTML = dock.hidden ? '' : ids.map((id, i) => command(id, i)).join('');
        if (popup === 'search') updateList();
        if (popup === 'more') updateMore();
    }

    function dismiss() {
        popup = null;
        find('.field-hud').inert = false;
        const overlay = find('.field-overlay');
        overlay.hidden = true;
        overlay.replaceChildren();
    }

    function showPopup(kind) {
        if (limited || (kind === 'more' && !selected)) return;
        popup = kind;
        find('.field-hud').inert = true;
        const overlay = find('.field-overlay');
        overlay.innerHTML = `<section class="field-sheet" role="dialog" aria-modal="true" aria-labelledby="fieldTitle">
            <div class="field-heading"><h2 id="fieldTitle">${kind === 'search' ? 'Find player' : 'Player tools'}</h2>
                <button data-field-back><kbd>Esc</kbd> Back</button></div>
            <div class="field-helper">${kind === 'search' ? '<input id="fieldSearch" type="search" aria-label="Find player" placeholder="Name, ID or job" autocomplete="off">' :
                `#${escapeHtml(selected.id)} · ${escapeHtml(playerName(selected))}`}</div>
            <div class="field-list"></div></section>`;
        overlay.hidden = false;
        if (kind === 'search') {
            pickerId = selected?.id;
            find('#fieldSearch').focus();
            updateList();
        } else {
            updateMore();
            find('.field-option:not(:disabled)')?.focus();
        }
    }

    function updateMore() {
        const list = find('.field-list');
        const active = document.activeElement?.dataset.fieldAction;
        const scroll = list.scrollTop;
        list.innerHTML = extraActions().map((id, i) => command(id, i, true)).join('');
        if (active) [...list.children].find(el => el.dataset.fieldAction === active)?.focus({ preventScroll: true });
        list.scrollTop = scroll;
    }

    function updateList() {
        const matches = matchingPlayers(find('#fieldSearch').value);
        const list = find('.field-list');
        const preserved = matches.some(p => Number(p.id) === Number(pickerId));
        if (!preserved) pickerId = matches[0]?.id;
        const scroll = list.scrollTop;
        list.innerHTML = matches.map(p =>
            `<button data-field-pick="${escapeHtml(p.id)}" class="field-person-row ${Number(p.id) === Number(pickerId) ? 'current' : ''}">
                <b>#${escapeHtml(p.id)}</b><span>${escapeHtml(playerName(p))}</span><small>${escapeHtml(p.job?.label)}</small>
            </button>`).join('') || '<p class="field-helper">No matching players</p>';
        if (preserved && scroll) list.scrollTop = scroll;
        else find('.current')?.scrollIntoView({ block: 'nearest' });
    }

    function choose(p) {
        if (!p) return;
        dismiss();
        tab = 'players';
        highlight = null;
        setTarget(p);
        render();
    }

    function cycle(step) {
        const roster = players();
        const index = roster.findIndex(p => Number(p.id) === Number(selected?.id));
        const next = index < 0 ? (step > 0 ? 0 : roster.length - 1) : (index + step + roster.length) % roster.length;
        choose(roster[next]);
    }

    async function world(id) {
        const server = state.snapshot.server || {};
        let values;
        if (id === 'server.time') {
            values = await showForm({ title: 'Set server time', iconName: 'clock', submitText: 'Set time', fields: [
                { id: 'hour', label: 'Hour', type: 'number', value: server.time?.hour ?? 12, min: 0, max: 23, required: true },
                { id: 'minute', label: 'Minute', type: 'number', value: server.time?.minute ?? 0, min: 0, max: 59, required: true }
            ] });
            if (values) values = { hour: Number(values.hour), minute: Number(values.minute) };
        } else if (id === 'server.weather') {
            const options = (config().weather || []).map(value => ({ value, label: weatherName(value) }));
            if (!options.length) return fieldToPanel('world', selected?.id);
            values = await showForm({ title: 'Set weather', iconName: 'cloud', submitText: 'Set weather', fields: [
                { id: 'weather', label: 'Weather', type: 'select', value: server.weatherState?.current || server.weather, options, required: true },
                { id: 'minutes', label: 'Minutes (0 until changed)', type: 'number', min: 0, value: 30, presets: [0, 15, 30, 60, 120], required: true }
            ] });
            if (values) values.minutes = Number(values.minutes);
        } else if (id === 'server.blackout') {
            const enabled = !server.blackout;
            if (await confirmDialog(`${enabled ? 'Enable' : 'End'} blackout for everyone?`)) values = { state: enabled };
        }
        if (values && state.field && allowed(id)) action(id, values);
    }

    function execute(id) {
        if (!allowed(id)) return;
        if (limited) return runWheel(id);
        const p = target();
        if (popup) dismiss();
        if (id === 'more') return showPopup('more');
        if (id === 'profile') {
            if (p && stillOnline(p)) fieldToPanel('players', p.id, 'overview');
            return;
        }
        if (shortcuts[id]) return world(id);
        if (ACTIONS[id].target && (!p || !stillOnline(p))) return render();
        if (id === 'player.screenshot') return fieldToPanel('live', p.id);
        runAction(id, { targetId: p?.id });
    }

    function focusAction(button) {
        if (!button || button.disabled) return;
        highlight = button.dataset.fieldAction;
        find('.field-command.highlight')?.classList.remove('highlight');
        button.classList.add('highlight');
    }

    function onClick(event) {
        if (activeDialog || activePicker || root.hidden) return;
        if (event.target === find('.field-overlay')) return dismiss();
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        const d = button.dataset;
        if ('fieldClose' in d) return closeWheel();
        if ('fieldBack' in d) return dismiss();
        if ('fieldAction' in d) return execute(d.fieldAction);
        if (limited) return;
        if ('fieldPicker' in d) return showPopup('search');
        if ('fieldPick' in d) return choose(playerById(d.fieldPick));
        if ('fieldDir' in d) return cycle(Number(d.fieldDir));
        if ('fieldTab' in d) {
            if (tab === d.fieldTab) return;
            const wasPlayer = tab === 'players';
            tab = d.fieldTab;
            if (wasPlayer || tab === 'players') {
                find('#fieldMarker').hidden = true;
                fieldTargetChanged(selected?.id ?? null, tab === 'players');
            }
            highlight = null;
            render();
        }
    }

    function onKeyDown(event) {
        if (root.hidden || event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
        const key = event.key;
        if (event.repeat && !key.startsWith('Arrow')) return;
        if (key === 'Escape') {
            event.preventDefault();
            return popup ? dismiss() : closeWheel();
        }
        if (popup === 'search') {
            const current = find('.field-person-row.current');
            if (key === 'Enter') {
                event.preventDefault();
                current?.click();
            } else if (key === 'ArrowDown' || key === 'ArrowUp') {
                event.preventDefault();
                const next = key === 'ArrowDown' ? current?.nextElementSibling : current?.previousElementSibling;
                if (next) {
                    current.classList.remove('current');
                    next.classList.add('current');
                    pickerId = Number(next.dataset.fieldPick);
                    next.scrollIntoView({ block: 'nearest' });
                }
            } else if (key === 'Tab') {
                event.preventDefault();
                find('#fieldSearch').focus();
            }
            return;
        }
        if (popup === 'more') {
            if (/^[0-9]$/.test(key)) {
                event.preventDefault();
                find('.field-list').children[(Number(key) + 9) % 10]?.click();
            } else if (['ArrowUp', 'ArrowDown', 'Tab'].includes(key)) {
                event.preventDefault();
                const buttons = [...root.querySelectorAll('.field-sheet button:not(:disabled)')];
                const delta = key === 'ArrowUp' || event.shiftKey ? -1 : 1;
                const index = buttons.indexOf(document.activeElement);
                buttons[(index + delta + buttons.length) % buttons.length]?.focus();
            }
            return;
        }
        if (!limited && (key === 'Tab' || key === '/')) {
            event.preventDefault();
            return showPopup('search');
        }
        if (!limited && ['q', 'e'].includes(key.toLowerCase())) {
            event.preventDefault();
            return cycle(key.toLowerCase() === 'e' ? 1 : -1);
        }
        const commands = [...root.querySelectorAll('.field-command')];
        if (key === 'ArrowLeft' || key === 'ArrowRight') {
            event.preventDefault();
            const enabled = commands.filter(b => !b.disabled);
            const index = enabled.findIndex(b => b.dataset.fieldAction === highlight);
            const delta = key === 'ArrowLeft' ? -1 : 1;
            focusAction(enabled[(index + delta + enabled.length) % enabled.length]);
        } else if (key === 'Enter' || /^[0-9]$/.test(key)) {
            event.preventDefault();
            const button = key === 'Enter' ? find('.field-command.highlight') : commands[(Number(key) + 9) % 10];
            button?.click();
        }
    }

    function open(payload) {
        limited = !!payload.limited;
        segments = (payload.segments || []).filter(id => Object.hasOwn(ACTIONS, id));
        tab = 'players';
        popup = null;
        highlight = null;
        root.innerHTML = `
            <div class="field-hud">
                <header>
                    <h1><svg viewBox="0 0 32 37" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16 1 30 6v12q0 9-14 18Q2 27 2 18V6Zm0 3L5 8v10q0 7 11 14 11-7 11-14V8Z"/><path d="M12.5 9.5h11.5l-3 3h-8.5a1 1 0 0 0 0 2h7.5q3 0 4 3l-5 5h-11l3-3h8.7a1 1 0 0 0 0-2h-7.2a4 4 0 0 1 0-8Z"/></svg>Admin menu</h1>
                    <nav aria-label="Admin categories"></nav>
                    <div class="field-utility"><button data-field-action="duty.toggle" hidden></button><button data-field-close><kbd>Esc</kbd>Close</button></div>
                </header>
                <button id="fieldMarker" data-field-picker ${limited ? 'tabindex="-1"' : 'aria-label="Select another player"'} hidden></button>
                <svg class="field-cross" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" aria-hidden="true">
                    <path d="M1 12h6m10 0h6M12 1v6m0 10v6"/><circle cx="12" cy="12" r="1" stroke="none" fill="#ffad40"/>
                </svg>
                <div class="field-dock">
                    <div class="field-target">
                        <div class="field-person"></div>
                        ${limited ? '' : `<div class="field-select">
                            <button data-field-picker><kbd>Tab</kbd> Find player</button>
                            <button data-field-dir="-1" aria-label="Previous player"><kbd>Q</kbd> Previous</button>
                            <button data-field-dir="1" aria-label="Next player">Next <kbd>E</kbd></button>
                        </div>`}
                    </div>
                    <div class="field-actions"></div>
                </div>
            </div>
            <div class="field-overlay" hidden></div>`;
        root.hidden = false;
        setTarget(limited ? payload.target : playerById(payload.target?.id));
        render();
    }

    function close() {
        root.hidden = true;
        root.replaceChildren();
        selected = popup = null;
        segments = [];
    }

    root.addEventListener('click', onClick);
    root.addEventListener('input', event => {
        if (event.target.id !== 'fieldSearch') return;
        pickerId = null;
        updateList();
    });
    root.addEventListener('pointermove', event => focusAction(event.target.closest('.field-command')));

    return { open, close, render, onKeyDown, setMarker };
})();
