local kinds = {
    WEAPONINFO_FILE = 'weapons',
    WEAPONINFO_FILE_PATCH = 'weapons',
    PED_METADATA_FILE = 'peds',
    VEHICLE_METADATA_FILE = 'vehicles'
}

local permissionsByKind = { weapons = 'items', peds = 'staff', vehicles = 'vehicles' }
local indexed = {}

local function readModels(resource, path, kind, result)
    local xml = LoadResourceFile(resource, path)
    if not xml then return end

    xml = xml:gsub('<!%-%-.-%-%->', '')
    local tag = kind == 'vehicles' and 'modelName' or 'Name'
    local names = result[kind]
    for name in xml:gmatch('<' .. tag .. '>%s*([%w_%-]+)%s*</' .. tag .. '>') do
        if kind ~= 'weapons' or name:upper():sub(1, 7) == 'WEAPON_' then
            names[#names + 1] = name
        end
    end
end

-- data_file paths can point at a single file or at nested packs such as **/weapons.meta.
local function scan(resource, folder, glob, kind, result)
    local segment, tail = glob:match('^([^/]+)/?(.*)$')
    if not segment or segment == '..' then return end

    if not segment:find('*', 1, true) then
        if tail == '' then
            readModels(resource, folder .. segment, kind, result)
        else
            scan(resource, folder .. segment .. '/', tail, kind, result)
        end
        return
    end

    local recursive = segment == '**'
    if recursive then scan(resource, folder, tail, kind, result) end

    local ok, dir = pcall(io.readdir, ('@%s/%s'):format(resource, folder))
    if not ok or not dir then return end
    local pattern = '^' .. segment:gsub('([^%w*])', '%%%1'):gsub('%*', '.*') .. '$'
    for entry in dir:lines() do
        if entry:sub(1, 1) ~= '.' and entry:match(pattern) then
            local path = folder .. entry
            if not recursive and tail == '' then
                readModels(resource, path, kind, result)
            elseif not entry:match('%.y%w%w$') and not entry:match('%.meta$') then
                scan(resource, path .. '/', recursive and glob or tail, kind, result)
            end
        end
    end
    dir:close()
end

local function indexResource(resource)
    local result
    for i = 0, GetNumResourceMetadata(resource, 'data_file') - 1 do
        local kind = kinds[GetResourceMetadata(resource, 'data_file', i)]
        if kind then
            local extra = GetResourceMetadata(resource, 'data_file_extra', i)
            local glob = extra and json.decode(extra)
            if type(glob) == 'string' then
                result = result or {}
                result[kind] = result[kind] or {}
                glob = glob:gsub('^%./', ''):gsub('%*%*/%*%*/', '**/')
                local ok, err = pcall(scan, resource, '', glob, kind, result)
                if not ok then lib.print.warn(('Cannot read %s/%s: %s'):format(resource, glob, err)) end
            end
        end
    end
    indexed[resource] = result
end

AddEventHandler('onResourceStart', indexResource)
AddEventHandler('onResourceStop', function(resource)
    indexed[resource] = nil
end)

for i = 0, GetNumResources() - 1 do
    local resource = GetResourceByFindIndex(i)
    if resource and GetResourceState(resource) == 'started' then indexResource(resource) end
end

return function(permissions)
    local result = {}
    for resource, models in pairs(indexed) do
        for kind, names in pairs(models) do
            if #names > 0 and (permissions.all or permissions[permissionsByKind[kind]]) then
                result[kind] = result[kind] or {}
                result[kind][resource] = names
            end
        end
    end
    return result
end
