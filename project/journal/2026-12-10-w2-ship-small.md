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

## small-looks (HOST-AUDIT build, 2026-12-10)

- `look` switch (HA6, HA7) built, proven, ON: `look/painted` drops `look.clock` and `look.light`; the clock is a
  `world/days` row (azimuth 300 written -60) and the light the `look/look` style's `painted` preset (bounce, lift, rim,
  floor), byte-equal to format's `ha6-day-sky` and `ha7-look-style` repair output. GLSL names `far*` become the engine's
  `painter*`; no material defines `FAR_NO_PAINT`, so the rename is pixel-free.
- Frame proof (dev pages, engine 0.1.138, 6 fixed cameras x live, midday, night): the islands and props match to the
  pixel; what differs is what moves (the running clock's clouds and god rays, the mill, the falls, the birds): off vs
  look mean |d| <= 3.6/255, the same build shot twice <= 2.6. Board: `project/proofs/2026-12-10-ha6-ha7-look/`.
- `src/static/programs/far-reach.json` keeps the old names: the draft's warm list; prepare records over it at upload.
- 0.0.16: version up, hero recaptured with the flip.
