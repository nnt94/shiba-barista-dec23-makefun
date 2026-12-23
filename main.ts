// Mount Fuji, Poured to Order
// Entry for make.fun "Shiba Barista Latte Art Sprint".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.
//
// The readable field at build time (22 titles, 23 Dec 2026) was crowded
// with tongue-out concentration, rosettas, perfect hearts, a swan and
// the Shiba pouring its own face. So this entry changes the latte art
// itself instead of the pose: a red Shiba barista in a cream shirt,
// indigo apron and red hachimaki headband pours one thin stream of
// steamed milk into a big ceramic cup, and the foam on the caramel
// coffee is a miniature Mount Fuji — white snowcap, blue-grey slopes,
// pink cherry-blossom dots at its base. Sakura frames the cafe, steam
// curls off the cup, and the dog's deadpan stare never leaves the
// pour. No text anywhere; the mountain reads at thumbnail size.
// Revision pass after inspecting the generated picture: the red
// hachimaki knot sits behind one upright ear, the milk stream lands
// cleanly left of the snowcap without breaking the foam cone, sakura
// petals rest on the saucer and a blossom branch frames the top-left,
// the round window shows more blossom outside, and the cup's blue
// band echoes the mountain slopes, so the comments now describe the
// picture as drawn. The gate is a whole PNG or JPEG, at most 1 MiB
// and 1024x1024; entry.jpg is a 1024x1024 JPEG well under that
// limit, copied byte for byte.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— Mount Fuji, poured to order");
