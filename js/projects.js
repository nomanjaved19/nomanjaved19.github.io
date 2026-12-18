// All games on the site. To add, remove or reorder a game, edit these two lists — nothing else.
// Fields: id, title, role, summary, tags[], result, youtubeId (optional), image (optional),
//         video + poster (optional: short muted .mp4 loop in media/, under 10 MB),
//         color (placeholder colour when there is no video/image), links[{label, url}]
// Every fact here must come from profile/master-profile.md.
window.PROJECTS = {
  featured: [
    {
      id: "soga-mmo",
      title: "Soga City MMO",
      role: "Sole Unity client developer",
      summary:
        "A PC MMO with real-time, WoW-style combat and skills, and instanced dungeons and raids where players clear enemies and defeat bosses for achievements. Also PvP duels, rideable mechs, AI enemies, summoned drones and portals.",
      tags: ["Unity", "C#", "Mirror", "MMO", "NavMesh AI", "Socket.IO", "REST", "URP", "PC"],
      result: "Built the complete game client single-handedly.",
      // 32 s muted loop of a clan co-op raid (mech skills), cut from the user's screen recording, 540p.
      // Older picture still in images/soga-mmo.jpg.
      video: "media/soga-mmo-mech-skills.mp4",
      poster: "media/soga-mmo-mech-skills.jpg",
      color: "#6d4bd8",
      links: [
        { label: "MMO beta (YouTube Short)", url: "https://www.youtube.com/shorts/4IxB40VTX1k" }
      ]
    },
    {
      id: "district-raids",
      title: "District Raids",
      role: "Created the game",
      summary:
        "A turn-based fighting game with a single-player campaign, multiplayer PvP and streamed PvP tournaments of up to 100 players, released on PC, WebGL and Android. At its peak the platform had 20K+ accounts, about 1,000 daily players and 100 playing at once, with regular players spending about $100 each.",
      tags: ["Unity", "Photon PUN 2", "Photon Chat", "Socket.IO", "REST", "Animancer", "WebGL", "Android"],
      result: "The platform's most-played game; alpha launch video reached 56K views.",
      youtubeId: "RMt6FSxR4KA",
      links: [
        { label: "Tournament PvP video", url: "https://www.youtube.com/watch?v=RMt6FSxR4KA" },
        { label: "Alpha launch video", url: "https://www.youtube.com/watch?v=XXcC4AYKJzQ" },
        { label: "PvP tournament", url: "https://www.youtube.com/watch?v=7ndCDuHU4MQ" }
      ]
    },
    {
      id: "mechs-square",
      title: "Mechs Square",
      role: "Built the mechs: skills, animation, VFX, sound and gameplay",
      summary:
        "Four elemental mechs (fire, water, wind and earth), each with its own skills, animations, effects, audio and gameplay mechanics. Clubs team up to fight elemental bosses.",
      tags: ["Unity", "C#", "Photon", "REST", "VFX", "Animation", "Gameplay"],
      result: "Released on the platform, with launch videos for the Fire and Water mechs.",
      youtubeId: "BgR_9_bInYs",
      links: [
        { label: "Club boss fights", url: "https://www.youtube.com/watch?v=BgR_9_bInYs" },
        { label: "Fire Mech", url: "https://www.youtube.com/watch?v=Ro9uchzZ1z4" },
        { label: "Water Mech", url: "https://www.youtube.com/watch?v=osBzd3-Lhcw" }
      ]
    },
    {
      id: "paintball-arena",
      title: "Paintball Arena",
      role: "Supporting developer: animation, VFX, levels, skills and mechs",
      summary:
        "A multiplayer paintball FPS and the platform's first game. Supported it with animation, VFX, level work, skills and mech integration.",
      tags: ["Unity", "C#", "FPS", "Multiplayer", "Animation", "VFX", "Level design"],
      result: "The platform's first game; launch video reached 272K views.",
      youtubeId: "Qsyuo6HI1gQ",
      links: [
        { label: "Gameplay video", url: "https://www.youtube.com/watch?v=Qsyuo6HI1gQ" },
        { label: "Launch video", url: "https://www.youtube.com/watch?v=eh3SmkW40ag" }
      ]
    },
    {
      id: "cyber-combat",
      title: "Cyber Combat",
      role: "Built the fight mechanics, physics and controller",
      summary:
        "A 3D player-versus-player fighting game, like kickboxing with skills. Built the fight mechanics, the physics behind every hit and the character controller.",
      tags: ["Unity", "C#", "PvP", "Fighting game", "Physics", "Character controller"],
      result: "Released on the platform.",
      youtubeId: "qu3I2tqd4V4",
      links: [
        { label: "Arcade tournament video", url: "https://www.youtube.com/watch?v=qu3I2tqd4V4" },
        { label: "Demo video", url: "https://www.youtube.com/watch?v=3403aOu-JIU" }
      ]
    },
    {
      id: "hero-skills",
      title: "Hero skills system: 258 skills, 46 heroes",
      role: "Implemented every skill",
      summary:
        "All 258 skills for 46 NFT heroes, in about 30 skill categories with 27 status effects, each with animation, VFX and sound. Delivered as AssetBundles downloaded at runtime, and working in turn-based, real-time and MMO games.",
      tags: ["Unity", "C#", "AssetBundles", "VFX", "Animation", "Status effects", "ScriptableObjects"],
      result: "One shared skills library used across every game on the platform.",
      youtubeId: "WAMJ1BeRF-k",
      links: [{ label: "Gym demo: train your hero", url: "https://www.youtube.com/watch?v=WAMJ1BeRF-k" }]
    },
    {
      id: "status-effects",
      title: "Status effects system: 27 effects",
      role: "Designed and built the system",
      summary:
        "Buffs, poison, fire, bleeding, stun, paralysis, slow, shields, healing over time, stealth, guard, taunt, immunity and more. One shared system with turn-based and real-time durations, refresh or stacking rules and chance-based hits, each effect with its own VFX on the character's bones, material changes, icons and sound.",
      tags: ["Unity", "C#", "ScriptableObjects", "Combat systems", "VFX", "Turn-based", "Real-time"],
      result: "Runs in District Raids, Mechs Square, Cyborg Corp, Soga City and the MMO.",
      image: "images/status-effects.jpg", // District Raids fight, Discord archive 2025-01-26, cropped (no names, no skill bar)
      color: "#b0452b",
      links: []
    },
    {
      id: "mountain-sniper",
      title: "Mountain Sniper Shooting: FPS",
      role: "Main developer",
      summary:
        "An offline sniper FPS for Android, also playable on Windows through Google Play Games. Built the gameplay, enemy AI, missions, in-app purchases and ads, then kept it growing with weekly updates.",
      tags: ["Unity", "C#", "Android", "FPS", "Enemy AI", "IAP", "AdMob", "Unity Ads"],
      result: "10M+ downloads and 299K reviews on Google Play.",
      image: "images/mountain-sniper.jpg", // Google Play store screenshot (no trailer on the store page)
      color: "#2f8f5b",
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.skippy.mountain.sniper.shooting" }]
    },
    {
      id: "flyvrx",
      title: "FlyVRX Fighter Jet: Air Force",
      role: "Main developer",
      summary: "Jet combat flight shooter for Android with online multiplayer dogfights built on Photon.",
      tags: ["Unity", "C#", "Android", "Photon", "Multiplayer", "Flight combat", "IAP"],
      result: "5M+ downloads, rated 4.2★ on Google Play.",
      image: "images/flyvrx.jpg", // Google Play store screenshot (no trailer on the store page)
      color: "#2b6cb0",
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.skippy.jet.air.strike.mission" }]
    }
  ],

  also: [
    {
      id: "gunship-heli-war",
      title: "Gunship Heli War",
      role: "Main developer",
      summary: "Helicopter combat simulator for Android.",
      tags: ["Unity", "Android", "Combat"],
      result: "1M+ downloads.",
      image: "images/gunship-heli-war.jpg", // Google Play store screenshot
      color: "#8a5a2b",
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.skippy.gunship.helicopter.war" }]
    },
    {
      id: "flyvrx-tv",
      title: "FlyVRX Fighter Jet TV",
      role: "Main developer",
      summary: "The jet shooter brought to Android TV with gamepad and remote controls.",
      tags: ["Unity", "Android TV", "Gamepad"],
      result: "500K+ downloads.",
      image: "images/flyvrx-tv.jpg", // Google Play store screenshot
      color: "#2b6cb0",
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.skippy.jet.air.strike.mission.tv" }]
    },
    {
      id: "tower-defense",
      title: "Forest Defense",
      role: "Built the full game",
      summary:
        "A fantasy tower defense game: defend the forest from waves of orcs and bosses with upgradable towers, meteor strikes and healing auras, across multiple levels with missions, achievements and offline play.",
      tags: ["Unity", "C#", "Tower defense", "Level design", "VFX", "ScriptableObjects", "Android"],
      result: "My first full game at SocialGames, published on Google Play.",
      image: "images/forest-defense.jpg", // Google Play store screenshot 3, cropped to 16:9
      color: "#9b2c5a",
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.AnhaarArts.ForestDefense" }]
    },
    {
      id: "sumo-race",
      title: "Sumo Race",
      role: "Built the full game",
      summary: "A party race game in Cybercity: sumo heroes race through 3 tracks with different obstacles, opening doors, shooting rockets and kicking chests for rewards.",
      tags: ["Unity", "C#", "Racing", "Party game"],
      result: "Released in Cybercity.",
      youtubeId: "2Ogh3UfUayU",
      links: []
    },
    {
      id: "gym",
      title: "Gym",
      role: "Built it",
      summary: "A Soga City building where players train their heroes' skills and level them up.",
      tags: ["Unity", "Hero skills", "REST"],
      result: "Released in the Soga City hub.",
      color: "#5a4bb0",
      links: [{ label: "Demo video", url: "https://www.youtube.com/watch?v=WAMJ1BeRF-k" }]
    },
    {
      id: "hangar",
      title: "Hangar",
      role: "Built it",
      summary: "Heroes assembled from NFT body parts; players train them with new skills.",
      tags: ["Unity", "Hero skills"],
      result: "Released in the Soga City hub.",
      video: "media/hangar-loot-boxes.mp4",
      poster: "media/hangar-loot-boxes.jpg",
      links: [{ label: "Hangar training (YouTube)", url: "https://www.youtube.com/watch?v=yJmvOS_oUXg" }]
    },
    {
      id: "grinders",
      title: "Grinders restaurant",
      role: "Built it",
      summary: "A restaurant mini-game inside Cybercity.",
      tags: ["Unity", "Mini-game"],
      result: "Released in the Soga City hub.",
      youtubeId: "QK287ByhziU",
      links: [{ label: "Video", url: "https://www.youtube.com/watch?v=QK287ByhziU" }]
    },
    {
      id: "cyborg-corp",
      title: "Cyborg Corp",
      role: "Built it",
      summary: "The Soga City building where players upgrade their heroes.",
      tags: ["Unity", "REST", "Upgrades"],
      result: "Released in the Soga City hub.",
      youtubeId: "mvEB0fQpoT4",
      links: []
    }
  ]
};

