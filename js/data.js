/* =========================================================
   EDIT THIS FILE to change your info, videos and stats.
   Every video is a Google Drive file ID (the long code in
   https://drive.google.com/file/d/<ID>/view). The file must be
   shared as "Anyone with the link can view".
   ========================================================= */

window.SITE = {
  name: "Alden Corpus",
  logo: "ACE.",
  role: "AI Ad Creative & Video Editor",
  email: "aldencorpus.office@gmail.com",          // TODO: your public contact email
  whatsapp: "+63 9050752961",       // TODO: your WhatsApp number (or "" to hide)
  photo: "assets/profile.webp",       // your photo (portrait works best)
  driveFolder: "https://drive.google.com/drive/folders/1b8tziUOx7v5wpmZkkNRQXjbdSOlt8npY",
};

/* Campaign results (from the "Performance" folder screenshots) */
window.RESULTS = [
  {
    label: "Meta Ads · Campaign 01",
    hook: "51.62%", hold: "21.2%",
    extra: [["ROAS", "1.79"], ["CTR (link)", "6.71%"], ["Purchase value", "$5,229"]],
    proof: "1YbSo4z7tAf0Wod1GEBfgdWRh1xF-Yfng",
  },
  {
    label: "Meta Ads · Campaign 02",
    hook: "47.56%", hold: "15.32%",
    extra: [["ROAS", "1.8"], ["CTR (link)", "7.34%"], ["Purchase value", "$2,213"]],
    proof: "1Wgr0LSAzL4tPPirENi_PIV_C2qEhK9-K",
  },
  {
    label: "Meta Ads · Campaign 03",
    hook: "46.43%", hold: "19.72%",
    extra: [["CTR (outbound)", "1.78%"], ["Spend", "$1,549"]],
    proof: "1wiC1cN-CaR549hSCBk6l6HG8tF7DhQkG",
  },
];

/* Portfolio, grouped by category. type: "video" (default) or "image" */
window.CATEGORIES = [
  {
    id: "ugc", title: "AI UGC",
    items: [
      ["1ojMPNKLHFcOx1pFvpwJyjjCFlv-a1nA4", "Noura for Hygiene — Concept 22"],
      ["1b_hf2_qnJOhlKqzvcJMI0HoiZUuagxhS", "Grounding Sheet — Video 1"],
      ["1g8zcpiVwtCE6SkVH4n6-OEavraGFw87T", "Grounding Sheet — Video 2"],
      ["1_3x0PX2qhPX9A_2b5TmaY2F4BWMXvcDM", "GLP TikTok-Style Review v4"],
      ["1Irvv5iVTw2-rn95OfOTnEcFRiAGOhND5", "Recommendation — CeraVe Moisturizer"],
      ["1uk7TJk7ln0DDEUzMncG2zM3Z3GAVLqs7", "Clean Nutra — Concept 13"],
      ["1cZM_s8SdlopAPZxkuwKzb-wn7970-h-p", "Multimag — Ad Variation 1"],
      ["1BdManavL9K93AsPXb4WIL6bwOvklVSG-", "Multimag — Ad Variation 2"],
      ["1zQsmpukKr3BqW5JSww7xwffqNoVyzNTb", "Aume — Hook 1, Concept 58"],
      ["1Q9VlxIx_y-jrBwcFCXKblQ1a07QPcEip", "Breath — Social Batch"],
      ["1UFkV-TfOzLswsLPbxYIm5zLUuq703NAO", "Spanish-Language UGC"],
      ["1XhHzGjMD5YnNT40QzmkqdlomDcY0Y0ub", "Polovera — UGC Ad"],
      ["1JwOO9knd03tMtA47-toTq6qHdNz2aAVt", "Nello — UGC Ad"],
      ["1D7c_nbdarVQzBPiUevQNF9JH_9KTXb65", "Brunaè — UGC Ad"],
      ["1u-xW97gqVyGcqudlZm-XCSHmGxRnIKqJ", "Bronco — UGC Ad"],
      ["1gmGObmoDfBGHGC7uQFpIp8dlFDHFSGY7", "Noura — Concept 54, Hook 1"],
    ],
  },
  {
    id: "vsl", title: "VSL & Sales Ads",
    items: [
      ["1IorUbEdPnLPQvaGRwmbyoQc8RWcfjQa8", "DMQ — Concept 3"],
      ["1Zv6H0WXUWvyKBvkZrfAjuPdOBcg7AAVv", "Resilia — Concept 374"],
      ["1ZBnBK7SvzIrx7wiTLW56OnYl9nYn5xXE", "Therapet — Concept 12"],
      ["1lnKhnxZtFrT_HkuT07maTP3SDOOitbrP", "Therapet — Sales Video"],
      ["1BxkRbhRM8T_fuWs1xW7X0F_AA78TlZWB", "Sovely — Hook 1, Ad 16"],
      ["1NXTlfZcMoZhfsgMFdW11yjILjS8sg0f1", "Clobombs — Hook 1, Concept 48"],
      ["1xMxvkRvdj5a1yxNOwvEwta63swIgIfpE", "Clobombs — Hook 1, Concept 19"],
      ["1czPgjW6rNT_j6qSjkelh3YgnuOwrGeFq", "Clobombs — Concept 32"],
      ["12EyqpGTdu9WzReKzF1WtrknUOZDD4-ze", "Clobombs — Concept 39"],
      ["1vcST75M9_3oRtNZbyGMhxVleVRZ2zScg", "Balmve — Concept 27"],
      ["1LS7llxZSdohKLwoOalCrSR5FqPLNSHeq", "Ravule — Ad Variation 2"],
      ["1vEHfzTZH35E9dvdCrQq2xlpoPHN0RlIJ", "Crashpad — Ad Variation 1"],
      ["1f7ibMEVNsRWSgkJUD_Xo5GvhqAH2M6Im", "AllFemme — Sales Video"],
      ["1a6B_6h6Llckknag63b1qiUxhbtvZ_wcm", "Reformed — Sales Video"],
    ],
  },
  {
    id: "3d", title: "3D Animation",
    items: [
      ["1DOZGXq1BPe7UPf-4piSUbWyyR_yer_if", "Shelf Builder — Concept 30"],
      ["1iP5XbJUd0NyNfVDQjuC34AlAldOKCbIz", "Shelf Builder — Concept 38"],
      ["1wKxu-6rARycQ573Ab019EqhwHek_PAtK", "Valmve — Hook 2, Concept 7"],
      ["17DK9aK_yDIfvl0NW9RBtXRqPj5LYQjK_", "Multimag — Concept 27"],
      ["1TLeiYaxjdl9-6xD07pHkMiMvFIKUKqN6", "Multimag — Concept 21"],
      ["1qu7TRtk5BHlgnIwvR30M5U6iUiZgJiAH", "Clean Nutra — Concept 15"],
      ["1OQ7Riyxz-o55ZnJ3xQ6yAf4mttq3gXg0", "Naturiq — Animated Ad"],
      ["1OwiUZTrkzM_YrVv0BzDzPA_0JTE2X6gG", "The Grooming Lab — Animated Ad"],
      ["1ExCMSpcystFRyNXGGPBYhBXzJkMYcXWl", "Vibit — Animated Ad"],
      ["13C7MeWTyGCIhU4yo3lxi4E0csGe7jbRr", "Shelf Builder — Gummy Booty Reskin"],
    ],
  },
  {
    id: "drama", title: "AI Drama & Films",
    items: [
      ["10HO11Ed5r0f8j3RjAqk0d9qVVT_x5Ylc", "The Model — Short Drama"],
      ["185bWaoS7dnY-W3RSWVy2PvJ2fntlafpE", "Tooter — The Toast"],
      ["1bG1yKqQsRji17Def_T1FFf94ytZ_Mxhl", "Fora — AI Drama"],
      ["1yUt7vVeMVtrp7hK-US0kE6Jw1LeSEbky", "Fora — The Pool"],
      ["1fwdpN12jvQuuSOvIvnSKTiNHvVhCCtrs", "Fora — Episode 1 v2"],
      ["1XKVPFn_6RKZrfGwJVPMvaavDCnmkrg79", "Nuvel — Movie Concept 7"],
      ["1T_H8uybMnHNmuNtstSgwhQsl6sKxB-_o", "Lymphoria — Ad 2"],
      ["1jYd6gAkkVGcn9AwDzKQ0kA0j2W2eaUvY", "Resilia — Film 1"],
      ["1SV8NG6T4e0JyJplQshkvJrhHEgMeeKmc", "Velora — AI Film"],
      ["19sI2e0RWUoKGG5o_WfcpwWqZ-uenzzrg", "Keep — AI Film"],
    ],
  },
  {
    id: "song", title: "AI Song Ads",
    items: [
      ["19v-tCxTQCoRohGxAm-EQVjwTGCmxjp0s", "Pawmins — Hook 1"],
      ["1vZ7BU-oiIiQGrReQkGxK3VZPybb9g1T9", "Fasciora — Concept 146"],
      ["1aEGiZZEdKl1C1BTdkfHHUsSthZdO6UFz", "Fasciora — Concept 121"],
      ["11bm7MS3CUDcs5faLLrdq5-QjTEUCKwkG", "Hydrolabs — Song Ad"],
      ["11B_Ypn37dfsyjwliXQFujI08OnzyWzpc", "Selene — Concept 41"],
      ["1FoGuLX8CrUxLd9e_OFbcoGq3d378Q9mG", "Lymphoria — Ad 1"],
      ["16LWkhWfgqsvmNx7z_D5zWxhC-lRzBVsH", "Resilia — Song Ad"],
      ["1CVaRHST02kTTwMELeMyB2NdExI1VT0XP", "Aume — Concept 12"],
    ],
  },
  {
    id: "commercial", title: "Commercial & Real Estate",
    items: [
      ["1EW-fj29WVesipkS84TRSwR90Q2zeRu1v", "Alan & Co — Real Estate Ad"],
      ["1eePUf693xZuJaDClrnYj3AatoenddBpT", "Red Bull — Commercial Project"],
      ["1mJ1h2Wqlgs4v1GkEoTAgFrjR39bpBtJ5", "Luxury Property — Real Estate Edit"],
      ["1kGpBzpGTDIjmlaaUlsJWLNbcwmn6830F", "Luxury Place — Interior Design"],
    ],
  },
  {
    id: "montage", title: "Car Montages",
    items: [
      ["15vD1Gw699pBblW_Bz_RxE4gCta_XrpyH", "Porsche — Montage v1"],
      ["1PK7QanwL49Aa5H25L0vm37jzF6MVKBtN", "BMW X5 — Montage"],
    ],
  },
  {
    id: "static", title: "Static Ads", type: "image",
    items: [
      ["1sVYacXq6AUyP8m715X5WzRnxVpT5SNYw", "BMW — Static Ad"],
      ["17v2lZ7mrefUbaENAjAfnk-OK1v7wTQVi", "Porsche — Static Ad"],
      ["1pAcL3ZGxFNVAN7qkviVspo83F8lZx41N", "Nike Shoe — Flyer"],
      ["1mdvwf2CZe5EYPVS9C1oGXWWrEede60_S", "Sovely — Laundry Sheets"],
      ["1_Y4nVqhl8m8Xchkun_NLd-pVUFVihqsf", "Eco Laundry Sheets"],
      ["151M3-VtCWD1V20f-Skewb1mPEZ3yl9wx", "Shoe Insoles — Product Ad"],
    ],
  },
];

/* The three videos floating in the hero */
window.HERO_VIDEOS = [
  "1EW-fj29WVesipkS84TRSwR90Q2zeRu1v",   // left:   Alan & Co — Real Estate Ad
  "19v-tCxTQCoRohGxAm-EQVjwTGCmxjp0s",   // middle: Pawmins — Hook 1
  "1yUt7vVeMVtrp7hK-US0kE6Jw1LeSEbky",
];
