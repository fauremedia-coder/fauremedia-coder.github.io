/* Photo sets shared by the pages. "ar" is width / height, used to lay out the walls. */
const SETS = {
  /* The JR Scheme poster photos (open large from the comedy page) */
  jr: [
    { src: "/img/jr-1.jpg", alt: "One comedian swings a guitar above his partner, who sits slumped by a fireplace in sunglasses." },
    { src: "/img/jr-2.jpg", alt: "One comedian balances on a skate-park fence while the other stands below against a graffiti wall." },
    { src: "/img/jr-3.jpg", alt: "A man in a suit puts on a helmet at the top of a skate ramp under a blue sky." },
    { src: "/img/jr-4.jpg", alt: "Two men in dark suits in a marble hall with stained-glass windows." },
    { src: "/img/jr-5.jpg", alt: "In a red-carpeted corridor, one comedian hovers in shorts and a blazer above the other, who lies face down." },
    { src: "/img/jr-6.jpg", alt: "On a skate ramp, one comedian lies flat in a helmet while the other stands at the top." },
    { src: "/img/jr-7.jpg", alt: "In a red-carpeted corridor, one comedian hovers above the floor in shorts and a blazer while the other holds a cocktail." }
  ],

  concerts: [
    { src: "/img/concert-1.jpg", sm: "/img/concert-1-sm.jpg", cap: "Holograph band, January 2026, Amsterdam", ar: 1.778, alt: "A five-piece band on a small stage under orange spotlights, the crowd in silhouette in the foreground." },
    { src: "/img/concert-2.jpg", sm: "/img/concert-2-sm.jpg", cap: "Action Bronson, July 2026, Utrecht", ar: 0.625, alt: "A bearded rapper in a blue and orange New York basketball jersey raises his fist while rapping into the microphone." },
    { src: "/img/concert-3.jpg", sm: "/img/concert-3-sm.jpg", cap: "Holograph band, January 2026, Amsterdam", ar: 0.625, alt: "A singer with closed eyes holds the microphone close, bathed in blue and violet light under a pale beam." },
    { src: "/img/concert-4.jpg", sm: "/img/concert-4-sm.jpg", cap: "Holograph band, January 2026, Amsterdam", ar: 0.667, alt: "A singer crouches on a red-lit stage looking up, with a hand-drawn neon crown added above their head." },
    { src: "/img/concert-5.jpg", sm: "/img/concert-5-sm.jpg", cap: "Holograph band, January 2026, Amsterdam", ar: 1.6, alt: "A singer in a black turtleneck stands in thick red smoke, one arm reaching toward the camera, a spotlight flaring behind." },
    { src: "/img/concert-6.jpg", sm: "/img/concert-6-sm.jpg", cap: "Jessie Reyez, September 2025, Amsterdam", ar: 0.75, alt: "A singer with long curly hair in a pink top and denim shorts performs on a large stage beside a video screen." },
    { src: "/img/concert-7.jpg", sm: "/img/concert-7-sm.jpg", cap: "Lambrini Girls, November 2025, Amsterdam", ar: 1.6, alt: "A singer in a black top points upward mid-song, a red-lit balcony blurred behind." }
  ],

  /* Rostra Economica events */
  launches: [
    { src: "/img/launch-a1.jpg", sm: "/img/launch-a1-sm.jpg", ar: 0.667, alt: "Two editors hold up copies of the Amsterdam issue outside the launch venue." },
    { src: "/img/launch-d2.jpg", sm: "/img/launch-d2-sm.jpg", ar: 1.5, alt: "Guests raise their arms in a crowded basement bar at the winter launch." },
    { src: "/img/launch-a2.jpg", sm: "/img/launch-a2-sm.jpg", ar: 0.667, alt: "A smiling reader holds the Amsterdam issue of Rostra." },
    { src: "/img/launch-d4.jpg", sm: "/img/launch-d4-sm.jpg", ar: 1.6, alt: "Members of the editorial team wave to the crowd." },
    { src: "/img/launch-d1.jpg", sm: "/img/launch-d1-sm.jpg", ar: 0.667, alt: "A stack of the Decomposition winter issue on a wooden table." },
    { src: "/img/launch-a3.jpg", sm: "/img/launch-a3-sm.jpg", ar: 1.5, alt: "A Best Article Award is handed over in front of a green plant wall." },
    { src: "/img/launch-d5.jpg", sm: "/img/launch-d5-sm.jpg", ar: 1.5, alt: "A winner holds a red-framed Best Article Award next to the presenter." },
    { src: "/img/launch-d3.jpg", sm: "/img/launch-d3-sm.jpg", ar: 0.667, alt: "A guest works on the magazine's crossword with a pen." },
    { src: "/img/launch-d6.jpg", sm: "/img/launch-d6-sm.jpg", ar: 1.6, alt: "Guests smile as they follow the award ceremony." },
    { src: "/img/launch-d7.jpg", sm: "/img/launch-d7-sm.jpg", ar: 1.6, alt: "The presenter reveals a framed award at the bar." },
    { src: "/img/launch-x1.jpg", sm: "/img/launch-x1-sm.jpg", ar: 1.333, alt: "A guest drinks a beer straight at the camera under flash." }
  ],
  chess: [
    { src: "/img/chess-c1.jpg", sm: "/img/chess-c1-sm.jpg", ar: 1, alt: "Rows of players concentrate over chessboards along a long café table." },
    { src: "/img/chess-c2.jpg", sm: "/img/chess-c2-sm.jpg", ar: 1.5, alt: "Players laugh between moves at boards by the café window." },
    { src: "/img/chess-c6.jpg", sm: "/img/chess-c6-sm.jpg", ar: 0.75, alt: "A player leans over his move, seen between two onlookers." },
    { src: "/img/chess-c3.jpg", sm: "/img/chess-c3-sm.jpg", ar: 1.333, alt: "Two players grin over a game while friends look on, balloons behind them." },
    { src: "/img/chess-c7.jpg", sm: "/img/chess-c7-sm.jpg", ar: 0.667, alt: "A long row of players bent over chessboards under hanging mesh lamps in the evening." },
    { src: "/img/chess-c4.jpg", sm: "/img/chess-c4-sm.jpg", ar: 1.511, alt: "Two players shake hands across the board as a friend watches with a beer." },
    { src: "/img/chess-c8.jpg", sm: "/img/chess-c8-sm.jpg", ar: 0.667, alt: "A curly-haired player laughs with his arms folded beside the board." },
    { src: "/img/chess-c5.jpg", sm: "/img/chess-c5-sm.jpg", ar: 1.5, alt: "A player in a striped sweater studies the board in soft window light." },
    { src: "/img/chess-c9.jpg", sm: "/img/chess-c9-sm.jpg", ar: 0.667, alt: "Players line the window tables while onlookers crowd the café behind them." }
  ]
};
