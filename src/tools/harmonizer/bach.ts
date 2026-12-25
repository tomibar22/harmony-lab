/** What Bach tends to do: aggregated counts from about 18,000 beats of his
 *  four-part chorales, read by an automatic analysis (one chord per beat, each
 *  in its local key). Only the counts live here - no scores. They are a model of
 *  taste, never a rule: the tool uses them to rank and to comment. */

import type { Mode } from "../../workbook/pitch";

/** "from total to:count to:count ..." - successions inside a phrase. */
const MOVES: Record<Mode, string[]> = {
major: [
  "I 1253 I:166 V:149 I6:147 IV:119 IV6:116 V6:107 vi:95 ii65:63 ii:28 ii7:23 vii°6:22 V65:21 ii6:16 V7:12 Cad64:12 vi7:12 IV65:11 I42:11 V/V:11 vi6:10 ii42:9 iii:8 V65/V:8 vii°6/V:7 V42:7 IV7:7 V42/V:6 V7/IV:6 V65/ii:5 V6/vi:4 V42/IV:4 V7/V:4 IV64:3 iii6:3 V43:2 V65/vi:2 vii°:2 V6/V:2 vii°7/ii:2",
  "V 964 I:545 I6:91 V:69 vi:51 V6:26 IV6:25 iii:21 ii:18 V/V:15 V7:10 V42:10 vi65:9 vi6:8 V6/vi:7 vi7:7 vii°6/ii:6 iii7:5 ii6:4 Cad64:4 V65:3 V6/V:3 IV:3 V65/ii:2 I42:2 vii°6:2 V/vi:2",
  "I6 696 V:159 IV:126 I:67 ii65:47 I6:39 ii7:39 ii:32 Cad64:28 vii°6:23 IV6:18 V6:13 V65:12 V7:11 iii6:9 V42:7 vi:6 V65/V:5 V6/V:5 vi6:4 ii6:4 vi65:4 IV7:4 V/V:4 V43:4 vi7:3 V65/IV:3 V65/ii:3 viiø7/V:3 V7/V:2 I65:2 V7/IV:2 V64:2",
  "vi 562 ii65:66 V6:60 I6:57 vi:51 V:40 IV:36 ii6:33 iii:31 vi6:23 V65/V:16 ii:14 vii°6:13 IV6:12 I:11 Cad64:9 ii7:7 V42:7 iii6:6 V7/V:6 IV7:6 V6/V:5 V7:4 vii°:4 V65/IV:4 vi65:4 viiø65:3 V/vi:3 vii°7/iii:2 V42/ii:2 viiø7:2 viiø7/V:2 V7/IV:2 vii°65/iii:2 V/V:2 V6/vi:2 ii42:2",
  "IV 472 I6:59 I:57 vii°6:55 V:51 ii:51 IV:35 IV6:31 V42:21 vi:14 Cad64:12 V7:12 ii6:9 V6:9 iii6:9 ii7:9 V65:7 V65/V:5 viiø43:3 IV7:2 V6/V:2 iii:2",
  "V6 412 I:181 V:39 IV6:27 vi:21 ii:18 V6:18 V65:13 V7:13 iii6:11 I6:10 vi65:9 I42:7 vi7:7 V42/IV:5 V/V:5 V65/V:4 vii°:3 vi6:3 i:3 Cad64:2 iii:2 IV64:2 V64:2 V65/ii:2",
  "IV6 348 I:103 Cad64:39 V6:32 V:31 ii65:27 V65:22 I6:18 IV:10 IV6:9 vi:9 IV7:8 iii:7 V65/IV:5 ii6:4 ii7:3 vii°6/IV:3 vii°:2 iii7:2 V7:2 ii43:2",
  "ii 315 I6:49 I:41 vi:37 V6:35 V65:24 ii:16 V/ii:15 V7:12 V42:11 iii:11 ii6:11 IV6:8 V:8 vi6:4 ii42:3 vii°6:3 iii7:3 iii6:3 V6/V:2 V6/vi:2 IV64:2 IV:2",
  "ii65 227 V:171 I:17 Cad64:10 V42:6 I6:5 ii7:4 vii°6:4 V7:3 V/vi:2",
  "iii 203 IV:27 vi:26 vi7:17 I:16 IV6:16 vi65:15 iii:11 V6:11 ii6:10 ii:7 iii6:5 V:4 V65/ii:4 vi6:4 V65:3 IV65:3 vii°6:3 viiø7/V:2 V7:2 I6:2 V43/IV:2 V6/ii:2 V6/V:2 V7/IV:2",
  "V7 193 I:155 vi:11 V7:8 IV65:4 iii:3 V6:3 V65:2 Cad64:2 V:2",
  "Cad64 153 V:66 V7:31 ii65:19 IV:8 V42:4 Cad64:4 ii6:4 I6:3 I:2 IV6:2 V65/V:2 vii°:2",
  "vii°6 152 I:57 I6:38 iii:12 IV64:5 V65:4 V7:4 IV:4 V:4 vi:3 vii°6:2 iii6:2 IV6:2 iii7:2",
  "V65 147 I:109 I6:6 vi6:6 V6:4 V65:4 ii:4 V7:4 I42:3 vi:2",
  "ii6 119 V:25 I6:11 V7:8 V/vi:6 iii7:6 vi:5 I:4 ii:4 ii6:4 ii7:4 V6/V:3 iii6:3 iii:3 V65/V:3 V/ii:3 V42:3 vii°6:2 viiø65/IV:2 Cad64:2",
  "V42 105 I6:59 I:14 vi:5 ii:4 vii°6:4 V42:3 ii65:3 iii:3 V:3 vii°6/ii:2",
  "ii7 102 I6:33 I:18 V7:17 V:9 Cad64:5 vii°6:3 V65/IV:2 V43:2 iii:2 IV:2",
  "V/V 75 V:68 I6:3 V6:2",
  "vi6 73 iii:16 V6:6 vi:5 ii:5 V/vi:5 IV6:4 IV:4 ii42:4 I6:3 V42/V:3 V:2 V6/vi:2 viiø7:2 V/V:2",
  "iii6 63 IV6:13 I:12 vi:12 V7:4 I6:3 iii:3 IV:2 V6:2 IV65:2 ii6:2 V:2",
  "vi7 59 ii7:9 V:9 V6:6 vii°6/V:5 ii:5 IV:5 I:3 IV6:3 V43/V:3 V7/V:2 ii65:2 Cad64:2",
  "V65/V 57 V:33 vi:5 Cad64:5 V6/vi:2 iii6:2 V65/V:2 V65/vi:2 V64:2",
  "V6/vi 53 vi:33 IV6:11 I42:4",
  "vi65 42 V/V:22 V:11 V7/V:2",
  "V6/V 29 V:19 V65/V:3 V65/vi:2",
  "V/vi 28 vi:24 IV:3",
  "I42 28 vi6:9 IV6:8 vii°6/V:3 vi:2 V:2",
  "IV7 27 V:12 V42:3 V7:3 ii6:2 ii65:2 Cad64:2",
  "V7/V 25 V:23",
  "V65/ii 23 ii:19",
  "ii42 22 V6:10 V65:7 I:2 V6/vi:2",
  "iii7 22 I6:6 vi7:5 V:4 V7:2",
  "IV65 21 V65:6 I:5 vii°:3 V6:2 Cad64:2",
  "vii° 18 I:12 V6/vi:2",
  "vii°6/V 17 V:15",
  "V65/IV 17 IV:15",
  "V7/IV 17 IV:11 ii6:3 ii:3",
  "V64 13 V:4 V7/V:3 V/V:2 V42:2",
  "V42/IV 13 IV6:11",
  "IV64 13 I:9",
  "viiø7/V 13 V:10",
  "V43 13 I:5 I6:4",
  "vii°6/ii 13 ii:12",
  "V6/ii 13 ii:7 ii42:2",
  "V65/vi 12 vi:8",
  "V42/V 10 V6:3",
  "vii°6/IV 9 IV:5 IV6:2",
],
minor: [
  "i 1270 V:183 i6:140 i:127 iv6:99 iiø65:94 VII6:56 V6:54 VI:52 VII:45 iiø7:35 ii°6:32 III6:31 v6:24 V65/VII:24 IV6:20 iv:19 i42:18 v:16 vii°6:16 III:15 VI6:15 iv65:14 V7:13 Cad64:13 vii°7:13 V65:12 iiø42:11 VI7:9 IV:6 vii°7/V:6 iv7:5 VII7:5 vii°43:3 viiø7/VII:3 V/V:3 V7/V:3 vii°:3 ii:3 V6/iv:3 V65/V:3 vii°65:2 viiø65/VII:2 vii°43/V:2 V42/V:2 V6/V:2",
  "V 702 i:330 I:134 V:68 i6:60 VI:44 V7:16 V6:12 iv6:8 V42:5 IV6:5 VI7:3 V65:2 V64:2 V43:2",
  "III 538 i:59 VI:53 III6:46 VII:43 III:36 VII6:26 iv65:24 vii°6:23 ii°6:20 VI6:19 i6:17 iv:17 V65:16 V6:15 iv6:14 vii°7:11 V42/VII:8 i7:7 V65/VII:7 IV:6 v:6 V65/iv:6 vii°6/VII:6 V6/iv:4 viiø65/VII:4 vii°7/iv:4 VII65:4 V43:3 VI7:3 V7:3 viiø7/VII:3 Cad64:3 iiø42:2 iiø7:2 iv7:2 ii6:2",
  "i6 452 V:78 i:62 vii°6:34 iiø65:33 Cad64:28 V6:27 iv6:23 iiø7:21 v:12 V65:11 iv:10 IV:10 i6:10 ii°6:10 vii°7:9 vii°65:8 VII6:7 III6:4 iv65:4 V7:4 iv7:3 vii°:3 IV6:3 V43:3 VI6:3 V6/iv:3 V42/VII:3 VI7:3 V65/VII:2 iiø43:2 vii°6/VII:2 VI:2 V65/iv:2 vii°43:2 VII65:2 V42:2",
  "VII 439 III:150 III6:55 i:36 VII:33 VII6:20 V6:16 iv:13 IV:11 i6:11 iv6:11 v:10 VI6:9 IV6:8 V42/III:6 V65:6 vii°7:6 V:5 vii°6/iv:4 ii°6:4 V42/iv:4 VII7:3 V6/V:3 V7:2 i7:2",
  "iv6 325 V:90 Cad64:34 iiø65:32 i:22 iv:16 iv6:14 i6:13 VI:12 ii°6:11 III6:10 VII:8 vii°6:7 V7:6 VII7:4 I:4 V6:3 iv7:3 V65/iv:3 VII6:3 v:3 vii°7/iv:2 V65:2 vii°7/V:2 III⁺6:2 vii°7:2 V42/III:2 V/iv:2",
  "VI 321 iiø65:58 ii°6:46 iv:35 III6:35 III:22 Cad64:16 iv6:12 V:12 VI:12 VI6:10 VII:9 VII6:8 iv7:6 i6:5 i:4 vii°7/V:4 vii°65:3 vii°7/iv:2 V42/III:2 vii°65/V:2 V6/iv:2",
  "III6 278 VI:63 VII:54 III:24 iv:14 ii°6:13 iv65:12 III6:9 IV6:9 V65/VII:8 i:7 VII6:7 III7:6 VI6:5 iv7:5 VII7:4 VII65:4 v6:3 i42:3 V65:3 Cad64:3 iv6:3 IV:2 V6:2 vii°43:2 i65:2 ii6:2",
  "V6 277 i:215 VI6:13 V6:10 V65:10 V7:7 V:6 VI:4 i6:3",
  "iv 250 i:29 iv6:28 III:21 V:17 III6:14 V65:10 vii°7/V:10 VII6:10 iv:9 vii°7:9 I:9 Cad64:7 V7:6 V6:6 vii°43:6 VI:5 V42:5 i6:5 VII65:4 VII:4 vii°7/iv:3 iiø65:2 iiø42:2 VI6:2 vii°65/iv:2 iiø7:2 VII7:2 ii°6:2 vii°6:2 IV6:2",
  "iiø65 238 V:146 i:20 iv6:14 VI:10 I:8 V7:6 iiø7:5 Cad64:5 VI7:4 v:3 i6:3 III6:2 iiø65:2 VII:2 III⁺6:2",
  "VII6 210 III:109 VII:16 VII6:12 i:11 VI6:10 iv:6 i7:5 IV:5 i6:4 V6:4 ii°6:3 V7:2 V42:2",
  "ii°6 171 V:47 III:30 III6:22 vii°7/V:13 Cad64:9 V42:7 VI:6 III7:5 V7:4 v:3 i6:3 iv6:3 i:2 iv7:2 V65:2 vii°65:2 ii°6:2 VII:2",
  "Cad64 142 V:68 V7:16 iiø65:16 ii°6:8 iv6:7 V65/V:6 Cad64:2 IV:2 V42:2 vii°43:2 IV6:2 vii°7/V:2 i:2 iv:2",
  "vii°6 137 i:84 i6:26 V6:7 V65:7 vii°7:3 V:2 viiø65/VII:2",
  "v 129 i6:18 III:15 i:11 v:7 VI:7 V/V:7 i7:7 V65/V:6 iv6:5 VII:5 iv:4 VI6:4 V65/iv:4 V6/V:3 IV6:3 vii°7/V:3 ii°6:2 i65:2 III6:2 III⁺6:2",
  "V7 116 i:51 I:28 VI:19 V:5 Cad64:4 iv6:2 VI7:2",
  "V65 115 i:81 i6:6 V7:4 V43/VII:3 V6:3 VI:3 V65:2 V:2 vii°:2",
  "VI6 99 III:34 VII6:10 iiø7:8 VII65:6 iv65:5 iiø42:4 i6:4 v6:3 i:3 III6:3 V65:2 V6:2 VI6:2 vii°7:2 VII:2 VI7:2",
  "IV6 87 VII:40 V6:14 i:9 V65:4 IV:3 V7/VII:3 ii6:2 iv6:2 VI:2",
  "IV 86 VII:22 vii°6:15 VII6:15 III6:5 i:4 i6:3 v:3 IV6:3 V42:2 vii°7:2 IV:2",
  "iiø7 78 i6:20 i:18 III:12 V7:6 V:4 iv:3 VII6:3 iv64:2",
  "vii°7 67 i:58 V6:3",
  "iv65 56 VII:46 iv6:4 Cad64:3",
  "V65/VII 53 VII:31 V6:9 V65:5 vii°:3 IV:2",
  "vii°7/V 49 V:34 v:7 Cad64:4 V42:2",
  "V42 48 i6:31 V42:2 i:2 vii°7/V:2 VI:2 vii°6:2 V6/iv:2",
  "v6 47 iv6:19 v:6 V/V:4 VI7:4 VII:2 III6:2",
  "VI7 33 iv6:8 VII:6 IV6:5 Cad64:4",
  "vii°65 32 i6:15 V6:10 V65:3",
  "V6/iv 31 iv:21 IV:3 v:2",
  "iv7 30 V:10 VII:3 Cad64:3 V7:2 ii°6:2 iiø65:2",
  "VII65 28 III:22",
  "iiø42 25 V65:6 V6:4 i:3 iv6:3 Cad64:2 iiø42:2",
  "V65/iv 25 iv:19 V6/V:2",
  "V/V 25 V:11 v:4 v6:3 III:2",
  "i42 25 VI6:5 ii°6:5 V65/VII:4 IV6:3 iv6:3 V42/III:2",
  "i7 24 VII65:6 VI:4 VII:2 III:2 VI6:2",
  "VII7 23 III:11 i:2 i42:2 III6:2",
  "vii°43 23 i6:7 I:4 V:2 i:2 V6/iv:2",
  "V/iv 21 iv:8 iv6:5 V/iv:2",
  "III⁺6 21 VI:4 i6:3 vii°7/V:2 iv6:2 V6:2 i:2 V:2",
  "V65/V 19 V:10 v:4 III:3",
  "vii°6/VII 18 VII:7 V:3 VII6:3 vii°6:2",
  "V42/III 17 III6:6 Cad64:4 iv:3 VI:2",
  "III7 17 VI:5 IV:4 i:2",
  "V6/V 17 v:9 V:5",
  "vii° 16 i:14",
  "V42/VII 15 vii°6:10 VII6:4",
  "ii 14 V:3 V65:2 v:2 III6:2",
  "vii°7/iv 13 iv:9",
  "V43 12 i:7 i6:3",
  "ii6 12 VII:6 i6:3",
  "vii°6/iv 12 iv:7 iv6:3 IV6:2",
  "V42/iv 12 iv6:7 IV6:4",
  "iiø43 11 V:3 III⁺6:3 V7:2 Cad64:2",
  "viiø65/VII 9 V:6",
  "viiø7/VII 9 V65:3",
],
};

const CHORDS: Record<Mode, string> = {
  major: "I:2054 V:1230 I6:744 vi:611 IV:532 V6:429 IV6:360 ii:334 ii65:238 iii:216 V7:199 Cad64:162 V65:156 vii°6:155 ii6:129 V42:109 ii7:105 vi6:84 V/V:76 iii6:65 V65/V:60 vi7:60 V6/vi:55 vi65:44 V/vi:44 I42:35 IV7:32 V6/V:30 V7/V:25 V/ii:25 ii42:24 V65/ii:24 iii7:23 IV65:22 vii°:21 V65/IV:19 vii°6/V:18 V7/IV:17 IV64:16 V6/ii:15 V42/IV:14 V64:13 viiø7/V:13 V43:13 vii°6/ii:13 V65/vi:13 V42/V:10 vii°6/IV:9 ii43:8 vii°7/vi:8 viiø7:8 V43/V:8 vii°7/iii:7 V42/ii:7 vii°7/ii:7 vii°65/iii:7 viiø65:6 V65/iii:6 V7/vi:6 I7:6 viiø43:6 I65:5 V7/ii:4 vii°65/vi:4 V43/IV:4 i:4 iv6:3 viiø65/IV:3 vii°65/ii:3 viiø7/IV:3",
  minor: "i:1659 V:997 III:681 VII:498 i6:494 VI:366 iv6:334 V6:294 III6:293 iv:273 iiø65:244 VII6:218 I:193 ii°6:181 Cad64:166 v:153 vii°6:139 V65:133 V7:122 VI6:105 IV6:91 IV:90 iiø7:82 vii°7:73 iv65:63 vii°7/V:56 V65/VII:53 V42:51 v6:48 VI7:36 vii°65:35 VII65:34 V6/iv:34 iv7:31 i42:30 V65/iv:29 i7:27 iiø42:26 V/V:26 VII7:24 vii°43:24 V65/V:22 V/iv:21 III⁺6:21 III7:19 ii:18 V6/V:18 vii°6/VII:18 vii°:17 V42/III:17 V42/VII:15 vii°7/iv:15 V43:14 ii6:12 vii°6/iv:12 V42/iv:12 iiø43:11 iv64:10 viiø65/VII:9 viiø7/VII:9 i65:8 V7/VII:7 V43/VII:6 V7/V:6 V7/iv:5 vii°65/V:5 V64:5 vii°43/III:4 vii°6/V:3 V7/VI:3 vii°65/iv:3 V42/V:3",
};

/** Phrase endings by the last two soprano degrees, in half steps above the
 *  tonic: "2>0 total key:cadence:count ...". The key is written as half steps
 *  above the home tonic and M/m; A = V-I, a = other approach to I, P = plagal,
 *  H = half, x = anything else. */
const ENDINGS: Record<Mode, string[]> = {
major: [
  "2>0 266 0M:A:239 0M:x:8 0M:a:8 9m:A:3 2m:x:3 9m:x:2",
  "9>7 143 0M:H:64 7M:A:53 0M:P:9 0M:x:6 7m:A:5 7m:a:2",
  "5>4 97 0M:A:50 0M:x:21 2m:H:15 9m:A:5 9m:x:2",
  "4>2 85 0M:H:54 2m:A:16 0M:x:8 9m:x:4 7M:P:3",
  "11>0 76 0M:A:46 0M:a:10 0M:x:10 9m:A:6 9m:x:3",
  "2>4 53 0M:A:31 0M:x:7 0M:a:6 2m:H:5 9m:H:4",
  "6>7 53 0M:H:33 7M:A:10 7m:A:4 0M:x:2",
  "0>0 47 0M:A:20 0M:a:11 0M:x:5 0M:P:3 9m:a:2 9m:A:2",
  "0>11 39 0M:H:18 7M:A:10 0M:x:7 9m:H:4",
  "2>2 37 0M:H:31 2m:A:3",
  "4>0 34 0M:x:18 9m:A:8 0M:a:5 2m:x:2",
  "11>9 23 9m:A:14 0M:x:5 9m:x:2",
  "7>5 21 5M:A:10 0M:x:5 2m:A:4",
  "4>5 16 5M:A:7 0M:x:4 2m:A:2 2m:a:2",
  "7>4 15 0M:A:13 2m:H:2",
  "0>2 15 0M:H:12",
  "9>9 13 0M:x:8 2M:A:2",
  "7>7 12 7M:A:4 0M:H:4 0M:A:2",
],
minor: [
  "2>0 273 0m:A:224 0m:x:25 0m:a:16 0M:A:4 7m:x:2",
  "3>2 102 0m:H:72 0m:x:20 10M:A:4 3M:H:2",
  "5>3 86 0m:x:53 3M:A:29 0m:A:2",
  "5>7 68 0m:H:35 0m:x:19 3M:A:5 5m:H:3 3M:a:3 7m:x:2",
  "8>7 61 5m:H:13 0m:P:13 0m:H:10 0m:x:8 3M:A:6 8M:x:2 5m:x:2 0M:A:2",
  "9>7 60 7m:A:38 0m:H:13 7m:a:7 0m:x:2",
  "11>0 54 0m:A:50 0m:x:2",
  "0>2 52 0m:H:28 10M:A:12 0m:x:7 7m:H:2",
  "2>3 43 3M:A:20 0m:x:10 0m:A:8 3M:a:2",
  "0>0 42 0m:A:20 0m:x:7 0m:a:5 0M:a:4 0m:P:3",
  "0>10 42 0m:x:23 10M:A:13 7m:A:4",
  "3>3 29 0m:x:9 3M:a:7 3M:A:6 0m:a:3",
  "0>11 27 0m:H:27",
  "7>7 22 0m:x:12 0m:H:5",
  "10>7 16 0m:x:8 3M:A:5",
  "6>7 14 7m:A:11 0m:H:2",
  "7>5 14 5m:A:6 5M:A:4 3M:H:2",
  "5>5 13 0m:x:8 10M:a:2 3M:H:2",
  "5>2 12 0m:H:8 0m:x:4",
],
};

type Row = { total: number; to: Map<string, number> };

const parse = (rows: string[]): Map<string, Row> =>
  new Map(
    rows.map((r) => {
      const [from, total, ...rest] = r.split(" ");
      const to = new Map(
        rest.map((x) => {
          const at = x.lastIndexOf(":");
          return [x.slice(0, at), Number(x.slice(at + 1))];
        })
      );
      return [from, { total: Number(total), to }];
    })
  );

const moves = { major: parse(MOVES.major), minor: parse(MOVES.minor) };
const endings = { major: parse(ENDINGS.major), minor: parse(ENDINGS.minor) };
const chords = { major: parse([`all 1 ${CHORDS.major}`]).get("all")!.to, minor: parse([`all 1 ${CHORDS.minor}`]).get("all")!.to };
const totals = {
  major: [...chords.major.values()].reduce((x, y) => x + y, 0),
  minor: [...chords.minor.values()].reduce((x, y) => x + y, 0),
};

/** Share of a chord among all the chords of a mode. */
export const chordShare = (mode: Mode, id: string): number => (chords[mode].get(id) ?? 0.4) / totals[mode];

/** How surprising a succession is, in nats, smoothed by how common the goal is. */
export function surprise(mode: Mode, from: string, to: string): number {
  const row = moves[mode].get(from);
  const prior = chordShare(mode, to);
  const weight = 12;
  return -Math.log(((row?.to.get(to) ?? 0) + weight * prior) / ((row?.total ?? 0) + weight));
}

/** Share of `to` among Bach's continuations of `from`; null when too few cases. */
export function moveShare(mode: Mode, from: string, to: string): number | null {
  const row = moves[mode].get(from);
  return row && row.total >= 40 ? (row.to.get(to) ?? 0) / row.total : null;
}

export type EndingShare = { shift: number; mode: Mode; cadence: "A" | "a" | "P" | "H"; share: number; total: number };

/** How Bach harmonizes a phrase that ends with these two degrees. */
export function endingsFor(mode: Mode, before: number, last: number): EndingShare[] {
  const row = endings[mode].get(`${before}>${last}`);
  if (!row) return [];
  return [...row.to]
    .map(([k, n]) => {
      const [key, cadence] = k.split(":");
      return {
        shift: parseInt(key, 10),
        mode: (key.endsWith("M") ? "major" : "minor") as Mode,
        cadence: cadence as EndingShare["cadence"],
        share: n / row.total,
        total: row.total,
      };
    })
    .filter((e) => (e.cadence as string) !== "x");
}
