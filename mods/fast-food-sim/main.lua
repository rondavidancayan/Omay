-- ============================================================================
-- OMAY x Fast Food Simulator (ProjectBakery UE5) — UE4SS Live Bridge
-- Verified against ProjectBakery-Windows.utoc & BP_BakeryGameState_Ingame_C
-- ============================================================================

local UEHelpers = require("UEHelpers")

local QUEUE_FILE = [[C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\ffs_queue.txt]]
local PROC_FILE  = [[C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\ffs_queue_proc.txt]]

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
                count = (count ~= "" and count) or "1"
            })
        end
    end
    return items
end

local function adjustNumericProp(obj, propNames, deltaOrVal, isAbsolute)
    if not obj or not obj:IsValid() then return false end
    for _, pname in ipairs(propNames) do
        local ok, cur = pcall(function() return obj[pname] end)
        if ok and type(cur) == "number" then
            pcall(function()
                obj[pname] = isAbsolute and deltaOrVal or math.max(0, cur + deltaOrVal)
            end)
            return true
        end
    end
    return false
end

local function getGameState()
    local gs = FindFirstOf("BP_BakeryGameState_Ingame_C")
    if gs and gs:IsValid() then return gs end
    gs = FindFirstOf("GameStateBase")
    if gs and gs:IsValid() then return gs end
    return nil
end

local function getLocalPlayerAndPawn()
    local pcs = FindAllOf("PlayerController")
    local chosenPc = nil
    if pcs then
        for _, candidate in ipairs(pcs) do
            if candidate:IsValid() then
                local isLocal = false
                pcall(function() isLocal = candidate:IsLocalController() end)
                if isLocal then
                    chosenPc = candidate
                    break
                end
                if not chosenPc then chosenPc = candidate end
            end
        end
    end
    if not chosenPc or not chosenPc:IsValid() then
        chosenPc = FindFirstOf("PlayerController")
    end
    local pawn = nil
    if chosenPc and chosenPc:IsValid() then
        pcall(function() pawn = chosenPc.Pawn end)
    end
    if not pawn or not pawn:IsValid() then
        pawn = FindFirstOf("BP_Player_C") or FindFirstOf("Character")
    end
    return chosenPc, pawn
end

local function dilateMatchingActors(patterns, dilation, durationMs)
    local affected = {}
    local actors = FindAllOf("Actor")
    if actors then
        for _, act in ipairs(actors) do
            if act:IsValid() then
                local cls = act:GetClass():GetFName():ToString()
                for _, pat in ipairs(patterns) do
                    if cls:find(pat) then
                        pcall(function()
                            act.CustomTimeDilation = dilation
                            table.insert(affected, act)
                        end)
                        break
                    end
                end
            end
        end
    end
    if #affected > 0 and durationMs and durationMs > 0 then
        ExecuteWithDelay(durationMs, function()
            ExecuteInGameThread(function()
                for _, act in ipairs(affected) do
                    pcall(function()
                        if act and act:IsValid() then act.CustomTimeDilation = 1.0 end
                    end)
                end
            end)
        end)
    end
    return #affected
end

local speedSeq = 0
local savedOrigWalkSpeed = nil

local function applySpeedMod(pawn, mult, dilation, durationMs)
    local move = nil
    pcall(function()
        move = pawn.CharacterMovement
        if move and move:IsValid() and type(move.MaxWalkSpeed) == "number" then
            if not savedOrigWalkSpeed then
                savedOrigWalkSpeed = move.MaxWalkSpeed
            end
        end
    end)
    local baseWalk = savedOrigWalkSpeed or 500
    speedSeq = speedSeq + 1
    local mySeq = speedSeq
    local ticks = math.max(1, math.floor(durationMs / 250))
    local function step(left)
        if mySeq ~= speedSeq then return end
        if not pawn or not pawn:IsValid() then return end
        if left <= 0 then
            pcall(function() pawn.CustomTimeDilation = 1.0 end)
            pcall(function() if move and move:IsValid() then move.MaxWalkSpeed = baseWalk end end)
            savedOrigWalkSpeed = nil
            return
        end
        pcall(function() pawn.CustomTimeDilation = dilation end)
        pcall(function() if move and move:IsValid() then move.MaxWalkSpeed = baseWalk * mult end end)
        ExecuteWithDelay(250, function()
            ExecuteInGameThread(function() step(left - 1) end)
        end)
    end
    step(ticks)
end

local timeSeq = 0
local savedOrigTimeMult = nil
local function setTempTimeMult(gs, multFactor, isAbsolute, durationMs)
    if not gs or not gs:IsValid() then return end
    pcall(function()
        if type(gs.GameTimeMultiplier) == "number" then
            if not savedOrigTimeMult and gs.GameTimeMultiplier > 0 then
                savedOrigTimeMult = gs.GameTimeMultiplier
            end
            local base = savedOrigTimeMult or 1.0
            gs.GameTimeMultiplier = isAbsolute and multFactor or (base * multFactor)
            timeSeq = timeSeq + 1
            local mySeq = timeSeq
            ExecuteWithDelay(durationMs, function()
                ExecuteInGameThread(function()
                    if mySeq == timeSeq and gs and gs:IsValid() and savedOrigTimeMult then
                        pcall(function() gs.GameTimeMultiplier = savedOrigTimeMult end)
                        savedOrigTimeMult = nil
                    end
                end)
            end)
        end
    end)
end

local profitSeq = 0
local savedOrigProfit = nil
local function setTempProfitMult(gs, multFactor, durationMs)
    if not gs or not gs:IsValid() then return end
    pcall(function()
        if type(gs.ProfitRate) == "number" then
            if not savedOrigProfit and gs.ProfitRate > 0 then
                savedOrigProfit = gs.ProfitRate
            end
            local base = savedOrigProfit or 1.0
            gs.ProfitRate = base * multFactor
            profitSeq = profitSeq + 1
            local mySeq = profitSeq
            ExecuteWithDelay(durationMs, function()
                ExecuteInGameThread(function()
                    if mySeq == profitSeq and gs and gs:IsValid() and savedOrigProfit then
                        pcall(function() gs.ProfitRate = savedOrigProfit end)
                        savedOrigProfit = nil
                    end
                end)
            end)
        end
    end)
end

local blackoutSeq = 0
local savedLightIntensities = {}

local function toggleKitchenLights(off)
    if off then
        local count = 0
        local types = { "PointLightComponent", "SpotLightComponent", "RectLightComponent", "DirectionalLightComponent", "SkyLightComponent" }
        for _, tname in ipairs(types) do
            local list = FindAllOf(tname)
            if list then
                for _, light in ipairs(list) do
                    if light:IsValid() then
                        pcall(function()
                            local key = light:GetFullName()
                            if not savedLightIntensities[key] then
                                local orig = light.Intensity
                                if type(orig) == "number" and orig > 0.05 then
                                    savedLightIntensities[key] = { light = light, intensity = orig }
                                end
                            end
                            light:SetIntensity(0.02)
                            count = count + 1
                        end)
                    end
                end
            end
        end
        print(string.format("[OMAY_FFS] Lights OFF (%d lights dimmed)\n", count))
    else
        local restored = 0
        for _, entry in pairs(savedLightIntensities) do
            pcall(function()
                if entry.light and entry.light:IsValid() then
                    entry.light:SetIntensity(entry.intensity)
                    restored = restored + 1
                end
            end)
        end
        savedLightIntensities = {}
        print(string.format("[OMAY_FFS] Lights RESTORED (%d lights)\n", restored))
    end
end

local function cleanWasteActors()
    local cleaned = 0
    local actors = FindAllOf("Actor")
    if actors then
        for _, act in ipairs(actors) do
            if act:IsValid() then
                local cls = act:GetClass():GetFName():ToString()
                -- Target exact waste/garbage items, NEVER BP_TrashCan_C!
                if cls:find("BP_WasteItem") or cls:find("BP_ToiletGarbage") then
                    pcall(function()
                        act:K2_DestroyActor()
                        cleaned = cleaned + 1
                    end)
                end
            end
        end
    end
    return cleaned
end

local function addRestaurantMoney(delta)
    local gs = getGameState()
    if not gs then return false end
    local updated = false
    pcall(function()
        if type(gs.RestaurantMoney) == "number" then
            local newVal = math.max(0, gs.RestaurantMoney + delta)
            gs.RestaurantMoney = newVal
            updated = true
            -- Fire UE5 RepNotify / delegate so HUD updates immediately
            pcall(function() gs:OnRep_RestaurantMoney() end)
            pcall(function() gs.OnRestaurantMoneyChanged:Broadcast(newVal) end)
        end
    end)
    if not updated then
        updated = adjustNumericProp(gs, { "RestaurantMoney", "Money", "Cash", "Balance" }, delta, false)
    end
    return updated
end

local workerCycleIdx = 0
local activeSpawnedWorkers = {}

local WORKER_PATHS = {
    "/Game/Blueprints/Characters/Player/AI_Server/BP_Player_AI_Server.BP_Player_AI_Server_C",
    "/Game/Blueprints/Characters/Player/AI_Busser/BP_Player_AI_Busser.BP_Player_AI_Busser_C",
    "/Game/Blueprints/Characters/Player/AI_Restocker/BP_Player_AI_Restocker.BP_Player_AI_Restocker_C"
}

local function loadWorkerClass(assetPath)
    local cls = StaticFindObject(assetPath)
    if cls and cls:IsValid() then return cls end
    pcall(function() LoadAsset(assetPath) end)
    cls = StaticFindObject(assetPath)
    if cls and cls:IsValid() then return cls end
    return nil
end

local function boostAllAIStaff(speedMult, dilation, durationMs)
    local boosted = {}
    local actors = FindAllOf("Character")
    if actors then
        for _, ch in ipairs(actors) do
            if ch:IsValid() then
                local cls = ch:GetClass():GetFName():ToString()
                if cls:find("BP_Player_AI_") then
                    pcall(function()
                        ch.CustomTimeDilation = dilation
                        local move = ch.CharacterMovement
                        local origWalk = nil
                        if move and move:IsValid() and type(move.MaxWalkSpeed) == "number" then
                            origWalk = move.MaxWalkSpeed
                            move.MaxWalkSpeed = origWalk * speedMult
                        end
                        table.insert(boosted, { ch = ch, move = move, origWalk = origWalk })
                    end)
                end
            end
        end
    end
    if #boosted > 0 and durationMs and durationMs > 0 then
        ExecuteWithDelay(durationMs, function()
            ExecuteInGameThread(function()
                for _, b in ipairs(boosted) do
                    pcall(function()
                        if b.ch and b.ch:IsValid() then b.ch.CustomTimeDilation = 1.0 end
                        if b.move and b.move:IsValid() and b.origWalk then b.move.MaxWalkSpeed = b.origWalk end
                    end)
                end
            end)
        end)
    end
    return #boosted
end

local function spawnAIWorker(pawn)
    if not pawn or not pawn:IsValid() then return false, "no pawn" end

    -- Prune invalid workers & cap at 3 active spawned workers
    local alive = {}
    for _, w in ipairs(activeSpawnedWorkers) do
        if w and w:IsValid() then table.insert(alive, w) end
    end
    activeSpawnedWorkers = alive
    if #activeSpawnedWorkers >= 3 then
        local oldest = table.remove(activeSpawnedWorkers, 1)
        pcall(function() if oldest and oldest:IsValid() then oldest:K2_DestroyActor() end end)
    end

    workerCycleIdx = (workerCycleIdx % #WORKER_PATHS) + 1
    local chosenPath = WORKER_PATHS[workerCycleIdx]
    local chosen = loadWorkerClass(chosenPath)
    if not chosen then
        for _, p in ipairs(WORKER_PATHS) do
            chosen = loadWorkerClass(p)
            if chosen then chosenPath = p; break end
        end
    end
    if not chosen then return false, "LoadAsset failed for " .. chosenPath end

    local chosenName = chosen:GetFName():ToString()
    local loc = { X = 0, Y = 0, Z = 100 }
    pcall(function()
        local pLoc = pawn:K2_GetActorLocation()
        if pLoc then
            loc = { X = pLoc.X + 90, Y = pLoc.Y + 60, Z = pLoc.Z + 30 }
        end
    end)

    local transform = {
        Rotation = { X = 0.0, Y = 0.0, Z = 0.0, W = 1.0 },
        Translation = loc,
        Scale3D = { X = 1.0, Y = 1.0, Z = 1.0 }
    }

    local worker = nil
    local okSpawn, errSpawn = pcall(function()
        local gpStatics = UEHelpers.GetGameplayStatics()
        if gpStatics and gpStatics:IsValid() then
            worker = gpStatics:BeginDeferredActorSpawnFromClass(pawn, chosen, transform, 2, pawn)
            if worker and worker:IsValid() then
                gpStatics:FinishSpawningActor(worker, transform)
            end
        end
    end)

    if okSpawn and worker and worker:IsValid() then
        pcall(function() worker:SpawnDefaultController() end)
        table.insert(activeSpawnedWorkers, worker)
        ExecuteWithDelay(60000, function()
            ExecuteInGameThread(function()
                pcall(function()
                    if worker and worker:IsValid() then worker:K2_DestroyActor() end
                end)
            end)
        end)
        return true, chosenName
    end
    return false, "Spawn failed (" .. chosenName .. "): " .. tostring(errSpawn)
end

local gravSeq = 0
local savedOrigGravity = nil
local function setTempGravity(pawn, newGrav, durationMs)
    if not pawn or not pawn:IsValid() then return end
    local move = nil
    pcall(function()
        move = pawn.CharacterMovement
        if move and move:IsValid() and type(move.GravityScale) == "number" then
            if not savedOrigGravity then savedOrigGravity = move.GravityScale end
            move.GravityScale = newGrav
            gravSeq = gravSeq + 1
            local mySeq = gravSeq
            ExecuteWithDelay(durationMs, function()
                ExecuteInGameThread(function()
                    if mySeq == gravSeq and move and move:IsValid() and savedOrigGravity then
                        pcall(function() move.GravityScale = savedOrigGravity end)
                        savedOrigGravity = nil
                    end
                end)
            end)
        end
    end)
end

local function executeAction(action, sender, count)
    ExecuteInGameThread(function()
        local pc, pawn = getLocalPlayerAndPawn()
        local pawnName = (pawn and pawn:IsValid()) and pawn:GetFullName() or "NIL"
        print(string.format("[OMAY_FFS] Executing %s (from %s x%s) | pawn=%s\n", tostring(action), tostring(sender), tostring(count), tostring(pawnName)))

        -- 1. Speed / Sprint (5x Rose Combo = 10s Hyper Speed!) / Slow
        if action == "ffs_sprint" and pawn and pawn:IsValid() then
            local cNum = tonumber(count) or 1
            if cNum >= 5 then
                applySpeedMod(pawn, 2.1, 1.95, 10000)
                print("[OMAY_FFS] 5x Rose Combo -> 10s Hyper Speed!\n")
            else
                applySpeedMod(pawn, 1.75, 1.65, 3000)
            end
        elseif action == "ffs_speed" and pawn and pawn:IsValid() then
            applySpeedMod(pawn, 1.9, 1.85, 12000)
        elseif action == "ffs_slow" and pawn and pawn:IsValid() then
            applySpeedMod(pawn, 0.42, 0.45, 8000)

        -- 1b. Slip on Grease (2s Spin + Hop)
        elseif action == "ffs_grease_spin" and pc and pc:IsValid() then
            if pawn and pawn:IsValid() then
                pcall(function() pawn:LaunchCharacter({ X = 0, Y = 0, Z = 420 }, false, true) end)
            end
            local function spinStep(left)
                if left <= 0 or not pc or not pc:IsValid() then return end
                pcall(function()
                    local rot = pc:GetControlRotation()
                    if rot then
                        pc:SetControlRotation({ Pitch = rot.Pitch or 0, Yaw = ((rot.Yaw or 0) + 45) % 360, Roll = rot.Roll or 0 })
                    end
                end)
                ExecuteWithDelay(125, function()
                    ExecuteInGameThread(function() spinStep(left - 1) end)
                end)
            end
            spinStep(16)

        -- 1c. Moon Gravity (6s Float)
        elseif action == "ffs_moon_gravity" and pawn and pawn:IsValid() then
            setTempGravity(pawn, 0.25, 6000)
            pcall(function() pawn:LaunchCharacter({ X = 0, Y = 0, Z = 550 }, false, true) end)
            print("[OMAY_FFS] Moon Gravity (6s Float) activated!\n")

        -- 1d. Time Warp (4s 2x Speed)
        elseif action == "ffs_time_warp" then
            local gs = getGameState()
            setTempTimeMult(gs, 2.0, false, 4000)
            dilateMatchingActors({ "BP_Customer", "BP_DriverCustomer", "BP_PattyBase", "BP_BeefPatty", "BP_ChickenPatty", "BP_GasFryer", "BP_FryerBasket" }, 2.0, 4000)
            print("[OMAY_FFS] Time Warp (4s 2x Speed) activated!\n")

        -- 1e. Golden Shift (30s God Chef — Fireworks 1000c)
        elseif action == "ffs_god_chef" then
            addRestaurantMoney(500)
            if pawn and pawn:IsValid() then applySpeedMod(pawn, 1.7, 1.6, 30000) end
            local gs = getGameState()
            setTempTimeMult(gs, 0.0, true, 30000)
            setTempProfitMult(gs, 2.0, 30000)
            cleanWasteActors()
            spawnAIWorker(pawn)
            print("[OMAY_FFS] Golden Shift (30s God Chef) activated!\n")

        -- 1f. Panic Reset (clears stuck lights, speed, gravity, clock, profit)
        elseif action == "ffs_reset" then
            blackoutSeq = blackoutSeq + 1
            toggleKitchenLights(false)
            speedSeq = speedSeq + 1
            gravSeq = gravSeq + 1
            timeSeq = timeSeq + 1
            profitSeq = profitSeq + 1
            if pawn and pawn:IsValid() then
                pcall(function() pawn.CustomTimeDilation = 1.0 end)
                pcall(function()
                    local move = pawn.CharacterMovement
                    if move and move:IsValid() then
                        if savedOrigWalkSpeed then move.MaxWalkSpeed = savedOrigWalkSpeed end
                        if savedOrigGravity then move.GravityScale = savedOrigGravity end
                    end
                end)
            end
            savedOrigWalkSpeed = nil
            savedOrigGravity = nil
            local gs = getGameState()
            if gs then
                if savedOrigTimeMult then pcall(function() gs.GameTimeMultiplier = savedOrigTimeMult end) end
                if savedOrigProfit then pcall(function() gs.ProfitRate = savedOrigProfit end) end
            end
            savedOrigTimeMult = nil
            savedOrigProfit = nil
            print("[OMAY_FFS] PANIC RESET completed — all states restored!\n")

        -- 2. Yeet Chef
        elseif action == "ffs_yeet" and pawn and pawn:IsValid() then
            local vx = math.random(-350, 350)
            local vy = math.random(-350, 350)
            pcall(function()
                pawn:LaunchCharacter({ X = vx, Y = vy, Z = 850 }, true, true)
            end)
            pcall(function()
                local move = pawn.CharacterMovement
                if move and move:IsValid() then
                    move:AddImpulse({ X = vx * 120, Y = vy * 120, Z = 85000 }, true)
                end
            end)

        -- 2b. 180-Degree Chef Spin Troll (replaces flaky keyboard drop)
        elseif (action == "ffs_spin" or action == "ffs_drop") and pc and pc:IsValid() then
            pcall(function()
                local rot = pc:GetControlRotation()
                if rot then
                    pc:SetControlRotation({ Pitch = rot.Pitch or 0, Yaw = ((rot.Yaw or 0) + 180) % 360, Roll = rot.Roll or 0 })
                end
            end)

        -- 3. Kitchen Blackout (Lights Out — 10 seconds)
        elseif action == "ffs_blackout" then
            blackoutSeq = blackoutSeq + 1
            local mySeq = blackoutSeq
            toggleKitchenLights(true)
            ExecuteWithDelay(10000, function()
                ExecuteInGameThread(function()
                    if blackoutSeq == mySeq then toggleKitchenLights(false) end
                end)
            end)

        -- 4. Cash Bonus / Fine (+$500 / -$250) with HUD RepNotify
        elseif action == "ffs_cash" or action == "ffs_fine" then
            local delta = (action == "ffs_cash") and 500 or -250
            local ok = addRestaurantMoney(delta)
            print(string.format("[OMAY_FFS] Money delta=%s ok=%s\n", tostring(delta), tostring(ok)))

        -- 5. Customer Patience & Shift Clock Freeze
        elseif action == "ffs_patience_up" then
            local n = dilateMatchingActors({ "BP_Customer", "BP_DriverCustomer" }, 0.35, 12000)
            print(string.format("[OMAY_FFS] Calmed %d customers (0.35x speed/patience drain for 12s)\n", n))
        elseif action == "ffs_patience_down" then
            local n = dilateMatchingActors({ "BP_Customer", "BP_DriverCustomer" }, 2.5, 10000)
            print(string.format("[OMAY_FFS] Rushed %d customers (2.5x speed/patience drain for 10s)\n", n))
        elseif action == "ffs_freeze" then
            local gs = getGameState()
            setTempTimeMult(gs, 0.0, true, 15000)
            local n = dilateMatchingActors({ "BP_Customer", "BP_DriverCustomer" }, 0.05, 15000)
            print(string.format("[OMAY_FFS] Froze shift clock + %d customers for 15s\n", n))

        -- 6. Cook Boost (10s) / Turbo Kitchen (8s) / Kitchen Chaos (10s)
        elseif action == "ffs_cook_boost" then
            local n = dilateMatchingActors({ "BP_PattyBase", "BP_BeefPatty", "BP_ChickenPatty", "BP_GasFryer", "BP_FryerBasket", "BP_Fry", "BP_Nugget" }, 3.0, 10000)
            print(string.format("[OMAY_FFS] Cook Boost 3x on %d cooking actors for 10s\n", n))
        elseif action == "ffs_cook" then
            local n = dilateMatchingActors({ "BP_PattyBase", "BP_BeefPatty", "BP_ChickenPatty", "BP_GasFryer", "BP_FryerBasket", "BP_Fry", "BP_Nugget" }, 6.0, 8000)
            if pawn and pawn:IsValid() then applySpeedMod(pawn, 1.6, 1.5, 8000) end
            print(string.format("[OMAY_FFS] Turbo Kitchen 6x cook + 1.6x chef on %d actors for 8s\n", n))
        elseif action == "ffs_burn" or action == "ffs_chaos" then
            local n = dilateMatchingActors({ "BP_PattyBase", "BP_BeefPatty", "BP_ChickenPatty", "BP_GasFryer", "BP_FryerBasket", "BP_Fry", "BP_Nugget" }, 12.0, 10000)
            dilateMatchingActors({ "BP_Customer", "BP_DriverCustomer" }, 2.5, 10000)
            addRestaurantMoney(-250)
            blackoutSeq = blackoutSeq + 1
            local mySeq = blackoutSeq
            toggleKitchenLights(true)
            ExecuteWithDelay(10000, function()
                ExecuteInGameThread(function()
                    if blackoutSeq == mySeq then toggleKitchenLights(false) end
                end)
            end)
            if pawn and pawn:IsValid() then
                pcall(function() pawn:LaunchCharacter({ X = math.random(-350, 350), Y = math.random(-350, 350), Z = 850 }, true, true) end)
            end
            print(string.format("[OMAY_FFS] Kitchen Chaos (10s): lights out + yeet + -$250 + burn %d actors\n", n))

        -- 7. Clean Kitchen Waste (BP_WasteItem & BP_ToiletGarbage only)
        elseif action == "ffs_clean" then
            local c = cleanWasteActors()
            print(string.format("[OMAY_FFS] Cleaned %d waste items\n", c))

        -- 8. Spawn AI Worker (60s) + Helper Boost:
        --    * Spawns a real in-game AI Staff worker (Server / Busser / Restocker) for 60s
        --    * Gives +$100 tip, doubles ProfitRate (2x for 20s), slows clock (0.5x for 20s)
        --    * Cleans waste items & turbo-speeds all AI Staff (1.8x)
        elseif action == "ffs_helper" then
            local spawnedOk, workerInfo = spawnAIWorker(pawn)
            addRestaurantMoney(100)
            local gs = getGameState()
            setTempTimeMult(gs, 0.5, false, 20000)
            setTempProfitMult(gs, 2.0, 20000)
            if gs then
                pcall(function()
                    if type(gs.RestaurantPopularity) == "number" then
                        local newPop = gs.RestaurantPopularity + 2.0
                        gs.RestaurantPopularity = newPop
                        pcall(function() gs:OnRep_RestaurantPopularity() end)
                        pcall(function() gs.OnRestaurantPopularityChanged:Broadcast(newPop) end)
                    end
                end)
            end

            local nStaff = boostAllAIStaff(2.8, 2.2, 30000)
            local nCust  = dilateMatchingActors({ "BP_Customer", "BP_DriverCustomer" }, 0.05, 6000)
            local nClean = cleanWasteActors()
            print(string.format("[OMAY_FFS] AI Worker + FasterStaff (30s): spawned=%s (%s) | staffBoosted=%d custFrozen=%d cleaned=%d\n", tostring(spawnedOk), tostring(workerInfo), nStaff, nCust, nClean))
        end
    end)
end

-- Poll OMAY ffs_queue.txt every 350ms (atomic rename + combo deduplication for 60 FPS)
LoopAsync(350, function()
    local ok, items = pcall(readQueueLines)
    if ok and items then
        local seenNonCash = {}
        for _, data in ipairs(items) do
            local cmd = data.command
            if cmd == "ffs_cash" or cmd == "ffs_fine" or not seenNonCash[cmd] then
                seenNonCash[cmd] = true
                executeAction(cmd, data.sender, data.count)
            end
        end
    end
    return false
end)

print("[OMAY_FFS] Fast Food Simulator Live Bridge Loaded!\n")
