# Wave 2 small shards: Far Reach (lane w2-ship-small)

- sdk 0.10.8 (format 0.110.0, engine 0.1.138): `wildshard upgrade 0.10.8`, check pass, no codemods.
- `debug` switch ON (HA21): the client plan drops `debug.expose`. Tick-equal on installed engine 0.1.138 (proof tape plus
  1200 walk ticks, 13 bodies, 2 events, the player), built old (off) against the debug-and-respawn build.
- `respawn` switch (HA29) built and proven, left OFF: `skyPosts()` in `rows/declaredCreatures.ts` writes the `start` and
  `far.roc.fight.respawn` posts, and with the switch the roc's encounter drops `respawn`. Equal every tick as above. `wildshard
  check` refuses it, though: its report world calls `postedEncounters(shard)` with no sections (engine
  `runtimeCreatures.ts:212`), so it throws "names no respawn and no world/waypoints respawn post names it". An engine gap.
- HA6/HA7 (painted clock and light) are not ported: the painted light's prefix and opt-out are baked into the static programs
  and need a rebuild and a frame proof.
- Hero recaptured with the flip.
