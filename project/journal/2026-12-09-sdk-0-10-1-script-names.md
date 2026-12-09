# sdk 0.10.1: the format's version-neutral script names

HOST-AUDIT HA27, lane ha-sdk. sdk 0.10.1 pins shard-format 0.91.0, which renamed the script ABI ids; the old names
are deprecated aliases for one release. `test/script-abi.test.ts` now reads `SCRIPT_REFERENCE_KINDS` instead of
`SCRIPT_V1_REFERENCE_KINDS`: the same list, the same result.

`wildshard upgrade 0.10.1` moved the pins and passed check (a patch, no migration). The build re-stamped
`src/hero.json` (curated art unchanged, content moved).
