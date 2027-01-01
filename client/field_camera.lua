local Camera = {}
local active

function Camera.stop()
    local view = active
    if not view then return end
    active = nil
    ClearInterval(view.timer)

    local rendering = GetRenderingCam()
    local ownsView = rendering == view.cam or rendering == -1 or rendering == 0
    if DoesCamExist(view.cam) then
        SetCamActive(view.cam, false)
        DestroyCam(view.cam, false)
    end
    if not ownsView then return end

    if view.previous ~= 0 and DoesCamExist(view.previous) then
        SetCamActive(view.previous, true)
    else
        RenderScriptCams(false, false, 0, true, true)
    end
    if view.restorePed ~= 0 and DoesEntityExist(view.restorePed) then
        SetFocusEntity(view.restorePed)
    else
        ClearFocus()
    end
end

function Camera.refresh(player)
    if not active then return end
    local previous = active.player
    if not player or player.id ~= previous.id or player.citizenid ~= previous.citizenid
        or player.license ~= previous.license or player.name ~= previous.name then
        Camera.stop()
        return
    end
    active.player = player
end

-- Keep a stable viewing angle while the player turns. A wall shortens the camera arm.
local function place(view, pos, ped)
    local vehicle = ped ~= 0 and IsPedInAnyVehicle(ped, false)
    local distance = vehicle and 6.5 or 3.8
    local dx, dy = view.x * distance, view.y * distance
    local dz = vehicle and 2.3 or 1.15
    local x, y, z = pos.x, pos.y, pos.z + 0.25
    if view.ray then
        local status, hit, point = GetShapeTestResult(view.ray)
        if status ~= 1 then
            view.ray = nil
            view.limit = 1.0
            if status == 2 and (hit == 1 or hit == true) then
                local length = math.sqrt((point.x - x)^2 + (point.y - y)^2 + (point.z - z)^2)
                view.limit = math.max(0.12, math.min(1.0, (length - 0.22) / math.sqrt(distance^2 + dz^2)))
            end
        end
    end
    if not view.ray and ped ~= 0 and GetGameTimer() >= view.nextProbe then
        view.ray = StartShapeTestCapsule(x, y, z, x + dx, y + dy, z + dz, 0.14, 17, ped, 7)
        view.nextProbe = GetGameTimer() + 65
    end
    local scale = view.limit
    SetCamCoord(view.cam, x + dx * scale, y + dy * scale, z + dz * scale)
    PointCamAtCoord(view.cam, x, y, z)
end

local function follow(view)
    if active ~= view then return end
    local player = view.player
    local index = GetPlayerFromServerId(player.id)
    local name = index ~= -1 and GetPlayerName(index)
    if name and name ~= player.name then
        Camera.stop()
        return
    end

    local ped = name and GetPlayerPed(index) or 0
    if ped ~= 0 and DoesEntityExist(ped) then
        if view.ped ~= ped then
            view.ped = ped
            view.waiting = nil
            SetFocusEntity(ped)
        end
        place(view, GetEntityCoords(ped), ped)
        return
    end

    -- Request the distant scene without teleporting the staff member or their vehicle.
    local coords = player.coords
    local now = GetGameTimer()
    view.waiting = view.waiting or now
    if not coords or now - view.waiting > 5500 then
        Camera.stop()
        view.notify('Could not load this player. Use Spectate to follow them.', 'warning')
        return
    end
    if view.ped ~= 0 or view.lastCoords ~= coords then
        view.ped = 0
        view.lastCoords = coords
        view.ray, view.limit = nil, 1.0
        RequestCollisionAtCoord(coords.x, coords.y, coords.z)
        SetFocusPosAndVel(coords.x, coords.y, coords.z, 0.0, 0.0, 0.0)
        place(view, coords, 0)
    end
end

function Camera.start(player, noclipCam, restorePed, notify)
    if not player or player.id == cache.serverId then return Camera.stop() end
    local angle = math.rad(player.coords and player.coords.h or 0)
    if active then
        active.player = player
        active.x, active.y = math.sin(angle), -math.cos(angle)
        active.ped, active.waiting, active.lastCoords = nil, nil, nil
        active.ray, active.limit, active.nextProbe = nil, 1.0, 0
        follow(active)
        return
    end
    local previous = GetRenderingCam()
    if previous > 0 and previous ~= noclipCam and DoesCamExist(previous) then return end

    local cam = CreateCam('DEFAULT_SCRIPTED_CAMERA', false)
    if cam == 0 or not DoesCamExist(cam) then return end
    local view = {
        player = player, cam = cam, previous = previous == noclipCam and noclipCam or 0,
        restorePed = restorePed, notify = notify, x = math.sin(angle), y = -math.cos(angle),
        limit = 1.0, nextProbe = 0
    }
    active = view
    view.timer = SetInterval(follow, 0, view)
    follow(view)
    if active ~= view then return end
    SetCamFov(cam, 48.0)
    SetCamActive(cam, true)
    RenderScriptCams(true, false, 0, true, true)
end

return Camera
