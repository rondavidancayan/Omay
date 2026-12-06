-- ============================================================================
-- OMAY x A Game About Digging a Hole (UE5.2 + VoxelFree) — Live Voxel Mod
-- Real 3D Voxel Dirt Fill (AddSphere) for Trollers & Voxel Dig (RemoveSphere)
-- for Helpers, scaled by TikTok Coin value, with Fused In-Game Depth Goal HUD!
-- ============================================================================

local QUEUE_FILE = [[C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\digging_queue.txt]]
local PROC_FILE  = [[C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\digging_queue_proc.txt]]
local DEPTH_FILE = [[C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\digging_depth.txt]]

local surfaceZ = nil
local holeX = nil
local holeY = nil
local holeBottomZ = nil
local goalMeters = 100
local goalAnnounced = false
local shieldUntil = 0

local function logMsg(msg)
    print("[OMAY_Digging] " .. tostring(msg) .. "\n")
end

local function readQueueLines()
    os.remove(PROC_FILE)
    local okRename = os.rename(QUEUE_FILE, PROC_FILE)
    local target = okRename and PROC_FILE or QUEUE_FILE
    local f = io.open(target, "r")
    if not f then return nil end
    local content = f:read("*a")
    f:close()
    if okRename then
        os.remove(PROC_FILE)
    else
        local w = io.open(QUEUE_FILE, "w")
        if w then w:close() end
    end
    if not content or content == "" then return nil end
    local items = {}
    for line in content:gmatch("[^\r\n]+") do
        local action, sender, gift, count = line:match("^([^|]+)|([^|]*)|([^|]*)|?(.*)$")
        if action and action ~= "" then
            table.insert(items, {
                command = action,
                sender = (sender ~= "" and sender) or "Viewer",
                gift = gift or "",
                count = math.max(1, math.min(10, tonumber(count) or 1))
            })
        end
    end
    return items
end

local function getLocalPawn()
    local pawn = nil
    pcall(function()
        local pcs = FindAllOf("PlayerController")
        if pcs then
            for _, pc in ipairs(pcs) do
                if pc and pc:IsValid() then
                    local isLocal = false
                    pcall(function() isLocal = pc:IsLocalController() end)
                    if isLocal and pc.Pawn and pc.Pawn:IsValid() then
                        pawn = pc.Pawn
                        break
                    end
                end
            end
        end
    end)
    if not pawn or not pawn:IsValid() then
        pcall(function()
            local c = FindFirstOf("CubicDestruction_FirstPersonCharacter_C")
            if c and c:IsValid() then pawn = c end
        end)
    end
    if not pawn or not pawn:IsValid() then
        pcall(function()
            local c = FindFirstOf("Character")
            if c and c:IsValid() then pawn = c end
        end)
    end
    return pawn
end

local function getVoxelWorld()
    local vw = nil
    pcall(function()
        local found = FindFirstOf("VoxelWorld")
        if found and found:IsValid() then vw = found end
    end)
    if not vw or not vw:IsValid() then
        pcall(function()
            local actors = FindAllOf("Actor")
            if actors then
                for _, act in ipairs(actors) do
                    if act and act:IsValid() then
                        local cname = act:GetClass():GetFName():ToString()
                        if cname:find("VoxelWorld") then
                            vw = act
                            break
                        end
                    end
                end
            end
        end)
    end
    return vw
end

local function getSphereTools()
    local tools = nil
    pcall(function()
        tools = StaticFindObject("/Script/Voxel.Default__VoxelSphereTools")
    end)
    if not tools or not tools:IsValid() then
        pcall(function()
            tools = FindFirstOf("VoxelSphereTools")
        end)
    end
    return tools
end

local function printOnScreen(text, r, g, b, duration)
    pcall(function()
        local ksl = StaticFindObject("/Script/Engine.Default__KismetSystemLibrary")
        local pawn = getLocalPawn()
        if ksl and ksl:IsValid() and pawn and pawn:IsValid() then
            ksl:PrintString(
                pawn,
                tostring(text),
                true,
                false,
                { R = r or 1.0, G = g or 1.0, B = b or 1.0, A = 1.0 },
                duration or 4.5
            )
        end
    end)
end

local function getActorLoc(pawn)
    local loc = nil
    pcall(function()
        loc = pawn:K2_GetActorLocation()
    end)
    if loc and loc.X ~= nil and loc.Y ~= nil and loc.Z ~= nil then
        return { X = loc.X, Y = loc.Y, Z = loc.Z }
    end
    return nil
end

local function teleportPawn(pawn, x, y, z)
    local ok = pcall(function()
        local rot = pawn:K2_GetActorRotation()
        pawn:K2_TeleportTo({ X = x, Y = y, Z = z }, rot)
    end)
    if not ok then
        pcall(function()
            pawn:K2_SetActorLocation({ X = x, Y = y, Z = z }, false, {}, true)
        end)
    end
end

local function getCurrentDepthMeters(loc)
    if not loc then return 0 end
    if surfaceZ == nil then
        -- Lock initial yard surface Z once (never auto-raise when jumping/jetpacking/teleported!)
        surfaceZ = loc.Z
        logMsg(string.format("Locked yard surfaceZ = %.1f", surfaceZ))
    end
    return math.max(0, math.floor((surfaceZ - loc.Z) / 100.0 + 0.5))
end

local function writeDepthFile(depth)
    pcall(function()
        local f = io.open(DEPTH_FILE, "w")
        if f then
            local remShield = math.max(0, math.floor(shieldUntil - os.time()))
            f:write(string.format("%d|%d|%d\n", depth, goalMeters, remShield))
            f:close()
        end
    end)
end

local loggedFnSigs = {}

local function callVoxelSphereTool(fnName, vw, pos, radiusCm)
    local tools = getSphereTools()
    if not tools or not tools:IsValid() then return false, "VoxelSphereTools not found" end
    local fn = StaticFindObject("/Script/Voxel.VoxelSphereTools:" .. fnName)
    if not fn or not fn:IsValid() then
        return false, "UFunction not found: " .. fnName
    end

    local args = {}
    local sigParts = {}
    fn:ForEachProperty(function(prop)
        local pname = prop:GetFName():ToString()
        local pcls = prop:GetClass():GetFName():ToString()
        if pname == "ReturnValue" then return end
        table.insert(sigParts, pname .. ":" .. pcls)

        local low = pname:lower()
        if pcls == "ObjectProperty" then
            table.insert(args, vw)
        elseif low == "position" or low == "center" or low == "location" then
            table.insert(args, pos)
        elseif low == "radius" then
            table.insert(args, radiusCm)
        elseif pcls == "BoolProperty" then
            if low:find("updaterender") or low:find("converttovoxel") or low:find("worldspace") then
                table.insert(args, true)
            else
                table.insert(args, false)
            end
        elseif pcls == "ArrayProperty" then
            table.insert(args, {})
        elseif pcls == "StructProperty" then
            table.insert(args, {})
        elseif pcls == "FloatProperty" or pcls == "DoubleProperty" or pcls == "IntProperty" or pcls == "ByteProperty" or pcls == "EnumProperty" then
            table.insert(args, 0)
        else
            table.insert(args, nil)
        end
    end)

    if not loggedFnSigs[fnName] then
        loggedFnSigs[fnName] = true
        logMsg(fnName .. " signature (" .. tostring(#args) .. " args): " .. table.concat(sigParts, ", "))
    end

    local ok, err = pcall(function()
        tools[fnName](tools, table.unpack(args))
    end)
    return ok, err
end

local function ensureHoleSpot(vw, pawnPos)
    -- If hole spot not locked yet, lock to center of VoxelWorld (the backyard dig area) or player's first yard position
    if holeX == nil or holeY == nil then
        local vwLoc = nil
        if vw and vw:IsValid() then
            pcall(function() vwLoc = vw:K2_GetActorLocation() end)
        end
        if vwLoc and vwLoc.X ~= nil and vwLoc.Y ~= nil then
            holeX = vwLoc.X
            holeY = vwLoc.Y
        elseif pawnPos then
            holeX = pawnPos.X
            holeY = pawnPos.Y
        else
            return false
        end
        if surfaceZ == nil and pawnPos then surfaceZ = pawnPos.Z end
        holeBottomZ = (surfaceZ or (pawnPos and pawnPos.Z) or 100.0) - 95.0
        logMsg(string.format("Locked single dig spot at (%.0f, %.0f), groundZ=%.0f", holeX, holeY, holeBottomZ))
    end
    return true
end

local function isPlayerNearHole(pawnPos, margin)
    if not pawnPos or holeX == nil or holeY == nil then return false end
    local dx = pawnPos.X - holeX
    local dy = pawnPos.Y - holeY
    return (dx * dx + dy * dy) <= (margin * margin)
end

local lastGalaxyTime = 0

local function doVoxelFill(radiusCm, liftToSurface, label, sender, gift)
    local pawn = getLocalPawn()
    local vw = getVoxelWorld()
    if not vw then
        logMsg("Fill skipped: missing VoxelWorld")
        return
    end
    local pos = pawn and getActorLoc(pawn) or nil
    if surfaceZ == nil and pos then surfaceZ = pos.Z end
    if not ensureHoleSpot(vw, pos) then return end

    -- Anti-spam cooldown for Galaxy MEGA Refill (2s)
    if liftToSurface then
        local now = os.time()
        if now - lastGalaxyTime < 2 then return end
        lastGalaxyTime = now
    end

    -- Yard ground level (~95cm below standing capsule center)
    local groundLevelZ = (surfaceZ or 120.0) - 95.0
    local safeRadius = math.min(radiusCm, 380.0)

    -- Strict ceiling: top of dirt sphere NEVER rises above yard grass (zero bumps on lawn!)
    local maxFillCenterZ = groundLevelZ - safeRadius - 35.0
    local targetZ = math.min(maxFillCenterZ, holeBottomZ or maxFillCenterZ)
    local fillPos = { X = holeX, Y = holeY, Z = targetZ }

    -- ONLY lift the player if they are actually inside/near the main hole (never lift them inside the shed!)
    local nearHole = isPlayerNearHole(pos, safeRadius + 130.0)
    local topOfDirtZ = targetZ + safeRadius
    local safeZ = nil
    if pawn and pos and nearHole then
        local desiredZ = liftToSurface and ((surfaceZ or pos.Z) + 40.0) or math.max(pos.Z + 35.0, topOfDirtZ + 125.0)
        safeZ = math.min((surfaceZ or pos.Z) + 45.0, desiredZ)
        teleportPawn(pawn, pos.X, pos.Y, safeZ)
    end

    local ok, err = callVoxelSphereTool("AddSphere", vw, fillPos, safeRadius)
    if not ok then
        if pawn and pos and nearHole then teleportPawn(pawn, pos.X, pos.Y, pos.Z) end
        logMsg("AddSphere error: " .. tostring(err))
        return
    end

    -- Advance holeBottomZ upward (clamped at ground level)
    holeBottomZ = math.min(groundLevelZ, targetZ + (safeRadius * 0.85))

    -- For MEGA Refill (Galaxy), stack 2 more underground shaft plugs strictly below yard grass
    if liftToSurface then
        for i = 1, 2 do
            local stackZ = math.min(maxFillCenterZ, targetZ + (i * 200.0))
            if stackZ <= maxFillCenterZ then
                callVoxelSphereTool("AddSphere", vw, { X = holeX, Y = holeY, Z = stackZ }, math.min(300.0, safeRadius))
            end
        end
        holeBottomZ = groundLevelZ
    end

    logMsg(string.format("AddSphere OK (ONE-SPOT) r=%s at (%.0f,%.0f,%.0f) nearHole=%s", tostring(safeRadius), fillPos.X, fillPos.Y, fillPos.Z, tostring(nearHole)))
    local depth = math.max(0, math.floor(((surfaceZ or 120.0) - (holeBottomZ + 95.0)) / 100.0 + 0.5))
    writeDepthFile(depth)
end

local function doVoxelBlast(radiusCm, label, sender, gift)
    local pawn = getLocalPawn()
    local vw = getVoxelWorld()
    if not vw then
        logMsg("Blast skipped: missing VoxelWorld")
        return
    end
    local pos = pawn and getActorLoc(pawn) or nil
    if surfaceZ == nil and pos then surfaceZ = pos.Z end
    if not ensureHoleSpot(vw, pos) then return end

    -- Always carve deeper at the ONE locked main hole spot (works even when player is inside the shed!)
    local curBottom = holeBottomZ or ((surfaceZ or 120.0) - 95.0)
    -- If player manually dug deeper than holeBottomZ inside the hole, sync down to their feet
    if pos and isPlayerNearHole(pos, 260.0) and (pos.Z - 90.0) < curBottom then
        curBottom = pos.Z - 90.0
    end

    local digZ = curBottom - (radiusCm * 0.55)
    local digPos = { X = holeX, Y = holeY, Z = digZ }
    local ok, err = callVoxelSphereTool("RemoveSphere", vw, digPos, radiusCm)
    if not ok then
        logMsg("RemoveSphere error: " .. tostring(err))
        return
    end

    holeBottomZ = digZ - (radiusCm * 0.35)
    logMsg(string.format("RemoveSphere OK (ONE-SPOT) r=%s at (%.0f,%.0f,%.0f) newBottom=%.0f", tostring(radiusCm), digPos.X, digPos.Y, digPos.Z, holeBottomZ))

    local depth = math.max(0, math.floor(((surfaceZ or 120.0) - (holeBottomZ + 95.0)) / 100.0 + 0.5))
    writeDepthFile(depth)
end

-- 1:1 Symmetric Balanced Coin -> Voxel Power Map (Helper vs Troller exact mirror!)
local COMMANDS = {
    -- HELPERS (8 Tiers: 1c, 5c, 10c, 20c, 99c, 299c, 500c, 1000c)
    dig_blast_1   = { side = "help",  type = "blast",  radius = 45,  cd = 1.2, label = "0.45m Small Scoop" },
    dig_blast_5   = { side = "help",  type = "blast",  radius = 85,  cd = 1.5, label = "0.85m Shovel Burst" },
    dig_blast_10  = { side = "help",  type = "blast",  radius = 125, cd = 1.5, label = "1.25m Power Drill" },
    dig_shield_12 = { side = "help",  type = "shield", sec = 12,     cd = 1.0, label = "12s Troll Shield" },
    dig_blast_99  = { side = "help",  type = "blast",  radius = 250, cd = 2.0, label = "2.5m Dynamite!" },
    dig_blast_299 = { side = "help",  type = "god",    sec = 15, radius = 330, cd = 2.5, label = "3.3m Crater + 15s" },
    dig_shield_60 = { side = "help",  type = "god",    sec = 30, radius = 380, cd = 3.0, label = "3.8m Blast + 30s" },
    dig_blast_1000= { side = "help",  type = "god",    sec = 45, radius = 440, cd = 3.5, label = "4.4m MEGA + 45s!" },

    -- TROLLERS (Exact 1:1 Coin & Power Mirror: 1c, 5c, 10c, 30c, 100c, 299c, 500c, 1000c)
    dig_fill_1    = { side = "troll", type = "fill",   radius = 45,  cd = 1.2, label = "+0.45m Dirt Clump" },
    dig_fill_5    = { side = "troll", type = "fill",   radius = 85,  cd = 1.5, label = "+0.85m Dirt Pile" },
    dig_fill_10   = { side = "troll", type = "fill",   radius = 125, cd = 1.5, label = "+1.25m Rock Fill" },
    dig_fill_30   = { side = "troll", type = "fill",   radius = 185, cd = 2.0, label = "+1.85m Mudslide" },
    dig_fill_100  = { side = "troll", type = "fill",   radius = 250, cd = 2.0, label = "+2.5m Cave-In!" },
    dig_fill_299  = { side = "troll", type = "fill",   radius = 330, cd = 2.5, label = "+3.3m Avalanche!" },
    dig_fill_500  = { side = "troll", type = "fill",   radius = 380, cd = 3.0, label = "+3.8m Landslide!" },
    dig_fill_1000 = { side = "troll", type = "fill",   radius = 380, cd = 3.5, label = "Shaft Refill+Top!", surface = true },

    -- GOAL & RESET CONTROLS
    dig_goal_100    = { side = "meta",  type = "goal",  meters = 100 },
    dig_goal_150    = { side = "meta",  type = "goal",  meters = 150 },
    dig_goal_250    = { side = "meta",  type = "goal",  meters = 250 },
    dig_goal_500    = { side = "meta",  type = "goal",  meters = 500 },
    dig_reset_z     = { side = "meta",  type = "reset_z" },
    dig_round_reset = { side = "meta",  type = "round_reset" }
}

local lastCmdTime = {}

local function doFullLevelReset()
    surfaceZ = nil
    holeX = nil
    holeY = nil
    holeBottomZ = nil
    cachedDepthWidget = nil
    goalAnnounced = false
    lastGalaxyTime = 0
    shieldUntil = 0
    lastCmdTime = {}
    writeDepthFile(0)

    -- 1. Try UE5 native PlayerController:RestartLevel() for a 100% fresh yard, dirt & ores
    local restarted = false
    pcall(function()
        local pc = FindFirstOf("PlayerController")
        if pc and pc:IsValid() then
            pc:RestartLevel()
            restarted = true
            logMsg("Round Reset: PlayerController:RestartLevel() OK!")
        end
    end)

    -- 2. Fallback: GameplayStatics:OpenLevel(MainLevel)
    if not restarted then
        pcall(function()
            local gs = StaticFindObject("/Script/Engine.Default__GameplayStatics")
            local pawn = getLocalPawn()
            if gs and gs:IsValid() and pawn and pawn:IsValid() then
                gs:OpenLevel(pawn, FName("MainLevel"), true, "")
                restarted = true
                logMsg("Round Reset: GameplayStatics:OpenLevel(MainLevel) OK!")
            end
        end)
    end

    -- 3. Final fallback: Refill shaft & return to surface
    if not restarted then
        doVoxelFill(380, true, "New Round Reset", "OMAY", "WIN")
    end
end

local function processCommand(item)
    local customGoal = tostring(item.command or ""):match("^dig_goal_(%d+)$")
    if customGoal then
        goalMeters = math.max(10, tonumber(customGoal) or 100)
        goalAnnounced = false
        logMsg("Updated in-game goal to " .. tostring(goalMeters) .. "m")
        return
    end
    local spec = COMMANDS[item.command]
    if not spec then return end
    local now = os.clock()

    if spec.type == "goal" then
        goalMeters = spec.meters
        goalAnnounced = false
        return
    end
    if spec.type == "reset_z" then
        local pawn = getLocalPawn()
        local pos = pawn and getActorLoc(pawn) or nil
        if pos then
            surfaceZ = pos.Z
            holeX = pos.X
            holeY = pos.Y
            holeBottomZ = pos.Z - 95.0
            logMsg(string.format("Set Hole Spot & 0m at (%.0f, %.0f, %.0f)", holeX, holeY, surfaceZ))
        end
        goalAnnounced = false
        return
    end
    if spec.type == "round_reset" then
        doFullLevelReset()
        return
    end

    -- Per-command cooldown so 1c spam never overwhelms or lags the game
    if spec.cd and (now - (lastCmdTime[item.command] or 0)) < spec.cd then
        return
    end
    lastCmdTime[item.command] = now

    local wallNow = os.time()
    if spec.side == "troll" and wallNow < shieldUntil then
        logMsg(string.format("Blocked troll %s (shield %ds left)", tostring(item.command), math.max(1, math.floor(shieldUntil - wallNow))))
        return
    end

    if spec.type == "shield" then
        shieldUntil = math.min(wallNow + 30, math.max(wallNow, shieldUntil) + spec.sec)
    elseif spec.type == "god" then
        shieldUntil = math.min(wallNow + 30, math.max(wallNow, shieldUntil) + spec.sec)
        doVoxelBlast(spec.radius, spec.label, item.sender, item.gift)
    elseif spec.type == "fill" then
        doVoxelFill(spec.radius, spec.surface == true, spec.label, item.sender, item.gift)
    elseif spec.type == "blast" then
        doVoxelBlast(spec.radius, spec.label, item.sender, item.gift)
    end
end

-- Poll OMAY queue every 250ms on Game Thread
LoopAsync(250, function()
    local items = readQueueLines()
    if items and #items > 0 then
        ExecuteInGameThread(function()
            for _, item in ipairs(items) do
                pcall(processCommand, item)
            end
        end)
    end
    return false
end)

local cachedDepthWidget = nil

local function updateNativeDepthHUD(fallbackDepth)
    local realDepth = fallbackDepth
    pcall(function()
        if not cachedDepthWidget or not cachedDepthWidget:IsValid() then
            cachedDepthWidget = nil
            local texts = FindAllOf("TextBlock")
            if texts then
                for _, tb in ipairs(texts) do
                    if tb and tb:IsValid() then
                        local ok, ft = pcall(function() return tb:GetText():ToString() end)
                        if ok and ft and ft:match("^%d+m") then
                            cachedDepthWidget = tb
                            logMsg("Hooked native HUD Depth TextBlock: " .. ft)
                            break
                        end
                    end
                end
            end
        end
        if cachedDepthWidget and cachedDepthWidget:IsValid() then
            local ok, cur = pcall(function() return cachedDepthWidget:GetText():ToString() end)
            if ok and cur then
                local num = tonumber(cur:match("^(%d+)m"))
                if num then realDepth = num end
            end
            local remShield = math.max(0, math.floor(shieldUntil - os.time()))
            local sTag = remShield > 0 and string.format(" [SHIELD %ds]", remShield) or ""
            local newTxt = realDepth >= goalMeters
                and string.format("%dm / %dm GOAL REACHED! WIN!", realDepth, goalMeters)
                or string.format("%dm / %dm GOAL%s", realDepth, goalMeters, sTag)
            pcall(function() cachedDepthWidget:SetText(FText(newTxt)) end)
        end
    end)
    return realDepth
end

-- Live Depth Tracker (tracks true hole depth even while selling ores inside the shed!)
LoopAsync(500, function()
    ExecuteInGameThread(function()
        local pawn = getLocalPawn()
        if not pawn then return end
        local pos = getActorLoc(pawn)
        if not pos then return end
        local playerDepth = getCurrentDepthMeters(pos)
        if holeX ~= nil and holeY ~= nil and isPlayerNearHole(pos, 260.0) then
            local feetZ = pos.Z - 95.0
            if holeBottomZ == nil or feetZ < holeBottomZ then
                holeBottomZ = feetZ
            end
        end
        local holeDepth = 0
        if surfaceZ ~= nil and holeBottomZ ~= nil then
            holeDepth = math.max(0, math.floor((surfaceZ - (holeBottomZ + 95.0)) / 100.0 + 0.5))
        end
        local depth = updateNativeDepthHUD(math.max(playerDepth, holeDepth))
        writeDepthFile(depth)
    end)
    return false
end)

-- Clear any stale queue lines left over from before the game launched
pcall(function()
    local w = io.open(QUEUE_FILE, "w")
    if w then w:close() end
end)

logMsg("OMAY_Digging UE4SS Voxel Mod Loaded! Goal = " .. tostring(goalMeters) .. "m")
