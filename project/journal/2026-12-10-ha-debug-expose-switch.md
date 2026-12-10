# HOST-AUDIT: `debug.expose` off the page, behind switch `debug` (lane w2-small)

The client plan's last feature row was `debug.expose` (name `farReach`), deprecated by format (`debug.handle`, HA21 S52):
the engine's dev tools expose a running world. `generators/haPorts.ts` (the Driftwood pattern, `WS_HA_PORTS=debug`) drops
the row; off, the build is the shipped one byte for byte.

Far Reach's other deprecations wait on pieces that do not exist yet (see the plan's `support/host-audit/Z-OTHERS.md`):
`combat.encounter-respawn` (format 0.109 still requires the encounter's `respawn` and engine reads only it),
`look.painted-clock` and `look.painted-light` (readers), `items.icon-names` (`sword`, no atlas).

Proof (installed @wildshard/engine 0.1.134, `src/scripts/ha-port-compare.mjs`): the `debug` build differs from the off
build only in `client/plan`, `server/plan` and the source-hash stamps. The proof tape plus 1200 walk ticks, 13 bodies,
2 events and the player: equal every tick. Flip: add `debug` to `ON`, capture the hero (the plan is in its content hash),
upload.
