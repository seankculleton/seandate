// Endless deck: deals every id once per pass, reshuffles forever,
// and never deals the same id twice in a row.
export function createDeck(ids, rand = Math.random) {
  if (!Array.isArray(ids) || ids.length === 0) throw new Error('createDeck needs at least one id');
  let pile = [];
  let last = null;

  function refill() {
    pile = [...ids];
    for (let i = pile.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pile[i], pile[j]] = [pile[j], pile[i]];
    }
    if (pile.length > 1 && pile[0] === last) {
      const j = 1 + Math.floor(rand() * (pile.length - 1));
      [pile[0], pile[j]] = [pile[j], pile[0]];
    }
  }

  return {
    next() {
      let reshuffled = false;
      if (pile.length === 0) {
        reshuffled = last !== null;
        refill();
      }
      last = pile.shift();
      return { id: last, reshuffled };
    },
  };
}
