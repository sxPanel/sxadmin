local function registry(resource, method)
    if GetResourceState(resource) ~= 'started' then return {} end
    local ok, rows = pcall(function()
        local api = exports[resource]
        return api[method](api)
    end)
    if ok and type(rows) == 'table' then return rows end
    return {}
end

local function catalog(key)
    local list, seen = {}, {}
    local function add(code, label, resource)
        if type(code) ~= 'string' or code == '' then return end
        local id = code:lower()
        if seen[id] then
            if resource then seen[id].resource = resource end
            return
        end
        local row = { [key] = code, label = tostring(label ~= '' and label or code), resource = resource }
        list[#list + 1] = row
        seen[id] = row
    end

    local function finish(packs)
        for resource, models in pairs(packs or {}) do
            for _, model in ipairs(models) do
                local code = key == 'name' and model:upper() or model
                add(code, code:gsub('^WEAPON_', ''):gsub('_', ' '), resource)
            end
        end
        table.sort(list, function(a, b)
            local first, second = a.label:lower(), b.label:lower()
            if first == second then return a[key] < b[key] end
            return first < second
        end)
        return list
    end
    return add, finish, seen
end

local function inventory(addons)
    local item, items = catalog('name')
    local weapon, weapons = catalog('name')
    local definitions = registry(Config.Integrations.InventoryResource, 'Items')
    if not next(definitions) then definitions = Config.Items end

    for key, data in pairs(definitions) do
        if type(data) == 'table' then
            local name = data.name or key
            item(name, data.label)
            if data.weapon or tostring(name):upper():sub(1, 7) == 'WEAPON_' then
                local code = type(data.model) == 'string' and data.model or name
                weapon(tostring(code):upper(), data.label)
            end
        else
            item(key)
        end
    end
    for _, data in ipairs(Config.Weapons) do weapon(data.name:upper(), data.label) end
    for _, data in pairs(registry('qbx_core', 'GetWeapons')) do
        if data.name and IsWeaponValid(joaat(data.name)) then weapon(data.name:upper(), data.label) end
    end
    return items(), weapons(addons)
end

local function vehicles(addons)
    local add, finish, seen = catalog('model')
    for key, data in pairs(registry('qbx_core', 'GetVehiclesByName')) do
        local model = data.model or key
        local label = data.name or data.label or model
        local brand = data.brand or ''
        if brand ~= '' and label:lower():find(brand:lower(), 1, true) ~= 1 then
            label = brand .. ' ' .. label
        end
        add(model, label)
    end
    for _, data in ipairs(Config.Vehicles) do add(data.model, data.label) end
    local ok, models = pcall(GetAllVehicleModels)
    if not ok or type(models) ~= 'table' then return finish(addons) end
    for _, model in ipairs(models) do
        if type(model) == 'string' and not seen[model:lower()] then
            local display = GetDisplayNameFromVehicleModel(joaat(model))
            local label = display and display ~= 'CARNOTFOUND' and GetLabelText(display)
            add(model, label ~= 'NULL' and label or model)
        end
    end
    return finish(addons)
end

local function peds(addons)
    local add, finish = catalog('model')
    for _, data in ipairs(Config.Peds) do add(data.model, data.label) end
    if GetResourceState('qbx_appearance') == 'started' then
        local ok, data = pcall(lib.load, '@qbx_appearance.config.peds')
        if ok and data then
            for _, model in ipairs(data.models or {}) do add(model) end
        end
    end
    return finish(addons)
end

return function(snapshot)
    local permissions = snapshot.self.permissions
    local addons = snapshot.addons or {}
    local lists = {}
    if permissions.all or permissions.items then
        lists.items, lists.weapons = inventory(addons.weapons)
    end
    if permissions.all or permissions.vehicles then
        lists.vehicles = vehicles(addons.vehicles)
    end
    if permissions.all or permissions.staff then
        lists.peds = peds(addons.peds)
    end
    snapshot.addons = nil
    snapshot.catalog = lists
end
