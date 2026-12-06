// ============================================================================
// OMAY x Left 4 Dead 2 — Real-Time TikTok LIVE Zombie & Gun Spawner (VScript)
// Automatically runs on every L4D2 map via scripts/vscripts/director_base_addon.nut
// Reads ems/omay_queue.txt every 0.25s and spawns zombies/bosses or drops guns!
// ============================================================================

Msg("[OMAY L4D2] TikTok LIVE Zombie & Weapon Spawner Loaded!\n");

if (!("OMAY_SpawnerInit" in getroottable())) {
    ::OMAY_SpawnerInit <- true;
}

function OMAY_GetHumanPlayers() {
    local list = [];
    local ent = null;
    while ((ent = Entities.FindByClassname(ent, "player")) != null) {
        if (ent.IsValid() && ent.IsSurvivor() && !ent.IsDead()) {
            list.append(ent);
        }
    }
    return list;
}

function OMAY_GetMainSurvivor() {
    local humans = OMAY_GetHumanPlayers();
    foreach (p in humans) {
        if (!IsPlayerABot(p)) return p;
    }
    if (humans.len() > 0) return humans[0];
    return null;
}

function OMAY_SpawnZombieNear(player, zType, count) {
    local origin = player.GetOrigin();
    local angles = player.EyeAngles();
    local fwd = angles.Forward();
    for (local i = 0; i < count; i++) {
        local dist = 160.0 + (i * 45.0);
        local offset = Vector(fwd.x * dist + RandomFloat(-60, 60), fwd.y * dist + RandomFloat(-60, 60), 25.0);
        local spawnPos = origin + offset;
        try {
            ZSpawn({ type = zType, pos = spawnPos });
        } catch (e) {
            try { ZSpawn({ type = zType }); } catch (e2) {}
        }
    }
}

function OMAY_ExecuteCommand(action, sender, gift, count) {
    local player = OMAY_GetMainSurvivor();
    if (player == null) return;

    local n = count > 0 ? count : 1;
    if (n > 6) n = 6;

    // 1. ZOMBIE & BOSS SPAWNS
    if (action == "l4d2_hunter" || action == "spawn_sh2_lying_figure" || action == "spawn_cowboy") {
        OMAY_SpawnZombieNear(player, 3, n); // Hunter
        OMAY_SpawnZombieNear(player, 0, n * 3); // +3 Common Zombies
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04HUNTER + ZOMBIES!");
    }
    else if (action == "l4d2_boomer" || action == "sh2_flashlight_off" || action == "drop_weapon") {
        OMAY_SpawnZombieNear(player, 2, n); // Boomer
        OMAY_SpawnZombieNear(player, 1, n); // Smoker
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04BOOMER & SMOKER!");
    }
    else if (action == "l4d2_charger" || action == "spawn_sh2_mannequin" || action == "spawn_wolf") {
        OMAY_SpawnZombieNear(player, 6, n); // Charger
        OMAY_SpawnZombieNear(player, 5, n); // Jockey
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04CHARGER & JOCKEY!");
    }
    else if (action == "l4d2_witch" || action == "spawn_sh2_nurse" || action == "spawn_bear") {
        OMAY_SpawnZombieNear(player, 7, n); // Witch
        OMAY_SpawnZombieNear(player, 4, 1); // Spitter
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04CRYING WITCH!");
    }
    else if (action == "l4d2_tank" || action == "spawn_sh2_pyramid_head" || action == "spawn_ambush") {
        OMAY_SpawnZombieNear(player, 8, n); // TANK BOSS
        try { ZSpawn({ type = 10 }); } catch (e) {} // Mega Horde
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04TANK BOSS + HORDE!!");
    }
    // 2. WEAPON & HEAL SUPPLY DROPS (HELP STREAMER)
    else if (action == "l4d2_magnum" || action == "give_sh2_handgun") {
        player.GiveItem("pistol_magnum");
        player.GiveItem("katana");
        player.GiveItem("pain_pills");
        ClientPrint(null, 3, "\x04[OMAY HELP] \x03" + sender + " \x01dropped \x05MAGNUM + KATANA + PILLS!");
    }
    else if (action == "l4d2_ak47" || action == "give_sh2_shotgun") {
        player.GiveItem("rifle_ak47");
        player.GiveItem("autoshotgun");
        player.GiveItem("pipe_bomb");
        player.GiveItem("first_aid_kit");
        ClientPrint(null, 3, "\x04[OMAY HELP] \x03" + sender + " \x01dropped \x05AK-47 + AUTO-SHOTGUN + MEDKIT!");
    }
    else if (action == "l4d2_m60" || action == "give_sh2_rifle") {
        player.GiveItem("rifle_m60");
        player.GiveItem("chainsaw");
        player.GiveItem("adrenaline");
        player.SetHealth(100);
        ClientPrint(null, 3, "\x04[OMAY HELP] \x03" + sender + " \x01dropped \x05M60 + CHAINSAW + FULL HEAL!");
    }
    else {
        OMAY_SpawnZombieNear(player, 3, 1);
    }
}

function OMAY_PollQueue() {
    local content = FileToString("omay_queue.txt");
    if (content != null && content.len() > 0) {
        StringToFile("omay_queue.txt", "");
        local lines = split(content, "\r\n");
        foreach (line in lines) {
            if (line.len() > 2) {
                local parts = split(line, "|");
                local act = parts.len() > 0 ? parts[0] : "l4d2_hunter";
                local snd = parts.len() > 1 ? parts[1] : "Viewer";
                local gft = parts.len() > 2 ? parts[2] : "Gift";
                local cnt = parts.len() > 3 ? parts[3].tointeger() : 1;
                OMAY_ExecuteCommand(act, snd, gft, cnt);
            }
        }
    }
    return 0.25;
}

// Create a persistent timer entity on map load
function OMAY_AttachThinker() {
    local thinker = Entities.FindByName(null, "omay_live_thinker");
    if (thinker == null) {
        thinker = SpawnEntityFromTable("info_target", { targetname = "omay_live_thinker" });
        if (thinker != null) {
            thinker.ValidateScriptScope();
            local scope = thinker.GetScriptScope();
            scope.Think <- function() {
                return OMAY_PollQueue();
            };
            AddThinkToEnt(thinker, "Think");
            Msg("[OMAY L4D2] Live Queue Thinker attached (polling every 0.25s)!\n");
        }
    }
}

OMAY_AttachThinker();

// Also hook Update() which L4D2 Director calls every tick if DirectorOptions is active
function Update() {
    OMAY_AttachThinker();
}
