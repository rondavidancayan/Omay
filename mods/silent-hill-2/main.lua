-- ============================================================================
-- OMAY x Silent Hill 2 Remake (D:\SILENT HILL 2) — UE4SS Lua Spawner Bridge
-- ============================================================================

local QUEUE_DIR = [[C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue]]

local TARGET_CLASSES = {
    spawn_sh2_lying_figure = { "LyingFigure_CH_FW_C", "LyingFigure_CH_C", "LyingFigure_CH_FW_v2_C", "LyingFigure_CH_OW_C", "Creeper_CH_C" },
    spawn_sh2_mannequin    = { "Mannequin_CH_FW_C", "Mannequin_CH_C", "Mannequin_CH_FW_v2_C", "Mannequin_CH_Spider_C" },
    spawn_sh2_nurse        = { "Nurse_CH_FW_C", "Nurse_CH_OW_v2_C", "Nurse_CH_C", "Nurse_CH_FW_v2_C" },
    spawn_sh2_pyramid_head = { "PyramidHead_Sword_CH_C", "PyramidHead_Base_CH_C", "PyramidHead_Spear_CH_C", "BP_AbstractDaddy_CH_C" },
    give_sh2_handgun       = { "WeaponPistol_BP_C", "WeaponInvestigation_Pistol_BP_C" },
    give_sh2_shotgun       = { "WeaponShotgun_Alt_D_BP_C", "WeaponInvestigation_Shotgun_BP_C" },
    give_sh2_rifle         = { "WeaponRifle_BP_C", "WeaponChainsaw_BP_C", "WeaponIronPipe_BP_C" },
    spawn_cowboy           = { "LyingFigure_CH_FW_C", "LyingFigure_CH_C" },
    spawn_wolf             = { "Mannequin_CH_FW_C", "Mannequin_CH_C" },
    spawn_bear             = { "Nurse_CH_FW_C", "Nurse_CH_C" },
    spawn_ambush           = { "PyramidHead_Sword_CH_C", "PyramidHead_Base_CH_C" }
}

local PACKAGE_DIRS = {
    "/Game/Gameplay/AI/Monsters/LyingFigure/",
    "/Game/Gameplay/AI/Monsters/Mannequin/",
    "/Game/Gameplay/AI/Monsters/Nurse/",
    "/Game/Gameplay/AI/Monsters/PyramidHead/",
    "/Game/Gameplay/AI/Monsters/Creeper/",
    "/Game/Characters/Monsters/LyingFigure/",
    "/Game/Characters/Monsters/Mannequin/",
    "/Game/Characters/Monsters/Nurse/",
    "/Game/Characters/Monsters/PyramidHead/",
    "/Game/Gameplay/Weapons/",
    "/Game/Gameplay/Items/Weapons/"
}

local function parseCmdFile(filepath)
    local f = io.open(filepath, "r")
    if not f then return nil end
    local data = {}
    for line in f:lines() do
        local k, v = line:match("^([^=]+)=(.*)$")
        if k and v then data[k] = v end
    end
    f:close()
    os.remove(filepath)
    return data
end

local function executeActionInSH2(action, sender, count)
    ExecuteInGameThread(function()
        local pc = FindFirstOf("PlayerController")
        if not pc or not pc:IsValid() then return end

        if pc.bCinematicMode == true then
            ExecuteWithDelay(4000, function()
                executeActionInSH2(action, sender, count)
            end)
            return
        end

        local james = pc.Pawn
        if not james or not james:IsValid() then
            james = FindFirstOf("SHCharacterPlay_BP_C") or FindFirstOf("SHCharacterPlayable") or FindFirstOf("Character")
        end
        if not james or not james:IsValid() then return end

        local classNames = TARGET_CLASSES[action] or TARGET_CLASSES.spawn_sh2_lying_figure
        local num = math.min(4, tonumber(count) or 1)
        local spawnedCount = 0

        pcall(function()
            if not pc.CheatManager or not pc.CheatManager:IsValid() then
                pc:EnableCheats()
            end
            if pc.CheatManager and pc.CheatManager:IsValid() then
                for _, cname in ipairs(classNames) do
                    for i = 1, num do
                        pc.CheatManager:Summon(cname)
                    end
                    break
                end
            end
        end)

        local loc = james:K2_GetActorLocation()
        local fwd = james:GetActorForwardVector()
        local world = james:GetWorld()
        local dist = tostring(action):find("give_") and 120 or 260
        local spawnLoc = {
            X = loc.X + (fwd.X * dist),
            Y = loc.Y + (fwd.Y * dist),
            Z = loc.Z + 30
        }

        if world and world:IsValid() then
            local allClasses = FindAllOf("BlueprintGeneratedClass")
            if allClasses then
                local matchedClass = nil
                for _, cls in ipairs(allClasses) do
                    if cls:IsValid() then
                        local full = cls:GetFullName()
                        for _, cname in ipairs(classNames) do
                            local base = cname:gsub("_C$", "")
                            if full:find(base, 1, true) then
                                matchedClass = cls
                                break
                            end
                        end
                        if matchedClass then break end
                    end
                end

                if not matchedClass and LoadAsset then
                    for _, cname in ipairs(classNames) do
                        local base = cname:gsub("_C$", "")
                        for _, dir in ipairs(PACKAGE_DIRS) do
                            local ok, loaded = pcall(function()
                                return LoadAsset(dir .. base .. "." .. cname)
                            end)
                            if ok and loaded and loaded:IsValid() then
                                matchedClass = loaded
                                break
                            end
                        end
                        if matchedClass then break end
                    end
                end

                if matchedClass and matchedClass:IsValid() then
                    for i = 1, num do
                        local pos = {
                            X = spawnLoc.X + (i * 55),
                            Y = spawnLoc.Y + (i * 55),
                            Z = spawnLoc.Z
                        }
                        local ok, actor = pcall(function()
                            return world:SpawnActor(matchedClass, pos, { Pitch = 0, Yaw = 0, Roll = 0 })
                        end)
                        if ok and actor and actor:IsValid() then
                            spawnedCount = spawnedCount + 1
                        end
                    end
                end
            end
        end

        if spawnedCount == 0 and not tostring(action):find("give_") then
            local allChars = FindAllOf("Character")
            if allChars then
                local moved = 0
                for _, ch in ipairs(allChars) do
                    if ch:IsValid() and ch:GetAddress() ~= james:GetAddress() then
                        local n = ch:GetFullName():lower()
                        if not n:find("characterplay") and not n:find("james") and not n:find("maria") and not n:find("laura") and not n:find("angela") then
                            moved = moved + 1
                            local pos = {
                                X = spawnLoc.X + (moved * 55),
                                Y = spawnLoc.Y + (moved * 55),
                                Z = spawnLoc.Z
                            }
                            pcall(function()
                                ch:K2_SetActorLocation(pos, false, {}, true)
                            end)
                            if moved >= num then break end
                        end
                    end
                end
                if moved > 0 then spawnedCount = moved end
            end
        end

        if spawnedCount == 0 then
            pcall(function()
                james:LaunchCharacter({ X = fwd.X * -350, Y = fwd.Y * -350, Z = 220 }, true, true)
            end)
        end
    end)
end

pcall(function()
    RegisterKeyBind(Key.F1, function() executeActionInSH2("spawn_sh2_lying_figure", "Hotkey F1", 1) end)
    RegisterKeyBind(Key.F2, function() executeActionInSH2("spawn_sh2_mannequin", "Hotkey F2", 1) end)
    RegisterKeyBind(Key.F3, function() executeActionInSH2("spawn_sh2_nurse", "Hotkey F3", 1) end)
    RegisterKeyBind(Key.F4, function() executeActionInSH2("spawn_sh2_pyramid_head", "Hotkey F4", 1) end)
    RegisterKeyBind(Key.F5, function() executeActionInSH2("give_sh2_handgun", "Hotkey F5", 1) end)
    RegisterKeyBind(Key.F6, function() executeActionInSH2("give_sh2_shotgun", "Hotkey F6", 1) end)
    RegisterKeyBind(Key.F7, function() executeActionInSH2("give_sh2_rifle", "Hotkey F7", 1) end)
end)

LoopAsync(300, function()
    local p = io.popen('dir "' .. QUEUE_DIR .. '\\*.cmd" /b /o:n 2>nul')
    if not p then return false end
    for filename in p:lines() do
        local fullPath = QUEUE_DIR .. "\\" .. filename
        local cmd = parseCmdFile(fullPath)
        if cmd and cmd.action then
            executeActionInSH2(cmd.action, cmd.sender or "Viewer", cmd.count or 1)
        end
    end
    p:close()
    return false
end)
