-- Small helpers used by both the client and the server scripts.
-- Loaded first (see fxmanifest.lua), so the scripts can use SxAdminUtil at load time.
SxAdminUtil = {}

-- Rounds value to `places` decimal places (default 0).
function SxAdminUtil.round(value, places)
    local factor = 10 ^ (places or 0)
    return math.floor(value * factor + 0.5) / factor
end

-- Clamps value to [minimum, maximum]. Non-numeric input becomes the minimum.
function SxAdminUtil.clamp(value, minimum, maximum)
    value = tonumber(value) or minimum
    if value < minimum then return minimum end
    if value > maximum then return maximum end
    return value
end

-- Removes leading and trailing whitespace. nil becomes an empty string.
function SxAdminUtil.trim(value)
    return (tostring(value or ''):match('^%s*(.-)%s*$'))
end
