function renderHousing() {
    return panel('SD Housing', `
        <p class="muted small">Manage properties, ownership, doors and listings in the housing admin panel.</p>
        <button type="button" class="btn primary" id="openSDHousing">${icon('house')}<span>Open SD Housing</span></button>
    `, { iconName: 'house' });
}
document.addEventListener('click', async event => {
    const button = event.target.closest('#openSDHousing');
    if (!button || button.disabled) return;
    button.disabled = true;
    try {
        const result = await nui('housing', {});
        if (!result?.ok) toast(result?.message || 'Could not open SD Housing.', 'error');
    } finally {
        button.disabled = false;
    }
});
