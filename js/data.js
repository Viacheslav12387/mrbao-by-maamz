// Dane lokalu i menu MR BAO by Maamz (ceny z karty menu, listopad 2026)
const MRBAO = {
  whatsapp: '48608792130',
  hours: { 1: [12, 22], 2: [12, 22], 3: [12, 22], 4: [12, 22], 5: [12, 22], 6: [12, 22], 0: null },
  lastOrder: 21 * 60 + 30,
  sauces: ['Majonez mango', 'Majonez miodowo-czosnkowy', 'Majonez ziołowy', 'Majonez pikantny'],
  featured: ['b5', 'a2', 'b3', 'z3'],
  menu: [
    { id: 'bao', name: 'Bao', note: 'bułeczka bao z sosem', type: 'cards', items: [
      { id: 'b1', name: 'Tofu Tango Bao', img: 'tofu-tango-bao', price: 28, desc: 'Tofu, ogórek, marchewka, mix sałat, bułeczka bao, sos majonez-mango.' },
      { id: 'b2', name: 'Bang Bang Chicken Bao', img: 'bang-bang-chicken-bao', price: 30, desc: 'Kurczak, ogórek, marchewka, mix sałat, bułeczka bao, sos pikantny majonez.' },
      { id: 'b3', name: 'Pulled Pork Bao', img: 'pulled-pork-bao', price: 32, desc: 'Wieprzowina, ogórek, marchewka, mix sałat, bułeczka bao.' },
      { id: 'b4', name: 'Midnight Beef Bao', img: 'midnight-beef-bao', price: 34, desc: 'Wołowina, ogórek, marchewka, mix sałat, bułeczka bao.' },
      { id: 'b5', name: 'Shrimply Amazing Bao', img: 'shrimply-amazing-bao', price: 34, desc: 'Krewetki, ogórek, marchewka, mix sałat, bułeczka bao, sos majonez miodowo-czosnkowy.' },
      { id: 'b6', name: 'Tamarind Duck Bao', img: 'tamarind-duck-bao', price: 34, desc: 'Kaczka, ogórek, marchewka, mix sałat, bułeczka bao, sos pikantny majonez.' },
    ] },
    { id: 'bowle', name: 'Asian Bowls', note: 'na ryżu jaśminowym', type: 'cards', items: [
      { id: 'a1', name: 'Green Garden Tofu Bowl', img: 'green-garden-tofu-bowl', price: 38, desc: 'Tofu z papryką i cebulą, ryż jaśminowy, edamame, wakame, sałatka z ogórka, marynowana marchew, sos autorski.' },
      { id: 'a2', name: 'Fire Cracker Chicken Bowl', img: 'firecracker-chicken-bowl', price: 40, desc: 'Kurczak z papryką i cebulą, ryż jaśminowy, edamame, wakame, sałatka z ogórka, marynowana marchew, sos autorski.' },
      { id: 'a3', name: 'Midnight Beef Bowl', img: 'midnight-beef-bowl', price: 44, desc: 'Mielona wołowina z papryką i cebulą, ryż jaśminowy, edamame, wakame, sałatka z ogórka, marynowana marchew, sos autorski.' },
    ] },
    { id: 'wok', name: 'Wok & Asian Plates', note: 'z ryżem jaśminowym', type: 'cards', items: [
      { id: 'w1', name: 'Street Fried Rice Tofu', img: 'street-fried-rice-tofu', price: 35, desc: 'Tofu, jajo, marchew, prażona cebula, groszek, podawane z ryżem jaśminowym.' },
      { id: 'w2', name: 'Street Fried Rice Chicken', img: 'street-fried-rice-chicken', price: 35, desc: 'Kurczak, jajo, marchew, prażona cebula, groszek, podawane z ryżem jaśminowym.' },
      { id: 'w3', name: 'Chicken Basil with Cashew Nuts', img: 'chicken-basil-cashew', price: 40, desc: 'Kurczak, orzechy nerkowca, bazylia, cebula, czerwona papryka w sosie autorskim, podawane z ryżem jaśminowym.' },
      { id: 'w4', name: 'Asian Fried Chicken', img: 'asian-fried-chicken', price: 40, desc: 'Chrupiący kurczak, sałatka z ogórka w sosie słodko-kwaśnym, podawane z ryżem jaśminowym.' },
    ] },
    { id: 'przystawki', name: 'Przystawki', type: 'cards', items: [
      { id: 'z1', name: 'Hammer Fries', img: 'hammer-fries', price: 12, desc: 'Chrupiące frytki.' },
      { id: 'z2', name: 'Spicy Fries', img: 'spicy-fries', price: 15, desc: 'Pikantne frytki.' },
      { id: 'z3', name: 'Chicken Popcorn', img: 'chicken-popcorn', price: 24, desc: 'Chrupiące kawałki kurczaka.' },
      { id: 'z4', name: 'Tofu Popcorn', img: 'tofu-popcorn', price: 24, desc: 'Chrupiące kawałki tofu.' },
      { id: 'z5', name: 'Cheese Balls (8 szt.)', img: 'cheese-balls', price: 20, desc: 'Kulki serowe.' },
      { id: 'z6', name: 'Pierożki Gyoza z kurczakiem (6 szt.)', img: 'gyoza', price: 20, desc: 'Pierożki gyoza z kurczakiem.' },
      { id: 'z7', name: 'Pierożki Gyoza z wieprzowiną (6 szt.)', img: 'gyoza', price: 20, desc: 'Pierożki gyoza z wieprzowiną.' },
      { id: 'z8', name: 'Pierożki Gyoza z warzywami (6 szt.)', img: 'gyoza', price: 18, desc: 'Pierożki gyoza z warzywami.' },
    ] },
    { id: 'sosy', name: 'Sosy', note: 'dodatkowy sos', type: 'cards', items: [
      { id: 'o1', name: 'Majonez mango', img: 'mango-mayo', price: 4 },
      { id: 'o2', name: 'Majonez miodowo-czosnkowy', img: 'honey-garlic-mayo', price: 4 },
      { id: 'o3', name: 'Majonez ziołowy', img: 'herb-mayo', price: 4 },
      { id: 'o4', name: 'Majonez pikantny', img: 'spicy-mayo', price: 4 },
    ] },
    { id: 'napoje', name: 'Napoje', type: 'cards', items: [
      { id: 'n1', name: 'Cola', img: 'cola', price: 8 },
      { id: 'n2', name: 'Cola Zero', img: 'cola-zero', price: 8 },
      { id: 'n3', name: 'Woda niegazowana', img: 'still-water', price: 7 },
      { id: 'n4', name: 'Woda gazowana', img: 'sparkling-water', price: 7 },
    ] },
  ],
};
