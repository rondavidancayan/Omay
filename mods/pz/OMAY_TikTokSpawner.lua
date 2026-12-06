-- ============================================================================
-- OMAY TikTok LIVE Interactive Spawner for Project Zomboid (Build 41)
-- Reads C:\Users\ancay\Zomboid\Lua\omay_pz_queue.txt every ~0.35s and executes
-- 16+ Attack, Distract/Troll, and Help/Weapon/Armor/Kill-All actions!
-- ============================================================================

OMAY_PZ = OMAY_PZ or {}
OMAY_PZ.tickCounter = 0
OMAY_PZ.QUEUE_FILE = "omay_pz_queue.txt"

local function splitPipe(str)
    local out = {}
    local pos = 1
    while true do
        local s, e = string.find(str, "|", pos, true)
        if not s then
            table.insert(out, string.sub(str, pos))
            break
        end
        table.insert(out, string.sub(str, pos, s - 1))
        pos = e + 1
    end
    return out
end

local function spawnZombiesAround(player, count, radiusMin, radiusMax, outfit, crawler, health, makeSprinter)
    if not player then return end
    local px = math.floor(player:getX())
    local py = math.floor(player:getY())
    local pz = math.floor(player:getZ())

    for i = 1, count do
        local angle = ZombRand(0, 360) * 0.0174533
        local dist = ZombRand(radiusMin, radiusMax + 1)
        local x = math.floor(px + math.cos(angle) * dist)
        local y = math.floor(py + math.sin(angle) * dist)
        local list = addZombiesInOutfit(x, y, pz, 1, outfit, nil, crawler or false, false, false, false, health or 1.5)
        if list and list:size() > 0 then
            for zIdx = 0, list:size() - 1 do
                local zed = list:get(zIdx)
                if zed then
                    zed:setTarget(player)
                    zed:pathToCharacter(player)
                    if makeSprinter then
                        pcall(function()
                            zed:makeInactive(true)
                            zed:makeInactive(false)
                        end)
                    end
                end
            end
        end
    end
    addSound(player, px, py, pz, 35, 35)
end

local function giveLoadedGun(player, fullType, magType, ammoBoxType, boxCount, ammoCount)
    if not player then return end
    local inv = player:getInventory()
    local gun = inv:AddItem(fullType)
    if gun then
        pcall(function()
            if magType then
                gun:setContainsClip(true)
            end
            gun:setCurrentAmmoCount(ammoCount or gun:getMaxAmmo() or 15)
            gun:setRoundChambered(true)
            gun:setJammed(false)
        end)
        player:setPrimaryHandItem(gun)
        if gun:isTwoHandWeapon() then
            player:setSecondaryHandItem(gun)
        end
    end
    if magType then
        for i = 1, 2 do
            local mag = inv:AddItem(magType)
            if mag then
                pcall(function() mag:setCurrentAmmoCount(mag:getMaxAmmo()) end)
            end
        end
    end
    if ammoBoxType and boxCount then
        for i = 1, boxCount do
            inv:AddItem(ammoBoxType)
        end
    end
end

local function fullHealPlayer(player)
    if not player then return end
    pcall(function()
        player:getBodyDamage():RestoreToFullHealth()
        player:getStats():setPanic(0)
        player:getStats():setDrunkenness(0)
        player:getStats():setEndurance(1.0)
        player:getStats():setFatigue(0.0)
        player:getStats():setHunger(0.0)
        player:getStats():setThirst(0.0)
    end)
end

local function dropEquippedWeaponToGround(player)
    if not player then return false end
    local sq = player:getCurrentSquare()
    if not sq then return false end
    local item = player:getPrimaryHandItem() or player:getSecondaryHandItem()
    if item then
        player:setPrimaryHandItem(nil)
        player:setSecondaryHandItem(nil)
        player:getInventory():Remove(item)
        sq:AddWorldInventoryItem(item, 0.5, 0.5, 0)
        return true
    end
    return false
end

local function clearZombiesAroundPlayer(player, radius)
    if not player then return 0 end
    local px = math.floor(player:getX())
    local py = math.floor(player:getY())
    local pz = math.floor(player:getZ())
    local cell = getCell()
    if not cell then return 0 end
    local removed = 0
    for x = px - radius, px + radius do
        for y = py - radius, py + radius do
            local sq = cell:getGridSquare(x, y, pz)
            if sq then
                for i = sq:getMovingObjects():size(), 1, -1 do
                    local obj = sq:getMovingObjects():get(i - 1)
                    if instanceof(obj, "IsoZombie") then
                        obj:removeFromWorld()
                        obj:removeFromSquare()
                        removed = removed + 1
                    end
                end
            end
        end
    end
    return removed
end

function OMAY_PZ.ExecuteCommand(cmd, sender, gift, count)
    local player = getPlayer()
    if not player then return end
    local mult = math.max(1, math.min(10, tonumber(count) or 1))
    local who = (sender and sender ~= "") and sender or "Viewer"

    print("[OMAY_PZ] Executing: " .. tostring(cmd) .. " from " .. tostring(who) .. " x" .. tostring(mult))

    -- ========================================================================
    -- ⚔️ ATTACK & 🤡 DISTRACT / TROLL COMMANDS
    -- ========================================================================
    if cmd == "pz_walker" or cmd == "l4d2_hunter" or cmd == "spawn_sh2_lying_figure" then
        spawnZombiesAround(player, 3 * mult, 5, 9, nil, false, 1.2, false)
        player:setHaloNote("TIKTOK: " .. who .. " spawned " .. tostring(3 * mult) .. " Zombies!", 255, 80, 80, 260)

    elseif cmd == "pz_crawler" or cmd == "l4d2_boomer" or cmd == "sh2_flashlight_off" then
        spawnZombiesAround(player, 4 * mult, 4, 7, "HospitalPatient", true, 1.5, false)
        addSound(player, player:getX(), player:getY(), player:getZ(), 95, 95)
        player:setHaloNote("TIKTOK ALARM: " .. who .. " triggered HOUSE ALARM + Crawlers!", 163, 230, 53, 280)

    elseif cmd == "pz_drunk" then
        pcall(function()
            player:getStats():setDrunkenness(100)
            player:getStats():setPanic(100)
        end)
        spawnZombiesAround(player, 2 * mult, 4, 7, "Party", false, 1.3, false)
        player:Say("Whoa... everything is spinning!! (" .. who .. " made me DRUNK!)")
        player:setHaloNote("TIKTOK DISTRACT: " .. who .. " made you 100% DRUNK & PANICKED!", 250, 204, 21, 300)

    elseif cmd == "pz_sprinter" or cmd == "l4d2_charger" or cmd == "spawn_sh2_mannequin" then
        spawnZombiesAround(player, 4 * mult, 6, 10, "Police", false, 1.8, true)
        player:setHaloNote("TIKTOK: " .. who .. " spawned Armored Police Horde!", 251, 146, 60, 260)

    elseif cmd == "pz_disarm" then
        local dropped = dropEquippedWeaponToGround(player)
        pcall(function()
            player:getStats():setEndurance(0.15)
            player:getStats():setPanic(100)
        end)
        spawnZombiesAround(player, 3 * mult, 4, 8, "Bandit", false, 1.5, false)
        if dropped then
            player:Say("NO! " .. who .. " knocked my weapon onto the floor!!")
        end
        player:setHaloNote("TIKTOK TROLL: " .. who .. " DISARMED YOUR WEAPON + Exhausted Stamina!", 244, 63, 94, 320)

    elseif cmd == "pz_horde" or cmd == "l4d2_witch" or cmd == "spawn_sh2_nurse" then
        spawnZombiesAround(player, 10 * mult, 7, 13, "FiremanFullSuit", false, 2.2, false)
        player:setHaloNote("TIKTOK: " .. who .. " summoned FIREFIGHTER HORDE (" .. tostring(10 * mult) .. ")!", 239, 68, 68, 300)

    elseif cmd == "pz_strip" then
        pcall(function()
            dropEquippedWeaponToGround(player)
            player:clearWornItems()
            player:resetModelNextFrame()
            player:getStats():setPanic(100)
        end)
        spawnZombiesAround(player, 6 * mult, 5, 9, "StripperPink", false, 1.5, true)
        player:Say("HEY!! " .. who .. " stripped my armor & clothes off!!")
        player:setHaloNote("TIKTOK TROLL: " .. who .. " UNEQUIPPED YOUR ARMOR & CLOTHES!", 236, 72, 153, 340)

    elseif cmd == "pz_spiffo" then
        spawnZombiesAround(player, 12 * mult, 5, 11, "Spiffo", false, 2.0, true)
        spawnZombiesAround(player, 4 * mult, 5, 10, "Santa", false, 2.0, false)
        addSound(player, player:getX(), player:getY(), player:getZ(), 120, 100)
        player:setHaloNote("TIKTOK CHAOS: " .. who .. " unleashed 16x SPIFFO & SANTA MASCOT HORDE!", 249, 115, 22, 340)

    elseif cmd == "pz_helicopter" or cmd == "l4d2_tank" or cmd == "spawn_sh2_pyramid_head" then
        pcall(function() testHelicopter() end)
        spawnZombiesAround(player, 20 * mult, 8, 15, "ArmyCamoGreen", false, 2.8, true)
        addSound(player, player:getX(), player:getY(), player:getZ(), 160, 100)
        player:setHaloNote("TIKTOK BOSS: " .. who .. " triggered HELICOPTER + 20x MILITARY HORDE!", 255, 40, 40, 360)

    elseif cmd == "pz_apocalypse" then
        pcall(function()
            testHelicopter()
            player:getStats():setDrunkenness(80)
            player:getStats():setPanic(100)
        end)
        spawnZombiesAround(player, 25 * mult, 7, 16, "ArmyCamoGreen", false, 3.0, true)
        spawnZombiesAround(player, 15 * mult, 6, 14, "HazardSuit", false, 2.5, true)
        addSound(player, player:getX(), player:getY(), player:getZ(), 220, 100)
        player:setHaloNote("☠️ KNOX APOCALYPSE: " .. who .. " summoned 40x BOSS HORDE + HELICOPTER!", 220, 38, 38, 400)

    -- ========================================================================
    -- 🔫 HELP ME, ARMOR, STAMINA & NUKE SAVIOR COMMANDS
    -- ========================================================================
    elseif cmd == "pz_katana" or cmd == "l4d2_magnum" or cmd == "give_sh2_handgun" then
        local inv = player:getInventory()
        local katana = inv:AddItem("Base.Katana")
        giveLoadedGun(player, "Base.Pistol3", "Base.44Clip", "Base.Bullets44Box", 2, 8)
        if katana then
            player:setPrimaryHandItem(katana)
            player:setSecondaryHandItem(katana)
        end
        inv:AddItem("Base.Bandage")
        player:setHaloNote("TIKTOK HELP: " .. who .. " dropped Katana + .44 Magnum!", 74, 222, 128, 280)

    elseif cmd == "pz_feast" then
        local inv = player:getInventory()
        inv:AddItem("Base.Burger")
        inv:AddItem("Base.Pizza")
        inv:AddItem("Base.Pills")
        inv:AddItem("Base.PillsBeta")
        inv:AddItem("Base.Bandage")
        inv:AddItem("Base.Bandage")
        fullHealPlayer(player)
        player:setHaloNote("TIKTOK HELP: " .. who .. " gave Burger Feast + 100% Stamina & Sober!", 52, 211, 153, 280)

    elseif cmd == "pz_axe" then
        local inv = player:getInventory()
        local axe = inv:AddItem("Base.Axe")
        inv:AddItem("Base.Sledgehammer")
        inv:AddItem("Base.Molotov")
        inv:AddItem("Base.Lighter")
        if axe then
            player:setPrimaryHandItem(axe)
            player:setSecondaryHandItem(axe)
        end
        fullHealPlayer(player)
        player:setHaloNote("TIKTOK HELP: " .. who .. " dropped Fire Axe + Sledgehammer + Molotov!", 251, 191, 36, 300)

    elseif cmd == "pz_armor" then
        local inv = player:getInventory()
        local vest = inv:AddItem("Base.Vest_BulletArmy")
        local helm = inv:AddItem("Base.Hat_Army")
        local bag = inv:AddItem("Base.Bag_ALICEpack_Army")
        pcall(function()
            if vest then player:setWornItem(vest:getBodyLocation(), vest) end
            if helm then player:setWornItem(helm:getBodyLocation(), helm) end
            if bag then player:setClothingItem_Back(bag) end
            player:resetModelNextFrame()
        end)
        fullHealPlayer(player)
        player:setHaloNote("TIKTOK ARMOR: " .. who .. " equipped Military Bulletproof Vest + Helmet + Backpack!", 56, 189, 248, 320)

    elseif cmd == "pz_shotgun" or cmd == "l4d2_ak47" or cmd == "give_sh2_shotgun" then
        giveLoadedGun(player, "Base.Shotgun", nil, "Base.ShotgunShellsBox", 4, 6)
        local inv = player:getInventory()
        inv:AddItem("Base.Machete")
        inv:AddItem("Base.Bandage")
        inv:AddItem("Base.Pills")
        fullHealPlayer(player)
        player:setHaloNote("TIKTOK HELP: " .. who .. " dropped JS-2000 Shotgun + Machete + Full Heal!", 56, 189, 248, 300)

    elseif cmd == "pz_m16" or cmd == "l4d2_m60" or cmd == "give_sh2_rifle" then
        giveLoadedGun(player, "Base.AssaultRifle", "Base.556Clip", "Base.556Box", 5, 30)
        local inv = player:getInventory()
        inv:AddItem("Base.Katana")
        inv:AddItem("Base.Sledgehammer")
        fullHealPlayer(player)
        player:setHaloNote("TIKTOK VIP DROP: " .. who .. " dropped M16 Rifle + Katana + FULL CURE!", 192, 132, 252, 340)

    elseif cmd == "pz_nuke" then
        local killed = clearZombiesAroundPlayer(player, 40)
        fullHealPlayer(player)
        giveLoadedGun(player, "Base.AssaultRifle", "Base.556Clip", "Base.556Box", 4, 30)
        player:Say("BOOM!! " .. who .. " NUKED " .. tostring(killed) .. " ZOMBIES & SAVED MY LIFE!!")
        player:setHaloNote("☢️ SAVIOR NUKE: " .. who .. " WIPED OUT " .. tostring(killed) .. " ZOMBIES + FULL HEAL!", 74, 222, 128, 380)
    end
end

-- ============================================================================
-- 🎥 BUILD 41 CLOSE-UP & FIRST-PERSON VIEWPOINT CAMERA (O / Shift+O)
-- ============================================================================
OMAY_PZ.viewMode = OMAY_PZ.viewMode or 0 -- 0 = Normal, 1 = Close-Up Action (35%), 2 = Ultra First-Person Zoom (18%)
OMAY_PZ.fpWindow = OMAY_PZ.fpWindow or nil

local function setEngineZoomSteps(stepsIn)
    pcall(function()
        local core = getCore()
        if not core then return end
        core:setAutoZoom(0, false)
        for i = 1, 15 do
            core:doZoomScroll(0, stepsIn > 0 and -1 or 1)
        end
        if stepsIn < 0 then
            -- Zoom back out to normal 100%
            for i = 1, 5 do
                core:doZoomScroll(0, -1)
            end
        elseif stepsIn == 1 then
            -- Step out 2 notches from 18% -> 35% Close-Up Action View
            core:doZoomScroll(0, 1)
            core:doZoomScroll(0, 1)
        end
    end)
end

local function ensureFpHudWindow(show)
    if not show then
        if OMAY_PZ.fpWindow then
            pcall(function() OMAY_PZ.fpWindow:setVisible(false) end)
        end
        return
    end
    local player = getPlayer()
    if not player then return end
    pcall(function()
        require "ISUI/ISUI3DModel"
        local sw = getCore():getScreenWidth()
        local sh = getCore():getScreenHeight()
        local w = 210
        local h = 250
        if not OMAY_PZ.fpWindow then
            local panel = ISUI3DModel:new(sw - w - 18, sh - h - 18, w, h)
            panel:initialise()
            panel:instantiate()
            panel:setAnchorLeft(false)
            panel:setAnchorRight(true)
            panel:setAnchorTop(false)
            panel:setAnchorBottom(true)
            panel:setIsometric(false)
            panel:setAnimateWhilePaused(true)
            panel:addToUIManager()
            OMAY_PZ.fpWindow = panel
        end
        OMAY_PZ.fpWindow:setX(sw - w - 18)
        OMAY_PZ.fpWindow:setY(sh - h - 18)
        OMAY_PZ.fpWindow:setCharacter(player)
        OMAY_PZ.fpWindow:setDirection(player:getDir())
        if OMAY_PZ.viewMode == 2 then
            OMAY_PZ.fpWindow:setZoom(18)
            OMAY_PZ.fpWindow:setYOffset(-0.68)
        else
            OMAY_PZ.fpWindow:setZoom(10)
            OMAY_PZ.fpWindow:setYOffset(-0.48)
        end
        OMAY_PZ.fpWindow:setVisible(true)
    end)
end

function OMAY_PZ.OnKeyPressed(key)
    -- Key 24 is 'O' in LWJGL / Project Zomboid
    if key ~= 24 then return end
    local player = getPlayer()
    if not player then return end

    local shift = isShiftKeyDown()
    if shift then
        -- Shift + O cycles: Normal (0) -> Close-Up Action 35% (1) -> Ultra First-Person 18% (2)
        OMAY_PZ.viewMode = (OMAY_PZ.viewMode + 1) % 3
    else
        -- O toggles Ultra First-Person 18% on/off
        OMAY_PZ.viewMode = (OMAY_PZ.viewMode == 0) and 2 or 0
    end

    if OMAY_PZ.viewMode == 2 then
        setEngineZoomSteps(2)
        ensureFpHudWindow(true)
        player:setHaloNote("🎥 FIRST-PERSON ULTRA ZOOM (18%) + 3D CAM [Press O / Shift+O]", 56, 189, 248, 220)
    elseif OMAY_PZ.viewMode == 1 then
        setEngineZoomSteps(1)
        ensureFpHudWindow(true)
        player:setHaloNote("🎥 CLOSE-UP 3D ACTION CAM (35%) [Press O / Shift+O]", 74, 222, 128, 220)
    else
        setEngineZoomSteps(-1)
        ensureFpHudWindow(false)
        player:setHaloNote("🎥 NORMAL ISOMETRIC CAMERA", 203, 213, 225, 160)
    end
end

function OMAY_PZ.OnTick()
    if OMAY_PZ.viewMode and OMAY_PZ.viewMode > 0 and OMAY_PZ.fpWindow then
        local p = getPlayer()
        if p then
            pcall(function()
                OMAY_PZ.fpWindow:setDirection(p:getDir())
            end)
        end
    end

    OMAY_PZ.tickCounter = OMAY_PZ.tickCounter + 1
    if OMAY_PZ.tickCounter < 20 then return end
    OMAY_PZ.tickCounter = 0

    local player = getPlayer()
    if not player then return end

    local reader = getFileReader(OMAY_PZ.QUEUE_FILE, false)
    if not reader then return end

    local lines = {}
    while true do
        local line = reader:readLine()
        if line == nil then
            reader:close()
            break
        end
        line = string.trim(line)
        if line ~= "" then
            table.insert(lines, line)
        end
    end

    if #lines > 0 then
        local writer = getFileWriter(OMAY_PZ.QUEUE_FILE, true, false)
        if writer then
            writer:write("")
            writer:close()
        end
        for _, l in ipairs(lines) do
            local parts = splitPipe(l)
            local cmd = parts[1] or ""
            local sender = parts[2] or "Viewer"
            local gift = parts[3] or "Gift"
            local count = tonumber(parts[4]) or 1
            if cmd == "pz_reload" then
                pcall(function() reloadLuaFile("media/lua/client/OMAY_TikTokSpawner.lua") end)
            else
                pcall(OMAY_PZ.ExecuteCommand, cmd, sender, gift, count)
            end
        end
    end
end

if OMAY_PZ.activeTickFn then
    pcall(function() Events.OnTick.Remove(OMAY_PZ.activeTickFn) end)
end
if OMAY_PZ.activeKeyFn then
    pcall(function() Events.OnKeyPressed.Remove(OMAY_PZ.activeKeyFn) end)
end
OMAY_PZ.activeTickFn = OMAY_PZ.OnTick
OMAY_PZ.activeKeyFn = OMAY_PZ.OnKeyPressed
Events.OnTick.Add(OMAY_PZ.OnTick)
Events.OnKeyPressed.Add(OMAY_PZ.OnKeyPressed)
print("[OMAY_PZ] TikTok LIVE Interactive Spawner + Build 41 Viewpoint Camera (O / Shift+O) Loaded!")
