# Changelog

## [3.34.0](https://github.com/AtB-AS/planner-web/compare/v3.33.1...v3.34.0) (2026-12-16)


### Features

* **atb-contact:** rename tile "Bedrift" to "For bedrifter" ([#880](https://github.com/AtB-AS/planner-web/issues/880)) ([2523312](https://github.com/AtB-AS/planner-web/commit/25233123df821bb4eeab2257780c009c608a367e))
* bump @mrfylke/contact-form to 0.2.5 ([#877](https://github.com/AtB-AS/planner-web/issues/877)) ([bf6c930](https://github.com/AtB-AS/planner-web/commit/bf6c930fd3ab2658bcf9fd07627de17db5c36864))


### Bug Fixes

* reset state when query changes ([#879](https://github.com/AtB-AS/planner-web/issues/879)) ([42aa1fa](https://github.com/AtB-AS/planner-web/commit/42aa1fa2259d2d4cc1bfe636187e9316b04b6ae0))

## [3.33.1](https://github.com/AtB-AS/planner-web/compare/v3.33.0...v3.33.1) (2026-12-07)


### Bug Fixes

* correct 'language' typo in browser language detection ([#874](https://github.com/AtB-AS/planner-web/issues/874)) ([581289e](https://github.com/AtB-AS/planner-web/commit/581289eceaa9d01039a39e41263b86a56b2e7c86))
* pick preferred language in browser order, treat nb/nn as Norwegian ([#876](https://github.com/AtB-AS/planner-web/issues/876)) ([f5fdefc](https://github.com/AtB-AS/planner-web/commit/f5fdefc21075d6c919820c2e6157997257010174))

## [3.33.0](https://github.com/AtB-AS/planner-web/compare/v3.32.0...v3.33.0) (2026-12-04)


### Features

* **atb-contact:** departureInFeeComplaint ([#871](https://github.com/AtB-AS/planner-web/issues/871)) ([6ff44b2](https://github.com/AtB-AS/planner-web/commit/6ff44b24d00db3919d0902f10c87a4c740d468eb))

## [3.32.0](https://github.com/AtB-AS/planner-web/compare/v3.31.0...v3.32.0) (2026-12-01)


### Features

* add universal link support for trip search ([#863](https://github.com/AtB-AS/planner-web/issues/863)) ([060aec7](https://github.com/AtB-AS/planner-web/commit/060aec785aaedd981f2a3d3f70f115931f8fe222))
* **atb-contact:** update translations, features flags and lint rule ([#865](https://github.com/AtB-AS/planner-web/issues/865)) ([feb6db6](https://github.com/AtB-AS/planner-web/commit/feb6db6dd00b20b924b3137ab32e78644bbb1df2))
* enabledLanguages ([#855](https://github.com/AtB-AS/planner-web/issues/855)) ([7d875e2](https://github.com/AtB-AS/planner-web/commit/7d875e22edb566058dd2851573de204aa8dd9d43))
* hide map in travel search results on mobile ([#870](https://github.com/AtB-AS/planner-web/issues/870)) ([c8b3754](https://github.com/AtB-AS/planner-web/commit/c8b3754cf1f964da8a15e1872fb8fd3927c09924))


### Bug Fixes

* **atb-contact:** travel card and fee number validation ([#869](https://github.com/AtB-AS/planner-web/issues/869)) ([d70fd79](https://github.com/AtB-AS/planner-web/commit/d70fd79cc1f30cb56e04865fec781e1712a1f790))
* departure line indicator should be connecting ([#868](https://github.com/AtB-AS/planner-web/issues/868)) ([a3535dc](https://github.com/AtB-AS/planner-web/commit/a3535dc184b1f5aef64cf2288ec55314d3db3c92))
* load more departures from last expected departure time ([#867](https://github.com/AtB-AS/planner-web/issues/867)) ([4921280](https://github.com/AtB-AS/planner-web/commit/49212801036a4df943a7e5bdc81ab7efc3c843bf))

## [3.31.0](https://github.com/AtB-AS/planner-web/compare/v3.30.1...v3.31.0) (2026-11-16)


### Features

* **atb-contact:** enable in production ([#852](https://github.com/AtB-AS/planner-web/issues/852)) ([63c782d](https://github.com/AtB-AS/planner-web/commit/63c782d2784cb496056a7b48ac59e7e01753c947))
* Bff Geocoder v2 ([#843](https://github.com/AtB-AS/planner-web/issues/843)) ([eeb0ae1](https://github.com/AtB-AS/planner-web/commit/eeb0ae1ebcb59cf086419b9d35be62030b423306))
* **contact:** use contact form url from config only ([#851](https://github.com/AtB-AS/planner-web/issues/851)) ([5740f58](https://github.com/AtB-AS/planner-web/commit/5740f588c4e5870c0f3de879692e73c328a3b36d))
* Embed Zone map ([#834](https://github.com/AtB-AS/planner-web/issues/834)) ([a1d866e](https://github.com/AtB-AS/planner-web/commit/a1d866e834403d8a7e1e16badc61f25fe84e5a7b))
* Move second css pass into vite config ([#857](https://github.com/AtB-AS/planner-web/issues/857)) ([313ccc0](https://github.com/AtB-AS/planner-web/commit/313ccc01c7b4634fcfcd400c6c8ce41f1fee210f))
* return 5 results in trip search and departures ([#858](https://github.com/AtB-AS/planner-web/issues/858)) ([cc6038f](https://github.com/AtB-AS/planner-web/commit/cc6038f1e90f18aec3759c4abe02444eacf315a9))
* use stopPositionInPattern on departure details ([#849](https://github.com/AtB-AS/planner-web/issues/849)) ([abf6124](https://github.com/AtB-AS/planner-web/commit/abf6124ee8af23bf6ffff243c2a8be15e78bf9e5))


### Bug Fixes

* Make missing service journies and stop places 404 ([#848](https://github.com/AtB-AS/planner-web/issues/848)) ([c38bb03](https://github.com/AtB-AS/planner-web/commit/c38bb03f2df940a7438974150c2d497171acb977))
* Next js minor update ([#844](https://github.com/AtB-AS/planner-web/issues/844)) ([bcb9eab](https://github.com/AtB-AS/planner-web/commit/bcb9eab77db4229743fccf9fbfeb667b5f4097c1))
* resolve error after merge ([#849](https://github.com/AtB-AS/planner-web/issues/849) / c38bb03f2) ([#854](https://github.com/AtB-AS/planner-web/issues/854)) ([317a4eb](https://github.com/AtB-AS/planner-web/commit/317a4eb1093d82ed0f85a7388e4120c3c092f5b6))
* update app link package name for nfk dev ([#850](https://github.com/AtB-AS/planner-web/issues/850)) ([8e8db4e](https://github.com/AtB-AS/planner-web/commit/8e8db4e1b55a72c613f20f9ef0db3a16da5f916a))
* **widget:** Tests and fix edge cases ([#853](https://github.com/AtB-AS/planner-web/issues/853)) ([1fc24b6](https://github.com/AtB-AS/planner-web/commit/1fc24b6267a4ced09530ea17b547bb182c6dff75))

## [3.30.1](https://github.com/AtB-AS/planner-web/compare/v3.30.0...v3.30.1) (2026-10-29)


### Bug Fixes

* **widget:** Prevent location being selected on blur ([#839](https://github.com/AtB-AS/planner-web/issues/839)) ([e890922](https://github.com/AtB-AS/planner-web/commit/e890922b1c242cc2b95ddc6548055477f4cb3418))

## [3.30.0](https://github.com/AtB-AS/planner-web/compare/v3.29.0...v3.30.0) (2026-10-28)


### Features

* add universal link support in staging ([#837](https://github.com/AtB-AS/planner-web/issues/837)) ([fe061f4](https://github.com/AtB-AS/planner-web/commit/fe061f4ff4755d262b6f343aafad91aa0fa5fba5))

## [3.29.0](https://github.com/AtB-AS/planner-web/compare/v3.28.0...v3.29.0) (2026-10-27)


### Features

* **atb-contact:** pre-purchased ticket and lost property forms ([#833](https://github.com/AtB-AS/planner-web/issues/833)) ([ed870f1](https://github.com/AtB-AS/planner-web/commit/ed870f1e1426b6d1ea0ddb4ee202be0b89980e04))


### Bug Fixes

* Search navigation race condition ([#830](https://github.com/AtB-AS/planner-web/issues/830)) ([76864b5](https://github.com/AtB-AS/planner-web/commit/76864b517e09de4f3d9cffe394f42df61dfbfbb0))
* **widget:** select clicked autocomplete item instead of first ([#835](https://github.com/AtB-AS/planner-web/issues/835)) ([882f34e](https://github.com/AtB-AS/planner-web/commit/882f34eff23e9902e2be2bc8de69bea93d4d1aab))
* **widget:** Update widget design to match latest standard ([#832](https://github.com/AtB-AS/planner-web/issues/832)) ([83d82d4](https://github.com/AtB-AS/planner-web/commit/83d82d43c509e8defbef1df8146940859f17f9d0))

## [3.28.0](https://github.com/AtB-AS/planner-web/compare/v3.27.1...v3.28.0) (2026-10-21)


### Features

* **atb-contact:** hide postponePayment form ([#810](https://github.com/AtB-AS/planner-web/issues/810)) ([35f6367](https://github.com/AtB-AS/planner-web/commit/35f63673d941f87bad74c992c0ef823ce46c34bc))
* **atb-contact:** update package config and translations ([#821](https://github.com/AtB-AS/planner-web/issues/821)) ([4b9c821](https://github.com/AtB-AS/planner-web/commit/4b9c8217e4ce6b50bc9268621401faead24a1033))


### Bug Fixes

* Adjust autoComplete results to match design ([#826](https://github.com/AtB-AS/planner-web/issues/826)) ([119fd90](https://github.com/AtB-AS/planner-web/commit/119fd90f2f34d37cf71a2f462833ac6e15fcacbc))
* Adjust buttons alignment to match design ([#816](https://github.com/AtB-AS/planner-web/issues/816)) ([db96bfa](https://github.com/AtB-AS/planner-web/commit/db96bfaa4bc618fc2cd9781ba84ea4f24c568f9d))
* Adjust date and time input to match design ([#823](https://github.com/AtB-AS/planner-web/issues/823)) ([d69651f](https://github.com/AtB-AS/planner-web/commit/d69651f3961b5f6218168042327fc2c9753465a1))
* Adjust widget icon to match design ([#811](https://github.com/AtB-AS/planner-web/issues/811)) ([1e8df11](https://github.com/AtB-AS/planner-web/commit/1e8df11fd55a4db43f040f4e7baad65dd81b59e7))
* avoid autocomplete requests when swapping or changing search ([#829](https://github.com/AtB-AS/planner-web/issues/829)) ([603ed7e](https://github.com/AtB-AS/planner-web/commit/603ed7e731e6896b494c67ab12fe3e731a4adc31))
* use departure locations from stop place and URL instead of geocoding ([#828](https://github.com/AtB-AS/planner-web/issues/828)) ([3be0156](https://github.com/AtB-AS/planner-web/commit/3be0156ebb95cdecb1e0a1517e66314a1bfd9073))
* use trip query locations from URL instead of geocoding ([#827](https://github.com/AtB-AS/planner-web/issues/827)) ([a1db99b](https://github.com/AtB-AS/planner-web/commit/a1db99b75fbd1276434933af7ffe33e35ec0f236))

## [3.27.1](https://github.com/AtB-AS/planner-web/compare/v3.27.0...v3.27.1) (2026-10-13)


### Features

* **atb-contact:** update travel guarantee translations ([#817](https://github.com/AtB-AS/planner-web/issues/817)) ([4e697c0](https://github.com/AtB-AS/planner-web/commit/4e697c0e3b137aed3398c5c70fa532f3ac3405c8))
* **atb-contact:** update travel guarantee translations ([#820](https://github.com/AtB-AS/planner-web/issues/820)) ([3bdf827](https://github.com/AtB-AS/planner-web/commit/3bdf827ccf5847d2ab408af48e086478d922aea7))


### Miscellaneous Chores

* release 3.27.1 ([d45bc36](https://github.com/AtB-AS/planner-web/commit/d45bc36f56e34727131f68cff92b88a6487c7bcf))

## [3.27.0](https://github.com/AtB-AS/planner-web/compare/v3.26.1...v3.27.0) (2026-10-12)


### Features

* **atb-contact:** hide group-travel page ([#813](https://github.com/AtB-AS/planner-web/issues/813)) ([72d8a3f](https://github.com/AtB-AS/planner-web/commit/72d8a3fe6582edbe8150c27d33e992a781360075))
* **atb-contact:** initial org-specific translations ([#808](https://github.com/AtB-AS/planner-web/issues/808)) ([4f39fae](https://github.com/AtB-AS/planner-web/commit/4f39fae43507921468b701fe80322edf474c4806))


### Bug Fixes

* Adjust radio segment styling to match design ([#807](https://github.com/AtB-AS/planner-web/issues/807)) ([b77a688](https://github.com/AtB-AS/planner-web/commit/b77a68875cabacad0d13152ed18474495743ebfb))
* Adjust search styling to match design ([#805](https://github.com/AtB-AS/planner-web/issues/805)) ([0ec18d8](https://github.com/AtB-AS/planner-web/commit/0ec18d824b7d48081f10eba8905fa8579678fb54))
* **atb-contact:** 'Ruteinformasjon' → 'Reiseinformasjon' ([#812](https://github.com/AtB-AS/planner-web/issues/812)) ([5f763ea](https://github.com/AtB-AS/planner-web/commit/5f763ea8b7256a43d3f4ce9a430b297533426594))
* **atb:** disable contact form in production ([#814](https://github.com/AtB-AS/planner-web/issues/814)) ([dacbdc5](https://github.com/AtB-AS/planner-web/commit/dacbdc5697fc5b068c732ec5fd4f2ef423c5c468))

## [3.26.1](https://github.com/AtB-AS/planner-web/compare/v3.26.0...v3.26.1) (2026-10-07)


### Bug Fixes

* use numbers instead of strings in open graph images ([#803](https://github.com/AtB-AS/planner-web/issues/803)) ([9204466](https://github.com/AtB-AS/planner-web/commit/92044662472c814b3202a27704d6b504560e8ce7))
* **widget:** Update widget design to match latest standard ([#802](https://github.com/AtB-AS/planner-web/issues/802)) ([2d3e1dc](https://github.com/AtB-AS/planner-web/commit/2d3e1dc46115f3a57c22096ebc9515d96d19049d))

## [3.26.0](https://github.com/AtB-AS/planner-web/compare/v3.25.1...v3.26.0) (2026-10-02)


### Features

* add "via" on line name if it is provided by Entur ([#789](https://github.com/AtB-AS/planner-web/issues/789)) ([263f4c3](https://github.com/AtB-AS/planner-web/commit/263f4c36352d73c0a7ccbe4704a373147d241489))
* Add readiness healthz endpoint ([#799](https://github.com/AtB-AS/planner-web/issues/799)) ([5a73bb7](https://github.com/AtB-AS/planner-web/commit/5a73bb7a48b1c758048abc45418c9c8a86f849a9))
* Add warmup endpoint to pre-warm SSR ([#800](https://github.com/AtB-AS/planner-web/issues/800)) ([13851b7](https://github.com/AtB-AS/planner-web/commit/13851b78c9070e501e1b9522b0fa73c03115467f))
* align notices presentation as in app ([#794](https://github.com/AtB-AS/planner-web/issues/794)) ([594c5bc](https://github.com/AtB-AS/planner-web/commit/594c5bc33f709bf14a3138447fbc7a487adc0699))
* AtB contact form ([#792](https://github.com/AtB-AS/planner-web/issues/792)) ([387314f](https://github.com/AtB-AS/planner-web/commit/387314fbef9a79bddc3c7930b2d16685bc5121da))
* redesign how correspondences are shown ([#797](https://github.com/AtB-AS/planner-web/issues/797)) ([8acfcd9](https://github.com/AtB-AS/planner-web/commit/8acfcd9c3c2fb19bde4c380faeb9bf6f980c5436))
* Serve near-static config from a server-side onSnapshot store ([#798](https://github.com/AtB-AS/planner-web/issues/798)) ([b72d469](https://github.com/AtB-AS/planner-web/commit/b72d4696ce1fce52127fdf9f73411027799b372b))
* show "kort byttetid" on a zero-second transfer ([#785](https://github.com/AtB-AS/planner-web/issues/785)) ([a4f580c](https://github.com/AtB-AS/planner-web/commit/a4f580c7a50ca76f5401ac247564c38c04e21e01))
* unify transfer risk rule and fix tight-transfer display ([#784](https://github.com/AtB-AS/planner-web/issues/784)) ([c472b90](https://github.com/AtB-AS/planner-web/commit/c472b902bafa1478f3d0bab40311539b77c81817))
* update contact form to use npm package ([#698](https://github.com/AtB-AS/planner-web/issues/698)) ([215f1a7](https://github.com/AtB-AS/planner-web/commit/215f1a74ffdadde327190fe10dc97c859cc5adb8))


### Bug Fixes

* button icon color didn't follow button background ([#795](https://github.com/AtB-AS/planner-web/issues/795)) ([3091186](https://github.com/AtB-AS/planner-web/commit/3091186edbf8752562d41c1ddb999fd9fcee81b7))
* Make warmup endpoint blocking so it is not hammered ([#801](https://github.com/AtB-AS/planner-web/issues/801)) ([8fe1c92](https://github.com/AtB-AS/planner-web/commit/8fe1c92f273ba85454d19d241581bb6fc4404783))
