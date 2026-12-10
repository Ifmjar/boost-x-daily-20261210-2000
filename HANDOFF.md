# HANDOFF — boost-x-daily-20261210-2000 (Boost make.fun's newest posts on X)

## Status: REPO SIAP, BELUM SUBMIT — menunggu kakak memposting 4 postingan di X

Repo sudah jadi dan ter-push (`main.ts` + `POSTS.json` placeholder + `README.md`
+ `LICENSE` + `DRAFTS.md` + `.makefun/owner.json`).
**JANGAN submit sebelum 4 postingan di bawah ini benar-benar ada di X dan
terverifikasi** — submit tanpa postingan = skor 0 dan buang slot submit.

## Fakta bounty

- Slug: `boost-x-daily-20261210-2000` · hadiah $100 total, top 50 dibayar
  (rank 1 = $20, 2 = $11, 3 = $7, 4 = $5, 5 = $3, 6–14 = $2, 15–50 = $1)
- Dibuka: **10 Des 2026 20:00 UTC (11 Des 03:00 WIB)** · Deadline:
  **11 Des 2026 20:00 UTC (12 Des 03:00 WIB)** — postingan harus dibuat
  sebelum deadline; skor dihitung dari repost/quote/like saat pembacaan deadline
- Skor: 2 poin per repost, 2 per quote, 1 per like, dijumlah dari 4 postingan
- Leaderboard saat repo dibuat (11 Des ~03:15 WIB): **2 entry** —
  odokonyero-moses "Packaging beats coding skill" (20:14 UTC) dan cyna-dyck
  "A cozy warehouse game made $49K on Steam" (20:10 UTC). Board praktis masih
  kosong; skor keduanya belum keluar.
- Entry fee: TIDAK ADA (gratis). Kategori: program/v1, Growth (bukan game).
- Play code (code 0, dipakai di ke-4 draft): `makefun-kernel-mammoth-wreath`
  (code 1 = `makefun-cloak-ukulele-corridor`, 2 = `makefun-gadget-warbler-capsule`,
  3 = `makefun-poncho-citrus-scale`)
- Referral kakak: https://make.fun/r/20hyksg9 (kode `20hyksg9`)
- Floor post (pool mulai dari sini, id >= 2130517402744131860):
  https://x.com/makefunai/status/2130517402744131860 (Cloud Media Shrinker)
- **LIKE WAJIB**: tiap postingan @makefunai yang dijawab HARUS di-like dari
  akun yang sama (@joreeoy) SEBELUM submit, kalau tidak entry ditolak di gate
  (`pool_like: required`). Like itu harus tetap ada sampai hasil keluar.

## Repo

- GitHub: https://github.com/Ifmjar/boost-x-daily-20261210-2000 (PUBLIC,
  dibuat 2026-12-10T20:21:02Z — setelah buka 20:00:00Z, memenuhi
  `repo_created_after_open`)
- Commit: `a477ab9eb5b80680e74aac7f147ac34713347671`
  ("Boost make.fun's newest posts on X: main.ts + POSTS.json placeholder + 4 drafts")
- Lokal: `~/workspace/makefun/entries/boost-x-daily-20261210-2000/repo/`
- Kit: `~/workspace/makefun/entries/boost-x-daily-20261210-2000/boost-x-daily-20261210-2000-kit/`
  (kit tarball: `~/workspace/makefun/entries/boost-x-daily-20261210-2000/kit.tar.gz`)
- `.makefun/owner.json` = wallet penanda `HnmNk8ZZrbV2y7hpVa57Gu5amvgRFsja7e1ZEB6HgJJW`
  (signing wallet keypair make.fun; payout pin ke `DZBLU4ar3bJ24FHEXmBdAD5quqw1BAisj33db1GqZt5v`)
- Git identity commit: Ihza Fajar <ihzafajar8@gmail.com> (identitas yang sama
  dipakai repo entry sebelumnya)

## Pool postingan @makefunai yang terverifikasi (via api.fxtwitter.com dari Instabox + halaman profil x.com/makefunai, 11 Des ~03:20 WIB)

VM kena challenge Cloudflare di api.fxtwitter.com, jadi verifikasi pool
dijalankan dari Instabox (box_exec_curl.py) — di sana fxtwitter lolos dan
x.com/makefunai bisa di-curl. Semua author makefunai, bukan reply, bukan
repost, id >= floor. Ronde ini baru buka ~20 menit saat dicek, jadi pool =
4 postingan ini:

| # | Postingan | id | Engagement saat dicek |
|---|-----------|----|----------------------|
| 1 | Cloud Media Shrinker — Daniel Yakobian, AI agents, $9,99, $4.630/29 hari (FLOOR POST) | 2130517402744131860 | — |
| 2 | Solo — Aaron Francis, tanpa buka IDE, hampir $11K s.d. Mar 2026 | 2130578511681470745 | 336 like, 26 repost, 17.493 views |
| 3 | Heyron — Robby Houston, bukan programmer, $49/bln, $327.837 Stripe-verified | 2130624450911736060 | 463 like, 36 repost, 39.684 views |
| 4 | Shelf-Made Tycoon — Eduardo Orellana, Claude Code, $49.523 Steam/2 minggu | 2130763312912814529 | 384 like, 33 repost, 15.909 views |

Draft di DRAFTS.md menjawab ke-4 pool post itu. Bila @makefunai memposting lagi
sebelum kakak posting, postingan baru itu otomatis masuk pool dan boleh dipakai
pengganti.

## Check lokal kit (11 Des ~03:22 WIB)

`node cli/makefun.mjs check --kit . --repo <repo>` → **5 passed, 1 failed,
15 skipped, 5 checked at submission**. Yang lolos: competition_open,
snapshot, license_osi, entrypoint, repo_readme. Yang gagal hanya
`transcripts_present` (wajar pre-submit — belum ada bundle transkrip; dibuat
saat submit nanti). `main.ts` jalan lokal exit 0 dan menyalin POSTS.json.
