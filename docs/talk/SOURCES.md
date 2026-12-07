# Sources for the presentation

Every real-world claim on a slide comes from this list. A claim is only here if a source says it. Checked on 2026-12-06 with web searches. Where a source is a community wiki or a mailing list, the table says so.

## Used on slides

| # | Claim | Source | What the source says | Strength |
|---|---|---|---|---|
| 1 | In 2003 Brumley and Boneh recovered an RSA key from an OpenSSL server by timing its answers over a network. | [Remote Timing Attacks are Practical, USENIX Security 2003](https://www.usenix.org/legacy/event/sec03/tech/brumley/brumley_html/index.html), also at [Stanford](https://crypto.stanford.edu/~dabo/papers/ssl-timing.pdf) | About a million queries extract a 1024-bit RSA private key from an OpenSSL 0.9.7 server, in about two hours. The test ran between two machines on a campus network with three routers in between. OpenSSL 0.9.7 had a defence as an option, but mod_SSL did not enable it. | Primary paper |
| 2 | In 2007 an Xbox 360 check compared a 16-byte HMAC with `memcmp`, byte by byte, and the timing was used to downgrade the console to a vulnerable kernel. | [Free60, Timing Attack](https://free60.org/Timing_Attack/) and [MITRE EMB3D TID-330](https://emb3d.mitre.org/threats/TID-330) | The CB-auth HMAC value is 16 bytes and was compared byte by byte with `memcmp`. The attack let kernels 4552 and newer be downgraded. The page credits Arnezami (the vector) and Robinsod (the downgrader hardware and measurement software). Information valid as of 7 December 2007. Later revisions (Falcon) had a patched section. | Community wiki, so version numbers are community-reported. No CVE numbers are used because none were confirmed. |
| 3 | In May 2009 Nate Lawson reported that Google Keyczar leaked HMAC timing, and it was fixed in two days. | [Keyczar advisory, keyczar-discuss](https://groups.google.com/g/keyczar-discuss/c/VXHsoJSLKhM), [Coda Hale, A lesson in timing attacks](https://codahale.com/a-lesson-in-timing-attacks) | Announced on 26 May 2009. The HMAC verify function in the Python and Java versions leaked timing, because the comparison stopped at the first difference. A fix was committed on 28 May 2009. | Primary mailing list |
| 4 | In July 2010 Lawson reported that all the OpenID libraries his group reviewed leaked HMAC timing, at least 30 known libraries. | [openid-security thread, July 2010](https://lists.openid.net/pipermail/openid-security/2010-July/001160.html) and [the thread start](https://lists.openid.net/pipermail/openid-security/2010-July/001158.html) | "All OpenID libraries we reviewed leak timing information about the correct HMAC." Lawson estimated at least 30 known affected libraries and possibly twice as many unknown. He compared it to the same bug fixed earlier in Ruby on Rails, Java JCE and Google Keyczar. | Primary mailing list, the count is Lawson's estimate |
| 5 | Meltdown (2018) read kernel memory by timing cache accesses. It is a timing leak, but not an early-exit comparison. | [Meltdown paper](https://meltdownattack.com/meltdown.pdf), [Spectre paper](https://meltdownattack.com/spectre.pdf) | The attack reads privileged memory in an out-of-order execution stream and sends the data out through a cache covert channel, for example Flush+Reload, which times how long cache lines take to access. | Primary papers |
| 6 | Intel said it would redesign its CPUs to protect against Meltdown and Spectre variant 2. | [Meltdown, Wikipedia summary](https://www.wikipedia.org/wiki/Rogue_Data_Cache_Load) | Intel stated it would redesign its processors, especially for Spectre variant 2 and Meltdown, and not for Spectre variant 1. | Secondary source |
| 7 | GoFetch (2024) extracted cryptographic keys from Apple M-series chips through timing. | [GoFetch, USENIX Security 2024](https://www.usenix.org/conference/usenixsecurity24/presentation/chen-boru), [Schneier](https://www.schneier.com/blog/archives/2024/03/hardware-vulnerability-in-apples-m-series-chips.html) | The data memory-dependent prefetcher can treat key material as a pointer. The paper shows key extraction from OpenSSL Diffie-Hellman, Go RSA and two post-quantum schemes. It needs code running on the machine. Disclosed to Apple on 5 December 2023, public on 20 March 2024. | Primary paper |

## Dropped because no source confirmed them

- The Xbox 360 CVE numbers `CVE-2007-1220` and `CVE-2007-1221`.
- "Meltdown and Spectre affected billions of devices" and "passwords stolen in real time" as stated in the research text.
- "Software patches cost 5 to 30 percent" for data centres. Searches found no source for the range.
- "Ruby on Rails and Java JCE leaked in 2010". Lawson only said the same bug class had been fixed earlier in them, and the date is not confirmed.

## Wording rules for the slides

- Say "the same family" for Meltdown, Spectre and GoFetch. They are timing leaks of a secret, but the secret is read through the cache, not through an early-exit comparison.
- The honest one-line link to HackLock: the lock shows the oldest and simplest member of the family, a comparison that stops early, and shows that constant-time code removes it.
- Keyczar, OpenID and the Xbox 360 are the same bug as HackLock. Boneh and Brumley is the same idea (time reveals a secret) in RSA arithmetic. Meltdown, Spectre and GoFetch are the same family.
