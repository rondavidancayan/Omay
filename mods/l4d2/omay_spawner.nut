// ============================================================================
// OMAY x Left 4 Dead 2 — Live Zombie & Gun Spawner (omay_spawner.nut)
// ============================================================================

::OMAY_GetHumanPlayers <- function() {
    local list = [];
    local ent = null;
    while ((ent = Entities.FindByClassname(ent, "player")) != null) {
        if (ent.IsValid() && ent.IsSurvivor() && !ent.IsDead()) {
            list.append(ent);
        }
    }
    return list;
}

::OMAY_GetMainSurvivor <- function() {
    local humans = ::OMAY_GetHumanPlayers();
    foreach (p in humans) {
        if (!IsPlayerABot(p)) return p;
    }
    if (humans.len() > 0) return humans[0];
    return null;
}

::OMAY_SpawnZombieNear <- function(player, zType, count) {
    local origin = player.GetOrigin();
    local angles = player.EyeAngles();
    local fwd = angles.Forward();
    for (local i = 0; i < count; i++) {
        local dist = 165.0 + (i * 45.0);
        local offset = Vector(fwd.x * dist + RandomFloat(-65, 65), fwd.y * dist + RandomFloat(-65, 65), 25.0);
        local spawnPos = origin + offset;
        try {
            ZSpawn({ type = zType, pos = spawnPos });
        } catch (e) {
            try { ZSpawn({ type = zType }); } catch (e2) {}
        }
    }
}

::OMAY_ExecuteCommand <- function(action, sender, gift, count) {
    local player = ::OMAY_GetMainSurvivor();
    if (player == null) return;

    local n = count > 0 ? count : 1;
    if (n > 6) n = 6;

    if (action == "l4d2_hunter" || action == "spawn_sh2_lying_figure" || action == "spawn_cowboy") {
        ::OMAY_SpawnZombieNear(player, 3, n);
        ::OMAY_SpawnZombieNear(player, 0, n * 3);
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04HUNTER + ZOMBIES!");
    }
    else if (action == "l4d2_boomer" || action == "sh2_flashlight_off" || action == "drop_weapon") {
        ::OMAY_SpawnZombieNear(player, 2, n);
        ::OMAY_SpawnZombieNear(player, 1, n);
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04BOOMER & SMOKER!");
    }
    else if (action == "l4d2_charger" || action == "spawn_sh2_mannequin" || action == "spawn_wolf") {
        ::OMAY_SpawnZombieNear(player, 6, n);
        ::OMAY_SpawnZombieNear(player, 5, n);
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04CHARGER & JOCKEY!");
    }
    else if (action == "l4d2_witch" || action == "spawn_sh2_nurse" || action == "spawn_bear") {
        ::OMAY_SpawnZombieNear(player, 7, n);
        ::OMAY_SpawnZombieNear(player, 4, 1);
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04CRYING WITCH!");
    }
    else if (action == "l4d2_tank" || action == "spawn_sh2_pyramid_head" || action == "spawn_ambush") {
        ::OMAY_SpawnZombieNear(player, 8, n);
        try { ZSpawn({ type = 10 }); } catch (e) {}
        ClientPrint(null, 3, "\x04[OMAY LIVE] \x03" + sender + " (" + gift + ") \x01spawned \x04TANK BOSS + HORDE!!");
    }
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
        ::OMAY_SpawnZombieNear(player, 3, 1);
    }
}

::OMAY_PollQueue <- function() {
    StringToFile("omay_status.txt", "ACTIVE");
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
                local cnt = 1;
                if (parts.len() > 3) {
                    try { cnt = parts[3].tointeger(); } catch (e) { cnt = 1; }
                }
                ::OMAY_ExecuteCommand(act, snd, gft, cnt);
            }
        }
    }
    return 0.25;
}

// Self-rescheduling loop via worldspawn EntFire (reliable at mapspawn time,
// unlike spawning a think entity before the map's entities exist).
::OMAY_LastTick <- -100.0;

::OMAY_Loop <- function() {
    ::OMAY_LastTick = Time();
    try {
        ::OMAY_PollQueue();
    } catch (e) {
        Msg("[OMAY L4D2] Poll error: " + e + "\n");
    }
    DoEntFire("worldspawn", "RunScriptCode", "::OMAY_Loop()", 0.25, null, null);
}

::OMAY_AttachThinker <- function() {
    local diff = Time() - ::OMAY_LastTick;
    // Start a loop unless one ticked within the last second (diff<0 means new map)
    if (diff < 0 || diff > 1.0) {
        Msg("[OMAY L4D2] Starting live queue loop (0.25s)\n");
        ::OMAY_Loop();
    }
}

::OMAY_AttachThinker();
